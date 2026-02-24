import Link from "next/link";
import { ArrowLeft, Truck, Shield, CreditCard, Headphones, MapPin, Phone, Mail } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About StyleStore</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Your premier destination for quality products at unbeatable prices
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-8 group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition" />
          Back to Home
        </Link>

        {/* Mission */}
        <div className="bg-white rounded-3xl shadow-xl p-10 mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            At StyleStore, we believe that everyone deserves access to high-quality products 
            at affordable prices. We work directly with manufacturers to bring you the best 
            deals on everything from electronics to fashion, home goods to sports equipment.
          </p>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
            <p className="text-gray-600">On orders over $50, anywhere in Ethiopia</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
            <p className="text-gray-600">100% secure transactions guaranteed</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Money Back</h3>
            <p className="text-gray-600">30-day money-back guarantee</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Headphones className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
            <p className="text-gray-600">Always here to help you</p>
          </div>
        </div>

        {/* Contact Info - Your Information */}
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Get in Touch</h2>
          <div className="space-y-4 text-lg">
            <div className="flex items-center justify-center gap-3 text-gray-700">
              <MapPin className="w-6 h-6 text-blue-600" />
              <span>Jimma, Ethiopia</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-gray-700">
              <Phone className="w-6 h-6 text-blue-600" />
              <span>0902239662</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-gray-700">
              <Mail className="w-6 h-6 text-blue-600" />
              <span>mahammedsanimuaz@mail.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}