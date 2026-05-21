import { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { ChevronDown, ChevronUp } from 'lucide-react'
import Seo from '../components/Seo'
import { useProduct, useProducts } from '../hooks/useProducts'
import { PRODUCT_CATEGORIES } from '../constants'
import type { Product } from '../types'

const PLACEHOLDER = 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=800&q=80'
const PLACEHOLDER_THUMB = 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=200&q=60'

// ── Accordion ────────────────────────────────────────────────────────────────
function Accordion({ label, content, defaultOpen = false }: { label: string; content: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)

  const items = content.split('\n').map(s => s.trim()).filter(Boolean)
  const isList = items.length > 1

  return (
    <div className="border-b border-gray-100">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between py-4 text-left"
      >
        <span className="text-sm font-bold uppercase tracking-widest text-brand-dark">{label}</span>
        {open
          ? <ChevronUp size={16} className="text-gray-400 flex-shrink-0" />
          : <ChevronDown size={16} className="text-gray-400 flex-shrink-0" />
        }
      </button>
      {open && (
        <div className="pb-4">
          {isList ? (
            <ul className="space-y-1">
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-brand-red mt-0.5 flex-shrink-0">–</span>
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-600 leading-relaxed">{content}</p>
          )}
        </div>
      )}
    </div>
  )
}

// ── Related products ─────────────────────────────────────────────────────────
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

function RelatedCard({ product }: { product: Product }) {
  const img = product.images?.[0]?.trim() || PLACEHOLDER_THUMB
  return (
    <Link to={`/nos-produits/${product.slug}`} className="group block">
      <div className="aspect-square overflow-hidden rounded-sm bg-gray-100 mb-3">
        <img
          src={img}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <h4 className="font-display text-brand-dark text-base uppercase tracking-wide leading-tight group-hover:text-brand-red transition-colors">
        {product.name}
      </h4>
      {product.short_description && <BulletList text={product.short_description} />}
      <span className="mt-3 inline-flex items-center justify-center w-full py-2 bg-brand-red text-white text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-red-600 transition-colors">
        En savoir plus
      </span>
    </Link>
  )
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const { product, loading, error } = useProduct(slug ?? '')
  const [activeImg, setActiveImg] = useState(0)

  const catLabel = product
    ? (PRODUCT_CATEGORIES.find(c => c.id === product.category)?.label ?? product.category)
    : ''

  const { products: related } = useProducts({
    category: product?.category,
    limit: 3,
  })
  const relatedFiltered = related.filter(p => p.slug !== slug).slice(0, 3)

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-cream pt-28 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-red border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (error || !product) {
    return <Navigate to="/nos-produits" replace />
  }

  const images = product.images?.filter(u => u.trim()) ?? []
  const mainImg = images[activeImg] || PLACEHOLDER
  const thumbs  = images.length > 0 ? images : [PLACEHOLDER]

  const accordions: { label: string; field: string | null }[] = [
    { label: 'Composition',            field: product.composition },
    { label: 'Conditions de préparation', field: product.conditions_preparation },
    { label: 'Infos pratiques',        field: product.infos_pratiques },
    { label: 'Allergènes',             field: product.allergenes },
    { label: 'Options',                field: product.options },
  ].filter(a => a.field)

  return (
    <>
      <Seo
        title={`${product.name} – Lyly's`}
        description={product.short_description?.split('\n')[0] ?? `Découvrez ${product.name} chez Lyly's`}
        canonical={`/nos-produits/${product.slug}`}
        ogImage={images[0]}
      />

      <div className="bg-brand-cream pt-20 min-h-screen">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <nav className="flex items-center gap-2 text-xs text-gray-400 flex-wrap">
            <Link to="/" className="hover:text-brand-dark transition-colors">Accueil</Link>
            <span>/</span>
            <Link to="/nos-produits" className="hover:text-brand-dark transition-colors">Nos produits</Link>
            <span>/</span>
            <Link
              to={`/nos-produits?categorie=${product.category}`}
              className="hover:text-brand-dark transition-colors"
            >
              {catLabel}
            </Link>
            <span>/</span>
            <span className="text-brand-dark font-medium">{product.name}</span>
          </nav>
        </div>

        {/* Main content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">

            {/* Left — images */}
            <div>
              <div className="aspect-square rounded-sm overflow-hidden bg-gray-200">
                <img
                  src={mainImg}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {thumbs.length > 1 && (
                <div className="flex gap-2 mt-3">
                  {thumbs.map((url, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`w-16 h-16 rounded-sm overflow-hidden border-2 transition-colors ${
                        activeImg === i ? 'border-brand-red' : 'border-transparent hover:border-gray-300'
                      }`}
                    >
                      <img src={url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right — info */}
            <div>
              {product.is_bestseller && (
                <span className="inline-block bg-brand-red text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm mb-3">
                  Best-seller
                </span>
              )}

              <h1 className="font-display text-brand-dark text-4xl sm:text-5xl uppercase tracking-wide leading-tight mb-4">
                {product.name}
              </h1>

              {product.description && (
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {product.description}
                </p>
              )}

              {/* Accordions */}
              {accordions.length > 0 && (
                <div className="border-t border-gray-100 mb-6">
                  {accordions.map(({ label, field }, i) => (
                    <Accordion
                      key={label}
                      label={label}
                      content={field!}
                      defaultOpen={i === 0}
                    />
                  ))}
                </div>
              )}

              {/* CTAs */}
              <div className="flex gap-3 flex-wrap">
                <Link
                  to="/#contact"
                  className="px-6 py-3 bg-brand-red text-white text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-red-600 transition-colors"
                >
                  Sur devis
                </Link>
                <Link
                  to="/#contact"
                  className="px-6 py-3 border border-gray-200 text-brand-dark text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-gray-50 transition-colors"
                >
                  Nous contacter
                </Link>
              </div>
              <Link
                to="/#contact"
                className="mt-4 inline-block text-xs text-brand-red hover:underline font-medium"
              >
                Voir nos formules professionnelles →
              </Link>
            </div>
          </div>

          {/* Related products */}
          {relatedFiltered.length > 0 && (
            <div className="mt-20">
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest mb-2">
                Et ça va bien avec
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                {relatedFiltered.map(p => <RelatedCard key={p.id} product={p} />)}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
