import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const footerLinks = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Shop collection', to: '/product-api' },
      { label: 'About us', to: '/about' },
    ],
  },
  {
    title: 'Here to help',
    links: [
      { label: 'Contact', to: '/contact' },
      { label: 'FAQs', to: '/faq' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#17342d] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-32 h-80 w-80 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-[#c6a36a]/20"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-16">
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#c6a36a] font-serif text-lg font-semibold text-[#f4d8a8]">
                HS
              </span>
              <span className="font-serif text-2xl font-semibold tracking-wide">
                HS Collection
              </span>
            </Link>
            <p className="mt-5 text-sm font-medium tracking-[0.16em] text-[#f4d8a8]">
              Discover. Feel. Belong.
            </p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/70">
              Thoughtfully chosen styles for the moments that make you feel
              most like yourself.
            </p>
            <Link
              to="/product-api"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#f4d8a8]"
            >
              Explore the collection <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          {footerLinks.map(({ title, links }) => (
            <div key={title}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f4d8a8]">
                {title}
              </h2>
              <ul className="mt-5 space-y-3">
                {links.map(({ label, to }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="text-sm text-white/75 transition hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} HS Collection. All rights reserved.
          </span>
          <span>Discover. Feel. Belong.</span>
        </div>
      </div>
    </footer>
  )
}
