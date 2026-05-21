import { INFO_BANNER_ITEMS } from '../constants'

export default function InfoBanner() {
  return (
    <section className="bg-brand-brown py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
        {INFO_BANNER_ITEMS.map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center py-8 sm:py-4 sm:px-10"
          >
            <p className="font-display text-white text-2xl xl:text-3xl uppercase tracking-widest">
              {item.label}
            </p>
            {item.sublabel && (
              <p className="mt-2 text-white/50 text-xs uppercase tracking-wider">
                {item.sublabel}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
