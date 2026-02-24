import { products } from "@/lib/data/products";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-8 group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition" />
          Back to Home
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">All Products</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse our complete collection of amazing products
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
          {products.map((product) => (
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
      </div>
      <Footer />
    </div>
  );
}