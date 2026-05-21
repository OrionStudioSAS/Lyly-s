import { Link } from 'react-router-dom'
import {
  PRODUCTS_TITLE,
  PRODUCTS_CTA_LABEL,
  PRODUCTS_CTA_HREF,
  PRODUCT_CATEGORIES,
} from '../constants'

export default function ProductsSection() {
  return (
    <section className="bg-brand-cream py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-display text-brand-dark text-5xl sm:text-6xl uppercase tracking-wide">
            {PRODUCTS_TITLE}
          </h2>
          <Link
            to={PRODUCTS_CTA_HREF}
            className="hidden sm:inline-flex text-brand-red text-sm font-bold uppercase tracking-widest underline-offset-4 hover:underline"
          >
            {PRODUCTS_CTA_LABEL} →
          </Link>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/nos-produits?categorie=${cat.id}`}
              className="flex flex-col items-center gap-3 bg-brand-dark rounded-sm p-4 hover:bg-brand-brown transition-colors group"
            >
              <span className="text-3xl">{cat.icon}</span>
              <span className="text-white text-xs font-semibold uppercase tracking-wider text-center leading-tight">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-6 sm:hidden text-center">
          <Link
            to={PRODUCTS_CTA_HREF}
            className="text-brand-red text-sm font-bold uppercase tracking-widest"
          >
            {PRODUCTS_CTA_LABEL} →
          </Link>
        </div>
      </div>
    </section>
  )
}
