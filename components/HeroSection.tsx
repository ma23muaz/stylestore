"use client";

import { motion } from "framer-motion";
import { ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white overflow-hidden">
      {/* Animated background circles */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 -right-4 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
      </div>
      
      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              Welcome to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
                StyleStore
              </span>
            </h1>
            
            <p className="text-2xl md:text-3xl mb-6 text-blue-100">
              Discover Amazing Products at Unbeatable Prices
            </p>
            
            <p className="text-xl mb-12 text-white/90 max-w-2xl mx-auto">
              Free shipping on orders over $50 • 24/7 Customer Support • 30-Day Returns
            </p>
            
            <div className="flex flex-wrap gap-6 justify-center">
              <Link
                href="/products"
                className="group bg-white text-blue-600 px-10 py-5 rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-110 shadow-2xl flex items-center gap-3 text-lg"
              >
                <ShoppingBag className="w-6 h-6" />
                Start Shopping
                <span className="group-hover:translate-x-2 transition">→</span>
              </Link>
              
              <Link
                href="/about"
                className="group border-2 border-white text-white px-10 py-5 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition transform hover:scale-110 flex items-center gap-3 text-lg"
              >
                Learn More
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition" />
              </Link>
            </div>
          </motion.div>

          {/* Floating stats */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
          >
            {[
              { number: "10K+", text: "Happy Customers" },
              { number: "500+", text: "Products" },
              { number: "24/7", text: "Support" },
              { number: "30-Day", text: "Returns" },
            ].map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center transform hover:scale-105 transition">
                <div className="text-3xl font-bold mb-2">{stat.number}</div>
                <div className="text-sm text-blue-100">{stat.text}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}