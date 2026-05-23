import { getFeaturedProducts, getProducts, getCategories, getReviews } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import ProductCard from '@/components/ProductCard'
import CategoryCard from '@/components/CategoryCard'
import ReviewCard from '@/components/ReviewCard'
import SectionHeader from '@/components/SectionHeader'

export default async function HomePage() {
  const [featured, allProducts, categories, reviews] = await Promise.all([
    getFeaturedProducts(),
    getProducts(),
    getCategories(),
    getReviews(),
  ])

  const featuredProducts = featured.length > 0 ? featured : allProducts.slice(0, 4)
  const topReviews = reviews.slice(0, 3)

  return (
    <>
      <Hero />

      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <SectionHeader
            title="Shop by Category"
            subtitle="Find exactly what you're looking for"
            link="/categories"
            linkText="View all"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.slice(0, 3).map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>
      )}

      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <SectionHeader
            title="Featured Products"
            subtitle="Our hand-picked favorites"
            link="/products"
            linkText="See all products"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {topReviews.length > 0 && (
        <section className="bg-white py-16 mt-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="What Customers Say"
              subtitle="Real reviews from real customers"
              link="/reviews"
              linkText="Read all reviews"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {topReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}