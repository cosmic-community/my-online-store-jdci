import { Review } from '@/types'
import { getMetafieldValue } from '@/types'
import StarRating from '@/components/StarRating'
import Link from 'next/link'

export default function ReviewCard({ review, showProduct = true }: { review: Review; showProduct?: boolean }) {
  const reviewerName = getMetafieldValue(review.metadata?.reviewer_name) || 'Anonymous'
  const title = getMetafieldValue(review.metadata?.review_title)
  const text = getMetafieldValue(review.metadata?.review_text)
  const rating = review.metadata?.rating || 0
  const verified = review.metadata?.verified_purchase
  const product = review.metadata?.product

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <StarRating rating={typeof rating === 'number' ? rating : 0} />
            {verified && (
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                ✓ Verified
              </span>
            )}
          </div>
          <p className="text-sm text-gray-600">by {reviewerName}</p>
        </div>
      </div>
      {title && <h4 className="font-semibold text-gray-900 mb-2">{title}</h4>}
      {text && <p className="text-gray-700 text-sm leading-relaxed">{text}</p>}
      {showProduct && product && product.slug && (
        <Link href={`/products/${product.slug}`} className="inline-block mt-4 text-sm text-brand-600 hover:text-brand-700 font-medium">
          View product: {product.title} →
        </Link>
      )}
    </div>
  )
}