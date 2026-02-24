export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  category: string;
  rating: number;
  stock: number;
  slug: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    description: "Premium noise-cancelling wireless headphones with 30-hour battery life",
    price: 199.99,
    originalPrice: 249.99,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    category: "Electronics",
    rating: 4.5,
    stock: 15,
    slug: "wireless-headphones"
  },
  {
    id: "2",
    name: "Smart Watch",
    description: "Fitness tracker with heart rate monitor and GPS",
    price: 299.99,
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    category: "Electronics",
    rating: 4.3,
    stock: 8,
    slug: "smart-watch"
  },
  {
    id: "3",
    name: "Leather Backpack",
    description: "Handcrafted leather backpack perfect for daily commute",
    price: 89.99,
    originalPrice: 129.99,
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    category: "Fashion",
    rating: 4.7,
    stock: 20,
    slug: "leather-backpack"
  },
  {
    id: "4",
    name: "Running Shoes",
    description: "Lightweight running shoes with cushioning technology",
    price: 149.99,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    category: "Sports",
    rating: 4.4,
    stock: 12,
    slug: "running-shoes"
  },
  {
    id: "5",
    name: "Coffee Maker",
    description: "Programmable coffee maker with built-in grinder",
    price: 79.99,
    originalPrice: 99.99,
    imageUrl: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500",
    category: "Home",
    rating: 4.2,
    stock: 5,
    slug: "coffee-maker"
  },
  {
    id: "6",
    name: "Yoga Mat",
    description: "Non-slip eco-friendly yoga mat with carrying strap",
    price: 39.99,
    imageUrl: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500",
    category: "Sports",
    rating: 4.6,
    stock: 25,
    slug: "yoga-mat"
  }
];