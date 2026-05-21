import { Link } from 'react-router-dom'
import {
  HERO_TITLE_LINE1,
  HERO_TITLE_LINE2,
  HERO_DESCRIPTION,
  HERO_BTN_PRODUCTS,
  HERO_BTN_PRODUCTS_HREF,
  HERO_BTN_ORDER,
  HERO_BTN_ORDER_HREF,
} from '../constants'

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-brand-dark flex items-center overflow-hidden">
      {/* Background overlay grid */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-brand-brown/80 to-brand-dark/60 z-10" />

      {/* Background placeholder — replace with real hero image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80')" }}
      />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 w-full pt-24 pb-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left — text */}
        <div>
          {/* Tagline */}
          <h1 className="font-display text-white leading-[0.9] tracking-wide">
            <span className="block text-6xl sm:text-7xl xl:text-8xl uppercase">
              {HERO_TITLE_LINE1}
            </span>
            <span className="block text-6xl sm:text-7xl xl:text-8xl uppercase">
              {HERO_TITLE_LINE2}
            </span>
          </h1>

          <p className="mt-6 text-white/70 text-base sm:text-lg max-w-md leading-relaxed">
            {HERO_DESCRIPTION}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to={HERO_BTN_PRODUCTS_HREF}
              className="px-6 py-3 bg-brand-red text-white text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-red-600 transition-colors"
            >
              {HERO_BTN_PRODUCTS}
            </Link>
            <Link
              to={HERO_BTN_ORDER_HREF}
              className="px-6 py-3 border border-white/40 text-white text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-white/10 transition-colors"
            >
              {HERO_BTN_ORDER}
            </Link>
          </div>
        </div>

        {/* Right — image mosaic */}
        <div className="hidden lg:grid grid-cols-2 gap-3 h-[480px]">
          <div className="row-span-2 rounded-sm overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80"
              alt="Plat Lyly's"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-sm overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80"
              alt="Cuisine maison"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-sm overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80"
              alt="Produits frais"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Bottom dots indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-brand-red' : 'bg-white/30'}`}
          />
        ))}
      </div>
    </section>
  )
}
