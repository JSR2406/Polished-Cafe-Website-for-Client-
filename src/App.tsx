/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Menu, 
  ShoppingCart, 
  ArrowRight, 
  X
} from "lucide-react";
import React, { useState, useEffect, type ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility for merging tailwind classes
 */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Product {
  id: string;
  name: string;
  price: number;
  type: string;
  image: string;
  description: string;
  limited?: boolean;
  notes?: string[];
}

interface OrderItem extends Product {
  quantity: number;
}

const PRODUCTS: Product[] = [
  {
    id: "monarch",
    name: "Monarch",
    price: 22,
    type: "Espresso Blend",
    image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=400&auto=format&fit=crop",
    description: "Our signature espresso blend. Developed for balance and sweetness, Monarch features notes of dark chocolate, red wine, and dried berries.",
    notes: ["Dark Chocolate", "Red Wine", "Dried Berries"]
  },
  {
    id: "southern-weather",
    name: "Southern Weather",
    price: 21,
    type: "House Blend",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=400&auto=format&fit=crop",
    description: "Southern Weather is our most popular blend. It's designed to be versatile, working perfectly as a filter coffee or a modern espresso.",
    notes: ["Milk Chocolate", "Walnut", "Plum"]
  },
  {
    id: "colombia-gesha",
    name: "Colombia Gesha",
    price: 45,
    type: "Single Origin",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=400&auto=format&fit=crop",
    description: "An exceptional lot from the Huila region. This Gesha variety showcases incredible clarity and complex floral notes.",
    limited: true,
    notes: ["Jasmine", "Bergamot", "Honey"]
  },
  {
    id: "geometry",
    name: "Geometry",
    price: 23,
    type: "Seasonal Blend",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=400&auto=format&fit=crop",
    description: "Geometry is our seasonal blend that highlights the best of our current offerings. It's bright, clean, and incredibly sweet.",
    notes: ["Stone Fruit", "Caramel", "Citrus"]
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [view, setView] = useState<'home' | 'product' | 'cart'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<OrderItem[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    setView('product');
    window.scrollTo(0, 0);
  };

  return (
    <div className="relative min-h-screen bg-background-dark text-text-cream font-body selection:bg-primary selection:text-background-dark overflow-x-hidden">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,_rgba(28,22,19,0.8)_0%,_rgba(15,10,7,1)_70%)] animate-breathe"></div>
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 transition-all duration-500 bg-background-dark/80 backdrop-blur-md border-b border-text-muted/20">
        <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-text-cream flex items-center justify-center size-10 hover:text-primary transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <button onClick={() => setView('home')} className="font-display text-2xl font-bold tracking-tight text-center text-text-cream">ONYX</button>
          
          <button 
            onClick={() => setView('cart')}
            className="text-text-cream flex items-center justify-center size-10 hover:text-primary transition-colors relative"
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-background-dark text-[10px] font-bold size-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-0 pt-16">
        {/* Tab Navigation */}
        <div className="sticky top-16 z-40 bg-background-dark/90 backdrop-blur-md border-b border-text-muted/10">
          <div className="flex justify-center max-w-7xl mx-auto">
            <button 
              onClick={() => setView('home')}
              className={cn(
                "px-6 py-4 text-[10px] uppercase tracking-[0.2em] font-bold transition-all border-b-2",
                view === 'home' ? "text-primary border-primary" : "text-text-muted border-transparent hover:text-text-cream"
              )}
            >
              Home
            </button>
            <button 
              onClick={() => { setView('home'); setTimeout(() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }), 100); }}
              className={cn(
                "px-6 py-4 text-[10px] uppercase tracking-[0.2em] font-bold transition-all border-b-2",
                view === 'product' ? "text-primary border-primary" : "text-text-muted border-transparent hover:text-text-cream"
              )}
            >
              Components
            </button>
            <button 
              onClick={() => setView('cart')}
              className={cn(
                "px-6 py-4 text-[10px] uppercase tracking-[0.2em] font-bold transition-all border-b-2",
                view === 'cart' ? "text-primary border-primary" : "text-text-muted border-transparent hover:text-text-cream"
              )}
            >
              My Order
            </button>
          </div>
        </div>

        {view === 'home' && (
          <>
            {/* Hero Section */}
            <section className="relative h-[75vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img 
                  alt="moody dark espresso machine extraction" 
                  className="w-full h-full object-cover opacity-60 mix-blend-luminosity" 
                  src="https://images.unsplash.com/photo-1510972527921-ce03766a1cf1?q=80&w=1920&auto=format&fit=crop"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent"></div>
              </div>
              
              <div className="relative z-10 text-center px-6 max-w-2xl mx-auto flex flex-col items-center">
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="font-body text-xs uppercase tracking-[0.2em] text-primary mb-4"
                >
                  Artisanal Roasters
                </motion.p>
                
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="font-display text-5xl md:text-7xl font-bold leading-tight mb-8 text-text-cream"
                >
                  Find Your Dark
                </motion.h2>
                
                <motion.button 
                  onClick={() => {
                    const el = document.getElementById('collection');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="bg-primary hover:bg-primary/90 text-background-dark font-body font-medium text-sm uppercase tracking-[0.1em] py-4 px-10 transition-colors duration-300"
                >
                  Shop Seasonal
                </motion.button>
              </div>
              
              <div className="film-grain"></div>
            </section>

            {/* Marquee */}
            <div className="bg-primary overflow-hidden py-3 whitespace-nowrap border-y border-primary/50 relative z-20">
              <div className="inline-block animate-marquee font-body text-xs uppercase tracking-[0.15em] font-medium text-background-dark">
                FREE SHIPPING ON ORDERS OVER $50 &nbsp;•&nbsp; ROASTED TO ORDER &nbsp;•&nbsp; LIMITED SEASONAL RELEASES &nbsp;•&nbsp; FREE SHIPPING ON ORDERS OVER $50 &nbsp;•&nbsp; ROASTED TO ORDER &nbsp;•&nbsp; LIMITED SEASONAL RELEASES &nbsp;•&nbsp;
              </div>
            </div>

            {/* Featured Roast Section */}
            <section className="py-20 px-6 relative z-10">
              <div className="max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 relative">
                  {/* Image Block */}
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="w-full md:w-1/2 z-20 md:-mr-12 md:mt-12 relative"
                  >
                    <div className="aspect-[4/5] bg-surface-dark border border-text-muted/30 overflow-hidden relative group">
                      <img 
                        alt="dark textured coffee bag" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 mix-blend-luminosity" 
                        src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=1000&auto=format&fit=crop"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-background-dark/20 group-hover:bg-transparent transition-colors duration-500"></div>
                    </div>
                  </motion.div>

                  {/* Text Block */}
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="w-full md:w-1/2 bg-surface-dark border border-text-muted/20 p-8 md:p-12 z-10 pt-12 md:pt-20"
                  >
                    <span className="inline-block px-2 py-1 border border-accent-rust text-accent-rust text-[10px] uppercase tracking-[0.15em] mb-6">
                      Featured Origin
                    </span>
                    <h3 className="font-display text-3xl md:text-4xl font-bold mb-4">
                      Ethiopia<br/>
                      <span className="italic text-primary font-normal">Worka Sakaro</span>
                    </h3>
                    <p className="text-text-muted font-body text-sm leading-relaxed mb-8">
                      A washed process heirloom variety offering intense floral aromatics, layered with notes of jasmine, peach, and black tea. A delicate yet profound cup.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-8 border-t border-text-muted/20 pt-6">
                      <div>
                        <p className="text-[11px] text-text-muted uppercase tracking-wider mb-1">Process</p>
                        <p className="font-body text-sm text-text-cream">Washed</p>
                      </div>
                      <div>
                        <p className="text-[11px] text-text-muted uppercase tracking-wider mb-1">Elevation</p>
                        <p className="font-body text-sm text-text-cream">2000-2200m</p>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => openProduct(PRODUCTS.find(p => p.id === 'colombia-gesha') || PRODUCTS[0])}
                      className="inline-flex items-center text-primary font-body text-xs uppercase tracking-[0.1em] hover:text-text-cream transition-colors group"
                    >
                      Explore Profile 
                      <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
                    </button>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Product Carousel Section */}
            <section id="collection" className="py-16 border-t border-text-muted/10 relative z-10 bg-background-dark/50">
              <div className="px-6 flex justify-between items-end mb-8 max-w-7xl mx-auto">
                <h3 className="font-display text-2xl font-bold text-text-cream">The Collection</h3>
                <button className="text-[11px] text-text-muted uppercase tracking-[0.1em] hover:text-primary transition-colors border-b border-text-muted hover:border-primary pb-1">
                  View All
                </button>
              </div>
              
              <div className="w-full overflow-x-auto hide-scrollbar pb-8 px-6">
                <div className="flex gap-6 w-max max-w-7xl mx-auto">
                  {PRODUCTS.map(product => (
                    <ProductCard 
                      key={product.id}
                      product={product}
                      onClick={() => openProduct(product)}
                    />
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {view === 'product' && selectedProduct && (
          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 px-6 max-w-7xl mx-auto"
          >
            <button 
              onClick={() => setView('home')}
              className="flex items-center text-text-muted hover:text-primary transition-colors mb-8 text-xs uppercase tracking-widest"
            >
              <ArrowRight size={16} className="rotate-180 mr-2" /> Back to Shop
            </button>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="aspect-[4/5] bg-surface-dark border border-text-muted/20 overflow-hidden">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="w-full h-full object-cover mix-blend-luminosity opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="flex flex-col justify-center">
                <p className="text-primary text-xs uppercase tracking-[0.2em] mb-2">{selectedProduct.type}</p>
                <h2 className="font-display text-5xl font-bold mb-4">{selectedProduct.name}</h2>
                <p className="text-2xl text-text-cream mb-8">${selectedProduct.price}</p>
                
                <p className="text-text-muted leading-relaxed mb-8 max-w-md">
                  {selectedProduct.description}
                </p>

                {selectedProduct.notes && (
                  <div className="mb-10">
                    <p className="text-[10px] text-text-muted uppercase tracking-widest mb-4">Tasting Notes</p>
                    <div className="flex flex-wrap gap-3">
                      {selectedProduct.notes.map(note => (
                        <span key={note} className="px-4 py-2 border border-text-muted/30 text-xs text-text-cream">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <button 
                  onClick={() => {
                    addToCart(selectedProduct);
                    setView('cart');
                  }}
                  className="bg-primary hover:bg-primary/90 text-background-dark font-body font-bold text-sm uppercase tracking-[0.1em] py-5 px-12 transition-colors w-full md:w-auto"
                >
                  Add to Order
                </button>
              </div>
            </div>
          </motion.section>
        )}

        {view === 'cart' && (
          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 px-6 max-w-3xl mx-auto"
          >
            <div className="flex justify-between items-center mb-12">
              <h2 className="font-display text-4xl font-bold">My Order</h2>
              <button 
                onClick={() => setView('home')}
                className="text-text-muted hover:text-primary transition-colors text-xs uppercase tracking-widest"
              >
                Continue Shopping
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-text-muted/30">
                <p className="text-text-muted mb-8">Your order is currently empty.</p>
                <button 
                  onClick={() => setView('home')}
                  className="text-primary border-b border-primary pb-1 uppercase text-xs tracking-widest"
                >
                  Browse Collection
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-6 border-b border-text-muted/10 pb-8">
                    <div className="size-24 bg-surface-dark border border-text-muted/20 shrink-0 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover mix-blend-luminosity opacity-70"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-display text-xl font-bold">{item.name}</h4>
                        <p className="font-body text-text-cream">${item.price * item.quantity}</p>
                      </div>
                      <p className="text-xs text-text-muted uppercase tracking-widest mb-4">{item.type}</p>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4 border border-text-muted/30 px-3 py-1">
                          <button onClick={() => {
                            if (item.quantity > 1) {
                              setCart(prev => prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i));
                            } else {
                              removeFromCart(item.id);
                            }
                          }} className="text-text-muted hover:text-primary">-</button>
                          <span className="text-xs font-bold">{item.quantity}</span>
                          <button onClick={() => addToCart(item)} className="text-text-muted hover:text-primary">+</button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-[10px] text-accent-rust uppercase tracking-widest hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="pt-8 border-t border-text-muted/30">
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-text-muted uppercase tracking-widest text-sm">Total</span>
                    <span className="text-3xl font-display font-bold text-primary">${cartTotal}</span>
                  </div>
                  <button className="w-full bg-primary text-background-dark font-bold py-5 uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors">
                    Checkout Now
                  </button>
                </div>
              </div>
            )}
          </motion.section>
        )}
      </main>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-background-dark/95 backdrop-blur-xl flex flex-col items-center justify-center p-8"
        >
          <button 
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-4 left-4 text-text-cream size-10 flex items-center justify-center"
          >
            <X size={32} />
          </button>
          
          <div className="flex flex-col gap-8 text-center">
            {[
              { name: 'Shop All', action: () => { setView('home'); setIsMenuOpen(false); setTimeout(() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }), 100); } },
              { name: 'My Order', action: () => { setView('cart'); setIsMenuOpen(false); } },
              { name: 'Roasts', action: () => setIsMenuOpen(false) },
              { name: 'Brewing', action: () => setIsMenuOpen(false) },
              { name: 'Education', action: () => setIsMenuOpen(false) },
            ].map((item, i) => (
              <motion.button
                key={item.name}
                onClick={item.action}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="font-display text-4xl font-bold hover:text-primary transition-colors text-text-cream"
              >
                {item.name}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

const ProductCard: React.FC<{ product: Product; onClick: () => void }> = ({ product, onClick }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="w-[260px] group cursor-pointer"
    >
      <div className="aspect-[3/4] bg-surface-dark border border-text-muted/20 mb-4 overflow-hidden relative">
        {product.limited && (
          <div className="absolute top-2 left-2 bg-accent-rust text-[10px] text-text-cream uppercase tracking-wider px-2 py-1 z-10">
            Limited
          </div>
        )}
        <img 
          alt={product.name} 
          className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500 mix-blend-luminosity" 
          src={product.image}
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="border-b border-text-muted/30 pb-3">
        <div className="flex justify-between items-start mb-1">
          <h4 className="font-display text-lg font-bold text-text-cream">{product.name}</h4>
          <span className="font-body text-sm text-text-muted">${product.price}</span>
        </div>
        <p className="font-body text-[12px] text-primary uppercase tracking-wider">{product.type}</p>
      </div>
    </motion.div>
  );
}

