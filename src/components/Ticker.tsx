import { TICKER_ITEMS } from '../constants'

export default function Ticker() {
  // Double the array so the seamless-loop animation works
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div className="bg-brand-red overflow-hidden py-3 select-none">
      <div className="flex animate-ticker whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 text-white font-bold uppercase tracking-widest text-sm px-6"
          >
            {item}
            <span className="w-2 h-2 rounded-full bg-white/50 flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  )
}
