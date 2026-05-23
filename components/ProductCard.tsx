import Link from 'next/link'
import { Product } from '@/types'
import { getMetafieldValue } from '@/types'

export default function ProductCard({ product }: { product: Product }) {
  const name = getMetafieldValue(product.metadata?.name) || product.title
  const price = product.metadata?.price
  const image = product.metadata?.main_image
  const status = getMetafieldValue(product.metadata?.inventory_status)
  const featured = product.metadata?.featured
  const category = product.metadata?.category

  return (
    <Link href={`/products/${product.slug}`} className="group">
      <div className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-brand-500 hover:shadow-lg transition-all duration-200">
        <div className="aspect-square bg-gray-100 relative overflow-hidden">
          {image ? (
            <img
              src={`${image.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              width={300}
              height={300}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">No image</div>
          )}
          {featured && (
            <span className="absolute top-3 left-3 bg-brand-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
              Featured
            </span>
          )}
          {status && (
            <span className={`absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded-full ${
              status === 'In Stock' ? 'bg-green-100 text-green-700' :
              status === 'Low Stock' ? 'bg-yellow-100 text-yellow-700' :
              status === 'Out of Stock' ? 'bg-red-100 text-red-700' :
              'bg-blue-100 text-blue-700'
            }`}>
              {status}
            </span>
          )}
        </div>
        <div className="p-4">
          {category && category.title && (
            <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">{category.title}</p>
          )}
          <h3 className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-1">{name}</h3>
          {typeof price === 'number' && (
            <p className="mt-2 text-lg font-bold text-gray-900">${price.toFixed(2)}</p>
          )}
        </div>
      </div>
    </Link>
  )
}