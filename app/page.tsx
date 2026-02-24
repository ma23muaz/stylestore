import { products } from "@/lib/data/products";
import ProductCard from "@/components/ProductCard";
import HeroSection from "@/components/HeroSection";
import CategoryBar from "@/components/CategoryBar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Sparkles, TrendingUp, Star, Truck, Shield, Clock, Gift } from "lucide-react";

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.slice(2, 6);
  const bestSellers = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <HeroSection />
      <CategoryBar />
      
      <div className="container mx-auto px-4 py-16 max-w-7xl">
        {/* Trust Badges - Centered */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 max-w-4xl mx-auto">
          {[
            { icon: Truck, text: "Free Shipping", sub: "On orders $50+" },
            { icon: Shield, text: "Secure Payment", sub: "100% protected" },
            { icon: Clock, text: "24/7 Support", sub: "Always here" },
            { icon: Gift, text: "Best Offers", sub: "Weekly deals" },
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition flex items-center gap-3 justify-center">
              <div className="bg-blue-100 p-3 rounded-full">
                <item.icon className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{item.text}</p>
                <p className="text-sm text-gray-500">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Products - Centered */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-8 h-8 text-blue-600" />
              <h2 className="text-4xl font-bold text-gray-900">Featured Products</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Handpicked just for you, our most loved items</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            {featuredProducts.map((product) => (
              <div key={product.id} className="w-full max-w-sm">
                <ProductCard
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  originalPrice={product.originalPrice}
                  imageUrl={product.imageUrl}
                  rating={product.rating}
                  slug={product.slug}
                />
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              href="/products" 
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition transform hover:scale-105 shadow-lg"
            >
              View All Products
              <span className="text-xl">→</span>
            </Link>
          </div>
        </section>

        {/* Promo Banner - Centered */}
        <section className="relative mb-20 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative z-10 px-8 py-20 text-white text-center">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">Summer Sale! 🔥</h2>
            <p className="text-2xl md:text-3xl mb-10 text-blue-100">Get up to 50% off on selected items</p>
            <button className="bg-white text-blue-600 px-12 py-4 rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-110 shadow-xl text-lg">
              Shop Now
            </button>
          </div>
        </section>

        {/* New Arrivals - Centered */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <TrendingUp className="w-8 h-8 text-green-600" />
              <h2 className="text-4xl font-bold text-gray-900">New Arrivals</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Fresh from the collection, be the first to own</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            {newArrivals.map((product) => (
              <div key={product.id} className="w-full max-w-sm">
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  originalPrice={product.originalPrice}
                  imageUrl={product.imageUrl}
                  rating={product.rating}
                  slug={product.slug}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Best Sellers - Centered */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
              <h2 className="text-4xl font-bold text-gray-900">Best Sellers</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Most popular products this week</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            {bestSellers.map((product) => (
              <div key={product.id} className="w-full max-w-sm">
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  originalPrice={product.originalPrice}
                  imageUrl={product.imageUrl}
                  rating={product.rating}
                  slug={product.slug}
                />
              </div>
            ))}
          </div>
        </section>
      </div>
      
      <Footer />
    </div>
  );
}