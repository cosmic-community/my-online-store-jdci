import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-brand-600 via-brand-500 to-brand-700 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative">
        <div className="max-w-2xl">
          <span className="inline-block bg-white/20 backdrop-blur text-white text-sm font-semibold px-3 py-1 rounded-full mb-4">
            ✨ New Collection
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Discover Products You'll Love
          </h1>
          <p className="text-lg md:text-xl text-brand-50 mb-8 leading-relaxed">
            Hand-picked items from trusted brands. Shop our curated collection of premium products.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/products"
              className="inline-block bg-white text-brand-700 hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg"
            >
              Shop Now
            </Link>
            <Link
              href="/categories"
              className="inline-block bg-transparent border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}