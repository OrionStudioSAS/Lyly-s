import { Link } from 'react-router-dom'
import { Instagram, Mail, Phone } from 'lucide-react'
import {
  SITE_NAME,
  FOOTER_TAGLINE_1,
  FOOTER_TAGLINE_2,
  FOOTER_TAGLINE_3,
  FOOTER_LINKS,
  FOOTER_LEGAL_LINKS,
  FOOTER_COPYRIGHT,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  EMAIL,
  PHONE,
  PHONE_TEL,
} from '../constants'

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-white/5">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-3 gap-12">
        {/* Tagline */}
        <div>
          <Link to="/" className="font-display text-5xl text-white tracking-wide leading-none block mb-4">
            {SITE_NAME}
          </Link>
          <p className="font-display text-white/60 text-2xl uppercase leading-tight">
            {FOOTER_TAGLINE_1}
            <br />
            {FOOTER_TAGLINE_2}
            <br />
            {FOOTER_TAGLINE_3}
          </p>
        </div>

        {/* Links */}
        <div>
          <p className="text-white/30 text-xs font-bold uppercase tracking-widest mb-4">
            Navigation
          </p>
          <nav className="flex flex-col gap-2">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-white/70 text-sm hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <p className="text-white/30 text-xs font-bold uppercase tracking-widest mb-4">
            Contact
          </p>
          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-2 text-white/70 text-sm hover:text-white transition-colors"
            >
              <Mail size={16} />
              {EMAIL}
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="flex items-center gap-2 text-white/70 text-sm hover:text-white transition-colors"
            >
              <Phone size={16} />
              {PHONE}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/70 text-sm hover:text-white transition-colors"
            >
              <Instagram size={16} />
              {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 px-4 sm:px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">{FOOTER_COPYRIGHT}</p>
          <div className="flex gap-4">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-white/30 text-xs hover:text-white/60 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
