'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Upload, Shield, Truck, Printer } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function HomePage() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-primary-50 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-primary-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary-300 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Custom 3D Prints
              <br />
              <span className="text-primary-600">Delivered Fast</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-600 mb-8">
              Upload your design or choose from our catalog. High-quality printing in PLA, resin, and more. 
              Perfect for makers, designers, and hobbyists.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/custom" className="btn-primary flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Upload Your Design
              </Link>
              <Link href="/products" className="btn-secondary flex items-center gap-2">
                Browse Products
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Miniatures', icon: '🎮', href: '/products?category=miniatures' },
              { name: 'Parts & Prototypes', icon: '⚙️', href: '/products?category=parts' },
              { name: 'Art & Decor', icon: '🎨', href: '/products?category=art' },
              { name: 'Tools & Gadgets', icon: '🔧', href: '/products?category=tools' },
            ].map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="card p-6 text-center hover:shadow-lg transition-all hover:border-primary-200 group"
              >
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                  {cat.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-12 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Upload, title: 'Upload', desc: 'Upload your STL or OBJ file' },
              { icon: Printer, title: 'We Print', desc: 'We manufacture your part' },
              { icon: Shield, title: 'Quality Check', desc: 'Every piece is inspected' },
              { icon: Truck, title: 'Fast Delivery', desc: 'Ships in 3-5 business days' },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
            <Link href="/products" className="text-primary-600 font-medium hover:text-primary-700 flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to bring your ideas to life?</h2>
          <p className="text-primary-100 text-lg mb-8">
            Get instant pricing when you upload your 3D design. No minimum order required.
          </p>
          <Link href="/custom" className="inline-flex items-center gap-2 bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-primary-50 transition-colors">
            Upload Your Design Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}