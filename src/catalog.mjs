export const PRODUCTS = Object.freeze([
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
].map(product => Object.freeze(product)))
