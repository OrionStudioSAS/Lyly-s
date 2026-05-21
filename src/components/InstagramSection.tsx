import { Instagram } from 'lucide-react'
import {
  INSTAGRAM_TITLE,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  INSTAGRAM_CTA_LABEL,
  INSTAGRAM_POSTS,
} from '../constants'

const PLACEHOLDERS = [
  'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80',
  'https://images.unsplash.com/photo-1484723091739-30990ca8b8e2?w=400&q=80',
  'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80',
  'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&q=80',
]

export default function InstagramSection() {
  return (
    <section className="bg-brand-cream py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <Instagram size={28} className="text-brand-dark" />
            <div>
              <p className="text-brand-dark/50 text-xs font-semibold uppercase tracking-widest">
                {INSTAGRAM_HANDLE}
              </p>
              <h2 className="font-display text-brand-dark text-4xl sm:text-5xl uppercase tracking-wide leading-tight">
                {INSTAGRAM_TITLE}
              </h2>
            </div>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 border-2 border-brand-dark text-brand-dark text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-brand-dark hover:text-white transition-colors"
          >
            <Instagram size={16} />
            {INSTAGRAM_CTA_LABEL}
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {INSTAGRAM_POSTS.map((post, i) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square overflow-hidden rounded-sm group"
            >
              <img
                src={post.image.trim() || PLACEHOLDERS[i % PLACEHOLDERS.length]}
                alt={`Instagram post ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <Instagram
                  size={24}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
            </a>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-6 sm:hidden text-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-brand-dark text-brand-dark text-sm font-bold uppercase tracking-widest rounded-sm"
          >
            <Instagram size={16} />
            {INSTAGRAM_CTA_LABEL}
          </a>
        </div>
      </div>
    </section>
  )
}
