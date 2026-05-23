import Link from 'next/link'

export default function SectionHeader({
  title,
  subtitle,
  link,
  linkText,
}: {
  title: string
  subtitle?: string
  link?: string
  linkText?: string
}) {
  return (
    <div className="flex items-end justify-between mb-8">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
        {subtitle && <p className="text-gray-600 mt-2">{subtitle}</p>}
      </div>
      {link && linkText && (
        <Link href={link} className="text-brand-600 hover:text-brand-700 font-semibold whitespace-nowrap">
          {linkText} →
        </Link>
      )}
    </div>
  )
}