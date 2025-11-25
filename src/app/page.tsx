import Link from "next/link";
import { getAllCategories, getFeaturedProducts, getProductsOnSale, getMostPurchasedProducts } from "@/lib/api/products";
import { ProductCard } from "@/components/product/product-card";

export const revalidate = 300;

export default function HomePage() {
  const categories = getAllCategories();
  const dealsProducts = getProductsOnSale(12);
  const featuredProducts = getFeaturedProducts(12);
  const popularProducts = getMostPurchasedProducts(12);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Professional */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="absolute top-0 right-0 w-1/2 h-full">
          <div className="absolute top-20 right-20 w-64 h-64 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
          <div className="absolute top-40 right-40 w-64 h-64 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        </div>

        <div className="container relative">
          <div className="max-w-3xl py-20 md:py-32">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm font-semibold">Fresh Arrivals Daily</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Fresh Groceries
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                Delivered Fast
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-10 leading-relaxed max-w-2xl">
              Shop from 200+ premium products with same-day delivery. Quality guaranteed, best prices, and exceptional service.
            </p>

            <div className="flex flex-wrap gap-4 mb-16">
              <Link href="/category/vegetables-fruits">
                <button className="btn btn-primary px-8 py-4 text-base">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  Start Shopping
                </button>
              </Link>
              <Link href="/offers">
                <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/20">
                  View Offers
                </button>
              </Link>
            </div>

            {/* Trust Indicators - Professional Spacing */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/20">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl">🚚</span>
                </div>
                <div>
                  <div className="text-white font-semibold text-lg mb-1">Free Delivery</div>
                  <div className="text-blue-200 text-sm">On orders ₹500+</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl">✨</span>
                </div>
                <div>
                  <div className="text-white font-semibold text-lg mb-1">Fresh Quality</div>
                  <div className="text-blue-200 text-sm">100% Guaranteed</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl">💰</span>
                </div>
                <div>
                  <div className="text-white font-semibold text-lg mb-1">Best Prices</div>
                  <div className="text-blue-200 text-sm">Lowest guaranteed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section - Professional Spacing */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Browse our wide selection of fresh products delivered to your doorstep</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {categories.slice(0, 10).map((category, index) => (
              <Link
                key={category.id}
                href={`/category/${category.slug}`}
                className="group relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-200 hover:border-blue-300"
              >
                <div className="text-center">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2 leading-tight">
                    {category.name}
                  </h3>
                  <p className="text-xs text-gray-500">{category.productCount} items</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Deals Section - Professional Spacing */}
      <section className="section bg-gradient-to-br from-orange-50 to-red-50">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                <span className="text-5xl">🔥</span>
                Best Deals
              </h2>
              <p className="text-gray-600 text-lg">Limited time offers - Grab them now!</p>
            </div>
            <Link href="/offers" className="hidden md:flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all text-lg">
              View All
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {dealsProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Top Rated Section - Professional Spacing */}
      <section className="section bg-white">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                <span className="text-5xl">⭐</span>
                Top Rated Products
              </h2>
              <p className="text-gray-600 text-lg">Customer favorites with highest ratings</p>
            </div>
            <Link href="/category/vegetables-fruits" className="hidden md:flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all text-lg">
              View All
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Most Purchased Section - Professional Spacing */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                <span className="text-5xl">🏆</span>
                Most Purchased
              </h2>
              <p className="text-gray-600 text-lg">Popular choices among our customers</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section - Professional Spacing */}
      <section className="section bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
              Get Exclusive Deals & Updates
            </h2>
            <p className="text-blue-100 text-xl mb-10 leading-relaxed">
              Subscribe to our newsletter and never miss out on special offers
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-base"
              />
              <button className="btn btn-primary px-8 py-4 whitespace-nowrap text-base">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
