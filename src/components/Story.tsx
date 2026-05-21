import { Link } from 'react-router-dom'
import {
  STORY_EYEBROW,
  STORY_TAGLINE_1,
  STORY_TAGLINE_ACCENT,
  STORY_TAGLINE_2,
  STORY_TAGLINE_3,
  STORY_DESCRIPTION,
  STORY_CTA_LABEL,
  STORY_CTA_HREF,
} from '../constants'

export default function Story() {
  return (
    <>
      {/* Image + text block */}
      <section id="notre-histoire" className="grid lg:grid-cols-2 min-h-[70vh]">
        {/* Image side */}
        <div className="relative overflow-hidden min-h-[400px] lg:min-h-0">
          <img
            src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=900&q=80"
            alt="Notre cuisine"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-dark/20" />
        </div>

        {/* Text side */}
        <div className="bg-brand-brown flex flex-col justify-center px-10 py-16 lg:px-16">
          <p className="text-brand-red text-xs font-bold uppercase tracking-[4px] mb-4">
            {STORY_EYEBROW}
          </p>

          <h2 className="font-display text-white text-5xl xl:text-6xl uppercase leading-tight mb-8">
            {STORY_TAGLINE_1}{' '}
            <span className="text-brand-red italic normal-case font-sans font-black">
              {STORY_TAGLINE_ACCENT}
            </span>
            <br />
            {STORY_TAGLINE_2}
            <br />
            {STORY_TAGLINE_3}
          </h2>

          <p className="text-white/70 text-base leading-relaxed max-w-lg mb-8">
            {STORY_DESCRIPTION}
          </p>

          <Link
            to={STORY_CTA_HREF}
            className="self-start px-6 py-3 border border-white/30 text-white text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-white/10 transition-colors"
          >
            {STORY_CTA_LABEL}
          </Link>
        </div>
      </section>

      {/* Full-width tagline banner */}
      <div className="bg-brand-dark py-16 px-6 text-center">
        <h2 className="font-display text-white text-5xl sm:text-6xl xl:text-8xl uppercase leading-tight">
          {STORY_TAGLINE_1}{' '}
          <em className="text-brand-red not-italic font-sans font-black text-4xl sm:text-5xl xl:text-7xl lowercase">
            {STORY_TAGLINE_ACCENT}
          </em>
          <br />
          {STORY_TAGLINE_2} {STORY_TAGLINE_3}
        </h2>
      </div>
    </>
  )
}
