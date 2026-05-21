import { Link } from 'react-router-dom'
import { BOXES_TITLE, BOXES_CTA_LABEL, BOXES_CTA_HREF, BOXES } from '../constants'

const BOX_PLACEHOLDERS = [
  'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800&q=80',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
  'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80',
]

export default function BoxesSection() {
  return (
    <section id="nos-bons" className="bg-brand-dark py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-display text-white text-5xl sm:text-6xl uppercase tracking-wide">
            {BOXES_TITLE}
          </h2>
          <Link
            to={BOXES_CTA_HREF}
            className="hidden sm:inline-flex px-5 py-2.5 bg-brand-red text-white text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-red-600 transition-colors"
          >
            {BOXES_CTA_LABEL}
          </Link>
        </div>

        {/* Boxes grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BOXES.map((box, i) => (
            <Link
              key={box.id}
              to={box.href}
              className="relative overflow-hidden rounded-sm group aspect-[4/3]"
            >
              <img
                src={box.image.trim() || BOX_PLACEHOLDERS[i % BOX_PLACEHOLDERS.length]}
                alt={box.label}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <span className="font-display text-white text-3xl uppercase tracking-wide">
                  {box.label}
                </span>
                <span className="block text-white/60 text-xs font-semibold uppercase tracking-widest mt-1">
                  Voir la box →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 sm:hidden text-center">
          <Link
            to={BOXES_CTA_HREF}
            className="px-6 py-3 bg-brand-red text-white text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-red-600 transition-colors"
          >
            {BOXES_CTA_LABEL}
          </Link>
        </div>
      </div>
    </section>
  )
}
