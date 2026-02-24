"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Star, Eye } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  rating: number;
  slug: string;
}

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  imageUrl,
  rating,
  slug
}: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [imgSrc, setImgSrc] = useState(imageUrl);
  const [isHovered, setIsHovered] = useState(false);
  
  const discount = originalPrice 
    ? Math.round(((originalPrice - price) / originalPrice) * 100) 
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id,
      name,
      price,
      imageUrl: imgSrc,
      quantity: 1
    });
    toast.success(`${name} added to cart!`, {
      icon: "🛒",
    });
  };

  const handleImageError = () => {
    const colors = ['2563eb', '16a34a', 'b45309', 'dc2626', '7c3aed', 'db2777'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    const svgDataUrl = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Crect width='600' height='400' fill='%23${randomColor}'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='24' font-family='Arial, sans-serif'%3E${encodeURIComponent(name)}%3C/text%3E%3C/svg%3E`;
    
    setImgSrc(svgDataUrl);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {discount > 0 && (
          <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
            -{discount}% OFF
          </span>
        )}
        {!originalPrice && (
          <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
            NEW
          </span>
        )}
      </div>

      {/* Image */}
      <Link href={`/product/${slug}`} className="block relative">
        <div className="relative h-72 w-full overflow-hidden bg-gray-100">
          <Image
            src={imgSrc}
            alt={name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={handleImageError}
          />
          
          {/* Quick View - Appears on hover */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center"
          >
            <button className="bg-white p-3 rounded-full hover:bg-blue-600 hover:text-white transition transform hover:scale-110">
              <Eye className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </Link>
      
      {/* Content */}
      <div className="p-5">
        <Link href={`/product/${slug}`}>
          <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors line-clamp-1">
            {name}
          </h3>
        </Link>
        
        {/* Rating */}
        <div className="flex items-center mt-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(rating)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">({rating})</span>
          <span className="text-sm text-gray-400 ml-2">(128 reviews)</span>
        </div>
        
        {/* Price and Cart */}
        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              ${price.toFixed(2)}
            </span>
            {originalPrice && (
              <span className="text-sm text-gray-500 line-through ml-2">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleAddToCart}
            className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors shadow-md hover:shadow-xl"
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}