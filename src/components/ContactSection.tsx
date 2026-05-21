import { Mail, Phone, MapPin } from 'lucide-react'
import {
  CONTACT_TITLE,
  CONTACT_DESCRIPTION,
  CONTACT_BTN_LABEL,
  EMAIL,
  PHONE,
  PHONE_TEL,
  ADDRESSES,
  ADDRESSES_TITLE,
  ADDRESSES_CTA_LABEL,
} from '../constants'

export default function ContactSection() {
  return (
    <>
      {/* Contact form block */}
      <section id="contact" className="bg-brand-cream py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div>
            <h2 className="font-display text-brand-dark text-5xl sm:text-6xl uppercase tracking-wide leading-tight mb-6">
              {CONTACT_TITLE}
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-8">
              {CONTACT_DESCRIPTION}
            </p>

            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 text-brand-dark hover:text-brand-red transition-colors"
              >
                <Mail size={20} className="flex-shrink-0" />
                <span className="text-sm font-medium">{EMAIL}</span>
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="flex items-center gap-3 text-brand-dark hover:text-brand-red transition-colors"
              >
                <Phone size={20} className="flex-shrink-0" />
                <span className="text-sm font-medium">{PHONE}</span>
              </a>
            </div>
          </div>

          {/* Form */}
          <form
            className="bg-white rounded-sm p-8 shadow-sm"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1.5">
                  Prénom
                </label>
                <input
                  type="text"
                  required
                  className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-brand-red"
                  placeholder="Votre prénom"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1.5">
                  Nom
                </label>
                <input
                  type="text"
                  required
                  className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-brand-red"
                  placeholder="Votre nom"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-brand-red"
                placeholder="votre@email.com"
              />
            </div>
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-brand-red resize-none"
                placeholder="Votre message…"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-brand-red text-white text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-red-600 transition-colors"
            >
              {CONTACT_BTN_LABEL}
            </button>
          </form>
        </div>
      </section>

      {/* Addresses block */}
      <section id="adresses" className="bg-brand-dark py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-white text-5xl sm:text-6xl uppercase tracking-wide mb-10">
            {ADDRESSES_TITLE}
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            {ADDRESSES.map((addr) => (
              <div
                key={addr.id}
                className="bg-brand-brown rounded-sm p-8 flex flex-col gap-4"
              >
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="text-brand-red flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-bold text-sm">{addr.name}</p>
                    <p className="text-white/60 text-sm mt-1">{addr.street}</p>
                    <p className="text-white/60 text-sm">{addr.city}</p>
                  </div>
                </div>
                <a
                  href={addr.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start text-xs font-bold uppercase tracking-widest text-brand-red hover:underline"
                >
                  {ADDRESSES_CTA_LABEL} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
