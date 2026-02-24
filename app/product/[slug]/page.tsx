import { products } from "@/lib/data/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, ArrowLeft } from "lucide-react";
import AddToCartButton from "@/components/AddToCartButton";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.slug === params.slug);
  
  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Shopping
        </Link>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Image */}
            <div className="relative h-96 w-full rounded-2xl overflow-hidden bg-gray-100">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            
            {/* Details */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="text-gray-600 ml-2">
                  {product.rating} / 5 (128 reviews)
                </span>
              </div>
              
              <div className="mb-6">
                {product.originalPrice ? (
                  <>
                    <span className="text-4xl font-bold text-blue-600">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-xl text-gray-500 line-through ml-3">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                    <span className="ml-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm">
                      Save ${(product.originalPrice - product.price).toFixed(2)}
                    </span>
                  </>
                ) : (
                  <span className="text-4xl font-bold text-blue-600">
                    ${product.price.toFixed(2)}
                  </span>
                )}
              </div>
              
              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                {product.description}
              </p>
              
              <div className="mb-6 p-4 bg-gray-50 rounded-xl">
                <p className="font-semibold mb-2">Availability:</p>
                {product.stock > 0 ? (
                  <p className="text-green-600">
                    ✓ In Stock ({product.stock} available)
                  </p>
                ) : (
                  <p className="text-red-600">✗ Out of Stock</p>
                )}
              </div>
              
              <AddToCartButton product={product} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}