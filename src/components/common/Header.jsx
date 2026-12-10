import { useEffect, useState } from 'react'
import { FiMenu, FiShoppingBag, FiX } from 'react-icons/fi'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../../context/useCart.jsx'

const navLinkClass = ({ isActive }) =>
  `rounded-full px-3 py-2 text-sm font-medium transition ${
    isActive
      ? 'bg-[#f4efe5] text-[#17342d]'
      : 'text-slate-600 hover:bg-[#f8f5ef] hover:text-[#17342d]'
  }`

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isInquiryOpen, setIsInquiryOpen] = useState(false)
  const { itemCount, setIsCartOpen } = useCart()

  useEffect(() => {
    if (!isInquiryOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsInquiryOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isInquiryOpen])

  const openInquiry = () => {
    setIsMenuOpen(false)
    setIsInquiryOpen(true)
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#e9e3d8] bg-[#fffdf9]/95 shadow-sm backdrop-blur">
        <div className="bg-[#17342d] px-4 py-2 text-center text-xs font-medium tracking-[0.16em] text-[#f4d8a8] sm:text-sm">
          Discover. Feel. Belong.
        </div>

        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
        >
          <Link
            to="/"
            className="flex min-w-0 items-center gap-3"
            onClick={() => {
              setIsMenuOpen(false)
            }}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#c6a36a] bg-[#17342d] font-serif text-lg font-semibold text-[#f4d8a8] shadow-sm">
              HS
            </span>
            <span className="min-w-0">
              <span className="block truncate font-serif text-lg font-semibold leading-tight tracking-wide text-[#17342d] sm:text-xl">
                HS Collection
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.2em] text-slate-500 sm:block">
                Discover. Feel. Belong.
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            <NavLink
              to="/"
              end
              className={navLinkClass}
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={navLinkClass}
            >
              About
            </NavLink>
            <NavLink
              to="/shop"
              className={navLinkClass}
            >
              Shop
            </NavLink>
            <NavLink
              to="/product-api"
              className={navLinkClass}
            >
              API Products
            </NavLink>
            <NavLink
              to="/contact"
              className={navLinkClass}
            >
              Contact
            </NavLink>
            <NavLink
              to="/faq"
              className={navLinkClass}
            >
              FAQ
            </NavLink>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={openInquiry}
              className="hidden rounded-full bg-[#c6a36a] px-5 py-2.5 text-sm font-semibold text-[#17342d] shadow-sm transition hover:bg-[#d6b77f] focus:outline-none focus:ring-2 focus:ring-[#c6a36a] focus:ring-offset-2 lg:inline-flex"
            >
              Enquire now
            </button>

            <button
              type="button"
              aria-label={`Open shopping cart, ${itemCount} ${
                itemCount === 1 ? 'item' : 'items'
              }`}
              onClick={() => {
                setIsMenuOpen(false)
                setIsCartOpen(true)
              }}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e9e3d8] text-[#17342d] transition hover:bg-[#f4efe5] focus:outline-none focus:ring-2 focus:ring-[#c6a36a]"
            >
              <FiShoppingBag size={19} aria-hidden="true" />
              <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[#c6a36a] px-1 text-[10px] font-bold leading-none text-[#17342d]">
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            </button>

            <button
              type="button"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e9e3d8] text-[#17342d] transition hover:bg-[#f4efe5] focus:outline-none focus:ring-2 focus:ring-[#c6a36a] lg:hidden"
            >
              {isMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </nav>

        <div
          id="mobile-navigation"
          className={`${isMenuOpen ? 'block' : 'hidden'} border-t border-[#eee8de] bg-[#fffdf9] px-4 pb-5 pt-2 lg:hidden`}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            <NavLink
              to="/"
              end
              className={navLinkClass}
              onClick={() => {
                setIsMenuOpen(false)
              }}
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={navLinkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </NavLink>
            <NavLink
              to="/shop"
              className={navLinkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              Shop
            </NavLink>
            <NavLink
              to="/product-api"
              className={navLinkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              API Products
            </NavLink>
            <NavLink
              to="/contact"
              className={navLinkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </NavLink>
            <NavLink
              to="/faq"
              className={navLinkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              FAQ
            </NavLink>
            <button
              type="button"
              onClick={openInquiry}
              className="mt-2 rounded-full bg-[#c6a36a] px-5 py-3 text-sm font-semibold text-[#17342d] transition hover:bg-[#d6b77f]"
            >
              Enquire now
            </button>
          </div>
        </div>
      </header>

      {isInquiryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#10251f]/65 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsInquiryOpen(false)
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            className="max-h-[calc(100vh-2rem)] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#eee8de] bg-[#fffdf9] p-5 shadow-2xl sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3d]">
                  We would love to hear from you
                </p>
                <h2
                  id="enquiry-title"
                  className="mt-2 font-serif text-3xl font-semibold text-[#17342d]"
                >
                  Make an enquiry
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close enquiry form"
                onClick={() => setIsInquiryOpen(false)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-[#f4efe5] hover:text-[#17342d]"
              >
                <FiX size={21} />
              </button>
            </div>

            <form
              className="space-y-4"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-sm font-medium text-slate-700">
                  Full name
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    required
                    className="w-full rounded-lg border border-[#ded7cb] bg-white px-3.5 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#a47b3d] focus:ring-2 focus:ring-[#c6a36a]/20"
                  />
                </label>
                <label className="space-y-1.5 text-sm font-medium text-slate-700">
                  Email address
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-lg border border-[#ded7cb] bg-white px-3.5 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#a47b3d] focus:ring-2 focus:ring-[#c6a36a]/20"
                  />
                </label>
              </div>
              <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                Subject
                <select
                  name="subject"
                  defaultValue=""
                  required
                  className="w-full rounded-lg border border-[#ded7cb] bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-[#a47b3d] focus:ring-2 focus:ring-[#c6a36a]/20"
                >
                  <option value="" disabled>
                    Choose a subject
                  </option>
                  <option value="product">Product inquiry</option>
                  <option value="order">Order assistance</option>
                  <option value="return">Returns and exchanges</option>
                  <option value="other">Something else</option>
                </select>
              </label>
              <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                Message
                <textarea
                  name="message"
                  rows={4}
                  placeholder="How can we help?"
                  required
                  className="w-full resize-y rounded-lg border border-[#ded7cb] bg-white px-3.5 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#a47b3d] focus:ring-2 focus:ring-[#c6a36a]/20"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-[#17342d] px-5 py-3 font-semibold text-white transition hover:bg-[#23483e] focus:outline-none focus:ring-2 focus:ring-[#17342d] focus:ring-offset-2"
              >
                Send enquiry
              </button>
            </form>
          </section>
        </div>
      )}
    </>
  )
}
