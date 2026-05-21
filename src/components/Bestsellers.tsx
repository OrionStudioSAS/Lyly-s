import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BESTSELLERS_TITLE,
  BESTSELLERS_CTA_LABEL,
  BESTSELLERS_CTA_HREF,
  BESTSELLERS_TABS,
} from '../constants'
import { useProducts } from '../hooks/useProducts'
import type { Product } from '../types'

const PLACEHOLDER = 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=600&q=80'

function BulletList({ text }: { text: string }) {
  const items = text.split('\n').map(s => s.trim()).filter(Boolean)
  return (
    <ul className="mt-2 space-y-0.5">
      {items.slice(0, 4).map((item, i) => (
        <li key={i} className="flex items-start gap-1.5 text-gray-500 text-xs">
          <span className="text-brand-red mt-0.5 flex-shrink-0">–</span>
          {item}
        </li>
      ))}
    </ul>
  )
}

function ProductCard({ product }: { product: Product }) {
  const img = product.images?.[0]?.trim() || PLACEHOLDER
  return (
    <div className="flex-shrink-0 w-56 sm:w-64 bg-white rounded-sm overflow-hidden shadow-sm border border-gray-100 group">
      <Link to={`/nos-produits/${product.slug}`}>
        <div className="relative h-44 overflow-hidden bg-gray-100">
          <img
            src={img}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/nos-produits/${product.slug}`}>
          <h3 className="font-display text-brand-dark text-xl uppercase tracking-wide leading-tight hover:text-brand-red transition-colors">
            {product.name}
          </h3>
        </Link>
        {product.short_description && (
          <BulletList text={product.short_description} />
        )}
        <Link
          to={`/nos-produits/${product.slug}`}
          className="mt-4 inline-flex items-center justify-center w-full py-2 bg-brand-red text-white text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-red-600 transition-colors"
        >
          En savoir plus
        </Link>
      </div>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="flex-shrink-0 w-56 sm:w-64 bg-white rounded-sm overflow-hidden shadow-sm border border-gray-100 animate-pulse">
      <div className="h-44 bg-gray-200" />
      <div className="p-4 space-y-2">
        <div className="h-5 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-100 rounded w-full" />
        <div className="h-3 bg-gray-100 rounded w-2/3" />
        <div className="h-3 bg-gray-100 rounded w-1/2" />
        <div className="h-8 bg-gray-100 rounded w-full mt-2" />
      </div>
    </div>
  )
}

function TabContent({ mealTime }: { mealTime: string }) {
  const { products, loading } = useProducts({ isBestseller: true, mealTime })

  if (loading) {
    return (
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {[1, 2, 3, 4].map(i => <SkeletonCard key={i} />)}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <p className="text-gray-400 text-sm py-12 text-center">
        Aucun best-seller dans cette catégorie pour le moment.
      </p>
    )
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  )
}

export default function Bestsellers() {
  const [activeTab, setActiveTab] = useState(BESTSELLERS_TABS[0].id)

  return (
    <section className="bg-white py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest">
            Le meilleur pour vous :)
          </p>
        </div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-brand-dark text-5xl sm:text-6xl uppercase tracking-wide">
            {BESTSELLERS_TITLE}
          </h2>
          <Link
            to={BESTSELLERS_CTA_HREF}
            className="hidden sm:inline-flex text-brand-red text-sm font-bold uppercase tracking-widest hover:underline"
          >
            {BESTSELLERS_CTA_LABEL} →
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 mb-8 overflow-x-auto scrollbar-hide">
          {BESTSELLERS_TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-1 text-sm font-bold uppercase tracking-widest whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-brand-red text-brand-red'
                  : 'border-transparent text-gray-300 hover:text-brand-dark'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <TabContent mealTime={activeTab} />
      </div>
    </section>
  )
}
