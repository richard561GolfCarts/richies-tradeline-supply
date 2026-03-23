import { useState } from 'react'
import { Phone, X } from 'lucide-react'

export default function FloatingContact() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Expanded Card */}
      <div
        className={`origin-bottom-right rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 transition-all duration-300 ${
          expanded
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-2 scale-95 opacity-0'
        }`}
      >
        <div className="relative overflow-hidden rounded-2xl">
          {/* Green header */}
          <div className="bg-palm-500 px-5 py-4 text-white">
            <button
              onClick={() => setExpanded(false)}
              className="absolute right-3 top-3 rounded-full p-1 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
              aria-label="Close contact widget"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-lg font-bold">Call Us Today!</p>
            <a
              href="tel:+13055557424"
              className="mt-1 block text-2xl font-extrabold tracking-wide transition-opacity hover:opacity-90"
            >
              305-555-RICH
            </a>
          </div>

          {/* Hours */}
          <div className="px-5 py-4">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Business Hours
            </p>
            <p className="text-sm text-gray-700">
              Monday &ndash; Friday: 9AM &ndash; 6PM EST
            </p>
            <p className="text-sm text-gray-700">
              Saturday: 10AM &ndash; 4PM EST
            </p>
          </div>
        </div>
      </div>

      {/* FAB Button */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className={`group flex h-14 w-14 items-center justify-center rounded-full bg-palm-500 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-palm-600 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-palm-300 ${
          expanded ? 'rotate-0' : 'animate-none'
        }`}
        aria-label="Contact us by phone"
      >
        {expanded ? (
          <X className="h-6 w-6 transition-transform duration-200" />
        ) : (
          <Phone className="h-6 w-6 transition-transform duration-200 group-hover:scale-110" />
        )}
      </button>
    </div>
  )
}
