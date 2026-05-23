// app/products/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProductBySlug, getVariantsByProduct, getReviewsByProduct } from '@/lib/cosmic'
import { getMetafieldValue } from '@/types'
import VariantList from '@/components/VariantList'
import ReviewCard from '@/components/ReviewCard'
import StarRating from '@/components/StarRating'

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) notFound()

  const [variants, reviews] = await Promise.all([
    getVariantsByProduct(product.id),
    getReviewsByProduct(product.id),
  ])

  const name = getMetafieldValue(product.metadata?.name) || product.title
  const description = getMetafieldValue(product.metadata?.description)
  const price = product.metadata?.price
  const sku = getMetafieldValue(product.metadata?.sku)
  const mainImage = product.metadata?.main_image
  const gallery = product.metadata?.gallery || []
  const status = getMetafieldValue(product.metadata?.inventory_status)
  const stockQty = product.metadata?.stock_quantity
  const category = product.metadata?.category
  const featured = product.metadata?.featured

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + (typeof r.metadata?.rating === 'number' ? r.metadata.rating : 0), 0) / reviews.length
      : 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-brand-600">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/products" className="hover:text-brand-600">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <div className="aspect-square bg-white rounded-2xl overflow-hidden border border-gray-200 mb-4">
            {mainImage ? (
              <img
                src={`${mainImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                alt={name}
                className="w-full h-full object-cover"
                width={600}
                height={600}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">No image</div>
            )}
          </div>

          {gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-3">
              {gallery.slice(0, 8).map((img, idx) => (
                <div key={idx} className="aspect-square bg-white rounded-lg overflow-hidden border border-gray-200">
                  <img
                    src={`${img.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                    alt={`${name} ${idx + 1}`}
                    className="w-full h-full object-cover"
                    width={150}
                    height={150}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          {category && category.slug && (
            <Link href={`/categories/${category.slug}`} className="inline-block text-sm text-brand-600 hover:text-brand-700 font-semibold uppercase tracking-wide mb-2">
              {category.title}
            </Link>
          )}

          <div className="flex items-start justify-between gap-4 mb-3">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{name}</h1>
            {featured && (
              <span className="bg-brand-100 text-brand-700 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                ⭐ Featured
              </span>
            )}
          </div>

          {reviews.length > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <StarRating rating={avgRating} />
              <span className="text-sm text-gray-600">
                {avgRating.toFixed(1)} ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
              </span>
            </div>
          )}

          {typeof price === 'number' && (
            <p className="text-4xl font-bold text-gray-900 mb-6">${price.toFixed(2)}</p>
          )}

          <div className="flex flex-wrap items-center gap-3 mb-6">
            {status && (
              <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                status === 'In Stock' ? 'bg-green-100 text-green-700' :
                status === 'Low Stock' ? 'bg-yellow-100 text-yellow-700' :
                status === 'Out of Stock' ? 'bg-red-100 text-red-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {status}
              </span>
            )}
            {typeof stockQty === 'number' && (
              <span className="text-sm text-gray-600">{stockQty} units available</span>
            )}
            {sku && <span className="text-sm text-gray-500">SKU: {sku}</span>}
          </div>

          {description && (
            <div className="prose prose-sm max-w-none text-gray-700 mb-8" dangerouslySetInnerHTML={{ __html: description }} />
          )}

          <button
            disabled={status === 'Out of Stock'}
            className={`w-full font-semibold py-3 px-6 rounded-lg transition-colors mb-8 ${
              status === 'Out of Stock'
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                : 'bg-brand-600 hover:bg-brand-700 text-white'
            }`}
          >
            {status === 'Out of Stock' ? 'Out of Stock' : 'Add to Cart'}
          </button>

          {variants.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Available Variants</h2>
              <VariantList variants={variants} />
            </div>
          )}
        </div>
      </div>

      {reviews.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} showProduct={false} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}