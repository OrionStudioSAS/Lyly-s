import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import Seo from '../components/Seo'
import {
  PRODUCTS_TITLE,
  PRODUCT_CATEGORIES,
  SEO_PRODUCTS_TITLE,
  SEO_PRODUCTS_DESCRIPTION,
} from '../constants'
import { useProducts } from '../hooks/useProducts'
import type { Product } from '../types'

const PLACEHOLDER = 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=600&q=80'

function BulletList({ text }: { text: string }) {
  const items = text.split('\n').map(s => s.trim()).filter(Boolean)
  return (
    <ul className="mt-2 space-y-0.5">
      {items.slice(0, 5).map((item, i) => (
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
  const catLabel = PRODUCT_CATEGORIES.find(c => c.id === product.category)?.label ?? product.category

  return (
    <div className="bg-white rounded-sm overflow-hidden shadow-sm border border-gray-100 group flex flex-col">
      <Link to={`/nos-produits/${product.slug}`} className="block relative overflow-hidden">
        <div className="h-48 bg-gray-100 overflow-hidden">
          <img
            src={img}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <Link to={`/nos-produits/${product.slug}`}>
            <h3 className="font-display text-brand-dark text-xl uppercase tracking-wide leading-tight hover:text-brand-red transition-colors">
              {product.name}
            </h3>
          </Link>
          {product.is_bestseller && (
            <span className="flex-shrink-0 bg-brand-red text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm">
              Best-seller
            </span>
          )}
        </div>

        {product.short_description && <BulletList text={product.short_description} />}

        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-gray-300 text-xs uppercase tracking-widest">{catLabel}</span>
          <Link
            to={`/nos-produits/${product.slug}`}
            className="px-4 py-2 bg-brand-red text-white text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-red-600 transition-colors"
          >
            En savoir plus
          </Link>
        </div>
      </div>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-sm overflow-hidden shadow-sm border border-gray-100 animate-pulse">
      <div className="h-48 bg-gray-200" />
      <div className="p-5 space-y-2">
        <div className="h-5 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-100 rounded w-full" />
        <div className="h-3 bg-gray-100 rounded w-2/3" />
        <div className="h-3 bg-gray-100 rounded w-1/2" />
        <div className="flex justify-between mt-4">
          <div className="h-3 bg-gray-100 rounded w-20" />
          <div className="h-8 bg-gray-200 rounded w-28" />
        </div>
      </div>
    </div>
  )
}

export default function NosProduitsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('categorie') || 'all'
  const [search, setSearch] = useState(searchParams.get('q') || '')
  const [debouncedSearch, setDebouncedSearch] = useState(search)

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 300)
    return () => clearTimeout(t)
  }, [search])

  const { products, loading } = useProducts({
    category: activeCategory !== 'all' ? activeCategory : undefined,
    search: debouncedSearch || undefined,
  })

  const setCategory = (id: string) => {
    const params: Record<string, string> = {}
    if (id !== 'all') params.categorie = id
    if (search) params.q = search
    setSearchParams(params)
  }

  return (
    <>
      <Seo
        title={SEO_PRODUCTS_TITLE}
        description={SEO_PRODUCTS_DESCRIPTION}
        canonical="/nos-produits"
      />

      {/* Page hero */}
      <div className="bg-brand-dark pt-28 pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-white text-6xl sm:text-7xl uppercase tracking-wide">
            {PRODUCTS_TITLE}
          </h1>
        </div>
      </div>

      {/* Sticky filter bar */}
      <div className="bg-brand-cream border-b border-gray-200 sticky top-16 lg:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setCategory('all')}
            className={`flex-shrink-0 px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-sm transition-colors ${
              activeCategory === 'all'
                ? 'bg-brand-dark text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            Tout voir
          </button>
          {PRODUCT_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-sm transition-colors ${
                activeCategory === cat.id
                  ? 'bg-brand-dark text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results bar */}
      <div className="bg-brand-cream py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <p className="text-gray-400 text-sm font-medium flex-shrink-0">
            {loading ? '…' : `${products.length} produit${products.length !== 1 ? 's' : ''}`}
          </p>
          {/* Search */}
          <div className="relative max-w-xs w-full">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher…"
              className="w-full bg-white border border-gray-200 rounded-sm pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-brand-red"
            />
          </div>
        </div>
      </div>

      {/* Products grid */}
      <div className="bg-brand-cream py-6 px-4 sm:px-6 min-h-[50vh]">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-gray-400 text-lg font-medium">Aucun produit trouvé.</p>
              <button
                onClick={() => { setSearch(''); setCategory('all') }}
                className="mt-4 text-brand-red text-sm font-bold uppercase tracking-widest hover:underline"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
