import { Variant } from '@/types'
import { getMetafieldValue } from '@/types'

export default function VariantList({ variants }: { variants: Variant[] }) {
  if (!variants || variants.length === 0) return null
  return (
    <div className="space-y-3">
      {variants.map((variant) => {
        const name = getMetafieldValue(variant.metadata?.variant_name) || variant.title
        const sku = getMetafieldValue(variant.metadata?.sku)
        const adjustment = variant.metadata?.price_adjustment
        const stock = variant.metadata?.stock_quantity
        const image = variant.metadata?.variant_image

        return (
          <div key={variant.id} className="flex items-center gap-4 p-3 border border-gray-200 rounded-lg hover:border-brand-500 transition-colors">
            {image && (
              <img
                src={`${image.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                alt={name}
                className="w-14 h-14 rounded-md object-cover"
                width={56}
                height={56}
              />
            )}
            <div className="flex-1">
              <p className="font-semibold text-gray-900">{name}</p>
              {sku && <p className="text-xs text-gray-500">SKU: {sku}</p>}
            </div>
            <div className="text-right">
              {typeof adjustment === 'number' && adjustment !== 0 && (
                <p className="text-sm font-medium text-gray-700">
                  {adjustment > 0 ? '+' : ''}${adjustment.toFixed(2)}
                </p>
              )}
              {typeof stock === 'number' && (
                <p className="text-xs text-gray-500">{stock} in stock</p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}