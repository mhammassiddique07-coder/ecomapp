import { useEffect } from 'react'
import {
  FiArrowLeft,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiShoppingCart,
  FiTrash2,
  FiX,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/useCart.jsx'

const formatPrice = (price) => `Rs. ${Number(price).toLocaleString('en-PK')}`

export default function CartDrawer() {
  const {
    items,
    subtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
  } = useCart()

  useEffect(() => {
    if (!isCartOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsCartOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isCartOpen, setIsCartOpen])

  const closeDrawer = () => setIsCartOpen(false)

  return (
    <div
      aria-hidden={!isCartOpen}
      inert={!isCartOpen}
      className={`fixed inset-0 z-50 ${
        isCartOpen ? '' : 'pointer-events-none'
      }`}
    >
      <button
        type="button"
        aria-label="Close shopping cart"
        tabIndex={isCartOpen ? 0 : -1}
        onClick={closeDrawer}
        className={`absolute inset-0 h-full w-full bg-[#09251D]/55 backdrop-blur-[2px] transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-[#e9e3d8] bg-[#FFF8EF] shadow-2xl transition-transform duration-300 ease-out sm:max-w-lg ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-[#e9e3d8] px-5 py-5 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF8EF] text-[#17382F]">
              <FiShoppingBag size={21} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A568]">
                HS Collection
              </p>
              <h2
                id="cart-drawer-title"
                className="font-serif text-xl font-semibold text-[#17382F]"
              >
                Your Shopping Cart
              </h2>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close shopping cart"
            onClick={closeDrawer}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-[#FFF8EF] hover:text-[#17382F] focus:outline-none focus:ring-2 focus:ring-[#C9A568]"
          >
            <FiX size={21} aria-hidden="true" />
          </button>
        </header>

        {items.length === 0 ? (
          <>
            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <span className="flex h-24 w-24 items-center justify-center rounded-full bg-[#FFF8EF] text-[#17382F]">
                <FiShoppingCart size={42} strokeWidth={1.4} aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-[#17382F]">
                Your cart is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                Discover something you love and it will be waiting here.
              </p>
              <button
                type="button"
                onClick={closeDrawer}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#17382F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#09251D] focus:outline-none focus:ring-2 focus:ring-[#17382F] focus:ring-offset-2"
              >
                <FiArrowLeft aria-hidden="true" />
                Continue Shopping
              </button>
            </div>
            <footer className="border-t border-[#e9e3d8] bg-white px-5 py-5 sm:px-7">
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/cart"
                  onClick={closeDrawer}
                  className="inline-flex items-center justify-center rounded-full bg-[#FFF8EF] px-4 py-3 text-sm font-semibold text-[#17382F] transition hover:bg-[#ebe3d5] focus:outline-none focus:ring-2 focus:ring-[#C9A568]"
                >
                  View Cart
                </Link>
                <Link
                  to="/checkout"
                  onClick={closeDrawer}
                  className="inline-flex items-center justify-center rounded-full bg-[#C9A568] px-4 py-3 text-sm font-semibold text-[#17382F] transition hover:bg-[#E3C58D] focus:outline-none focus:ring-2 focus:ring-[#C9A568] focus:ring-offset-2"
                >
                  Go to Checkout
                </Link>
              </div>
            </footer>
          </>
        ) : (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-7">
              {items.map((item) => (
                <article
                  key={item.key}
                  className="flex gap-4 border-b border-[#eee8de] pb-5"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-24 w-20 shrink-0 rounded-lg bg-[#FFF8EF] object-contain"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label="No product image available"
                      className="flex h-24 w-20 shrink-0 items-center justify-center rounded-lg bg-[#FFF8EF] text-[#C9A568]"
                    >
                      <FiShoppingBag size={24} aria-hidden="true" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="line-clamp-2 font-medium leading-5 text-[#17382F]">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeFromCart(item.key)}
                        className="shrink-0 rounded p-1 text-slate-400 transition hover:bg-[#FFF8EF] hover:text-red-700"
                      >
                        <FiTrash2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#C9A568]">
                      {formatPrice(item.price)}
                    </p>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-full border border-[#ded7cb]">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          disabled={item.quantity <= 1}
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-l-full text-[#17382F] transition hover:bg-[#FFF8EF] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                        >
                          <FiMinus size={14} aria-hidden="true" />
                        </button>
                        <span
                          aria-label="Quantity"
                          className="min-w-8 text-center text-sm font-medium text-[#17382F]"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-r-full text-[#17382F] transition hover:bg-[#FFF8EF]"
                        >
                          <FiPlus size={14} aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#17382F]">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <footer className="border-t border-[#e9e3d8] bg-white px-5 py-5 sm:px-7">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-medium text-slate-600">Subtotal</span>
                <span className="font-semibold text-[#17382F]">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="mb-4 text-xs text-slate-500">
                Shipping and taxes are calculated at checkout.
              </p>
              <button
                type="button"
                onClick={closeDrawer}
                className="mb-3 w-full rounded-full border border-[#17382F] px-5 py-3 text-sm font-semibold text-[#17382F] transition hover:bg-[#FFF8EF] focus:outline-none focus:ring-2 focus:ring-[#C9A568]"
              >
                Continue Shopping
              </button>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/cart"
                  onClick={closeDrawer}
                  className="inline-flex items-center justify-center rounded-full bg-[#FFF8EF] px-4 py-3 text-sm font-semibold text-[#17382F] transition hover:bg-[#ebe3d5] focus:outline-none focus:ring-2 focus:ring-[#C9A568]"
                >
                  View Cart
                </Link>
                <Link
                  to="/checkout"
                  onClick={closeDrawer}
                  className="inline-flex items-center justify-center rounded-full bg-[#C9A568] px-4 py-3 text-sm font-semibold text-[#17382F] transition hover:bg-[#E3C58D] focus:outline-none focus:ring-2 focus:ring-[#C9A568] focus:ring-offset-2"
                >
                  Go to Checkout
                </Link>
              </div>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
