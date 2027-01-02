"""Optional local built UI smoke. Requires Python Playwright + local Chromium.
No external requests: intercept all non-loopback requests before navigation.
"""
import os
import subprocess
import time
import urllib.request
from playwright.sync_api import sync_playwright, expect

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIGIN = "http://127.0.0.1:17681"
server = subprocess.Popen(
    ["node", "node_modules/vite/bin/vite.js", "preview", "--host", "127.0.0.1", "--port", "17681", "--strictPort"],
    cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
)
try:
    for _ in range(50):
        if server.poll() is not None:
            raise RuntimeError("Local preview startup failed")
        try:
            with urllib.request.urlopen(ORIGIN, timeout=1) as result:
                if result.status == 200:
                    break
        except OSError:
            time.sleep(0.2)
    else:
        raise RuntimeError("Local preview readiness timed out")
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.getenv("CHROMIUM_PATH") or ("/usr/bin/chromium" if os.path.isfile("/usr/bin/chromium") else None),
            headless=True,
            args=["--no-sandbox", "--disable-background-networking", "--no-proxy-server",
                  "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"],
        )
        page = browser.new_page(viewport={"width": 360, "height": 800}, reduced_motion="reduce")
        requests = []
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        def route(request_route):
            url = request_route.request.url
            if url.startswith(ORIGIN + "/") or url.startswith("data:"):
                request_route.continue_()
            else:
                requests.append(url)
                request_route.abort()
        page.route("**/*", route)
        page.goto(ORIGIN, wait_until="domcontentloaded")
        expect(page.get_by_role("heading", name="Find Your Dark")).to_be_visible()
        trigger = page.get_by_role("button", name="Open navigation")
        trigger.focus()
        page.keyboard.press("Enter")
        expect(page.get_by_role("dialog", name="Storefront navigation")).to_be_visible()
        page.keyboard.press("Escape")
        expect(page.get_by_role("dialog", name="Storefront navigation")).not_to_be_visible()
        expect(trigger).to_be_focused()
        product = page.get_by_role("button", name="View Monarch, sample price $22")
        product.focus()
        page.keyboard.press("Enter")
        expect(page.get_by_role("heading", name="Monarch")).to_be_visible()
        page.get_by_role("button", name="Add to Local Selection").click()
        expect(page.get_by_role("heading", name="My Selection")).to_be_visible()
        expect(page.get_by_text("$22.00", exact=True)).to_be_visible()
        page.get_by_role("button", name="Increase Monarch quantity").click()
        expect(page.get_by_text("$44.00", exact=True)).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), "Horizontal page overflow"
        page.get_by_role("button", name="Decrease Monarch quantity").click()
        expect(page.get_by_text("$22.00", exact=True)).to_be_visible()
        page.get_by_role("button", name="Clear local selection").click()
        expect(page.get_by_text("Your local selection is empty.")).to_be_visible()
        assert not errors, errors
        assert all(url.startswith("https://images.unsplash.com/") for url in requests), requests
        browser.close()
    print("PASS: local 360px reviewer UI, keyboard dialog/Escape/focus, product and quantity controls, subtotal, reset; external image requests blocked.")
finally:
    server.terminate()
    try:
        server.wait(timeout=10)
    except subprocess.TimeoutExpired:
        server.kill()
