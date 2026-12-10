import { useEffect, useState } from 'react'
import {
  FiArrowLeft,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiTrash2,
  FiX,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/useCart.jsx'

const formatPrice = (price) => `Rs. ${Number(price).toLocaleString('en-PK')}`

function ProductImage({ item }) {
  return item.image ? (
    <img
      src={item.image}
      alt={item.name}
      className="h-20 w-16 shrink-0 rounded-lg bg-[#f4efe5] object-cover sm:h-24 sm:w-20"
    />
  ) : (
    <div
      role="img"
      aria-label="No product image available"
      className="flex h-20 w-16 shrink-0 items-center justify-center rounded-lg bg-[#f4efe5] text-[#a47b3d] sm:h-24 sm:w-20"
    >
      <FiShoppingBag size={24} aria-hidden="true" />
    </div>
  )
}

function QuantityControl({ item, updateQuantity }) {
  return (
    <div className="inline-flex items-center rounded-full border border-[#ded7cb]">
      <button
        type="button"
        aria-label={`Decrease ${item.name} quantity`}
        disabled={item.quantity <= 1}
        onClick={() => updateQuantity(item.key, item.quantity - 1)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-l-full text-[#17342d] transition hover:bg-[#f4efe5] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
      >
        <FiMinus size={14} aria-hidden="true" />
      </button>
      <span
        aria-label={`${item.name} quantity`}
        className="min-w-9 text-center text-sm font-medium text-[#17342d]"
      >
        {item.quantity}
      </span>
      <button
        type="button"
        aria-label={`Increase ${item.name} quantity`}
        onClick={() => updateQuantity(item.key, item.quantity + 1)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-r-full text-[#17342d] transition hover:bg-[#f4efe5]"
      >
        <FiPlus size={14} aria-hidden="true" />
      </button>
    </div>
  )
}

export default function CartPage() {
  const {
    items,
    itemCount,
    subtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
    setNotice,
  } = useCart()
  const [isClearConfirmOpen, setIsClearConfirmOpen] = useState(false)

  useEffect(() => {
    if (!isClearConfirmOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsClearConfirmOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isClearConfirmOpen])

  const confirmClearCart = () => {
    clearCart()
    setIsClearConfirmOpen(false)
  }

  return (
    <main className="min-h-[55vh] bg-[#fffdf9]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <header className="mb-8 rounded-2xl bg-[#f4efe5] px-6 py-7 sm:px-10 sm:py-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3d]">
            HS Collection
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#17342d] sm:text-4xl">
            Your Shopping Cart
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {itemCount} {itemCount === 1 ? 'item' : 'items'} in your bag
          </p>
        </header>

        {items.length === 0 ? (
          <section className="rounded-2xl border border-[#e9e3d8] bg-white px-6 py-14 text-center shadow-sm sm:py-20">
            <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#f4efe5] text-[#17342d]">
              <FiShoppingBag size={42} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <h2 className="mt-6 font-serif text-2xl font-semibold text-[#17342d] sm:text-3xl">
              Your cart is empty
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">
              Find something you love in the collection and it will be waiting
              here for you.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#17342d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#23483e] focus:outline-none focus:ring-2 focus:ring-[#17342d] focus:ring-offset-2"
            >
              <FiArrowLeft aria-hidden="true" />
              Continue Shopping
            </Link>
          </section>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-8">
            <section
              aria-label="Cart products"
              className="min-w-0 overflow-hidden rounded-2xl border border-[#e9e3d8] bg-white shadow-sm"
            >
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[700px] border-collapse text-left">
                  <thead className="bg-[#f8f5ef] text-xs uppercase tracking-[0.12em] text-[#17342d]">
                    <tr>
                      <th scope="col" className="px-5 py-4 font-semibold">
                        Product Name
                      </th>
                      <th scope="col" className="px-4 py-4 font-semibold">
                        Price
                      </th>
                      <th scope="col" className="px-4 py-4 font-semibold">
                        Quantity
                      </th>
                      <th scope="col" className="px-5 py-4 text-right font-semibold">
                        Subtotal
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <tr
                        key={item.key}
                        className="border-t border-[#eee8de] text-sm"
                      >
                        <td className="px-5 py-5">
                          <div className="flex min-w-[220px] items-center gap-4">
                            <ProductImage item={item} />
                            <div className="min-w-0">
                              <p className="font-medium leading-5 text-[#17342d]">
                                {item.name}
                              </p>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.key)}
                                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-red-700"
                              >
                                <FiTrash2 size={14} aria-hidden="true" />
                                Remove
                              </button>
                            </div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-4 py-5 font-medium text-slate-700">
                          {formatPrice(item.price)}
                        </td>
                        <td className="px-4 py-5">
                          <QuantityControl
                            item={item}
                            updateQuantity={updateQuantity}
                          />
                        </td>
                        <td className="whitespace-nowrap px-5 py-5 text-right font-semibold text-[#17342d]">
                          {formatPrice(item.price * item.quantity)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="divide-y divide-[#eee8de] md:hidden">
                {items.map((item) => (
                  <article key={item.key} className="p-4 sm:p-5">
                    <div className="flex items-start gap-4">
                      <ProductImage item={item} />
                      <div className="min-w-0 flex-1">
                        <p className="pr-1 font-medium leading-5 text-[#17342d]">
                          {item.name}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#a47b3d]">
                          {formatPrice(item.price)}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-red-700"
                        >
                          <FiTrash2 size={14} aria-hidden="true" />
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <QuantityControl
                        item={item}
                        updateQuantity={updateQuantity}
                      />
                      <p className="text-sm font-semibold text-[#17342d]">
                        Subtotal: {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="flex flex-col gap-3 border-t border-[#e9e3d8] bg-[#fffdf9] p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-5">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#17342d] px-5 py-2.5 text-sm font-semibold text-[#17342d] transition hover:bg-[#f4efe5] focus:outline-none focus:ring-2 focus:ring-[#c6a36a]"
                >
                  <FiArrowLeft aria-hidden="true" />
                  Continue Shopping
                </Link>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setNotice('Your cart is up to date.')}
                    className="rounded-full bg-[#17342d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#23483e] focus:outline-none focus:ring-2 focus:ring-[#17342d] focus:ring-offset-2"
                  >
                    Update Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsClearConfirmOpen(true)}
                    className="rounded-full border border-[#c6a36a] px-5 py-2.5 text-sm font-semibold text-[#17342d] transition hover:bg-[#f4efe5] focus:outline-none focus:ring-2 focus:ring-[#c6a36a]"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            </section>

            <aside className="rounded-2xl border border-[#e9e3d8] bg-white p-5 shadow-sm sm:p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#17342d]">
                Order Summary
              </h2>
              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-center justify-between gap-4 text-slate-600">
                  <span>Subtotal ({itemCount} items)</span>
                  <span className="font-semibold text-[#17342d]">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 border-t border-[#eee8de] pt-4 text-slate-600">
                  <span>Shipping</span>
                  <span className="text-right font-medium text-[#17342d]">
                    Not configured
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-[#eee8de] pt-4 text-base font-semibold text-[#17342d]">
                  <span>Order total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
              </div>
              <p className="mt-4 text-xs leading-5 text-slate-500">
                Shipping charges are not configured. The total shown is your
                product subtotal only.
              </p>
              <Link
                to="/checkout"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#c6a36a] px-5 py-3 text-sm font-semibold text-[#17342d] transition hover:bg-[#d6b77f] focus:outline-none focus:ring-2 focus:ring-[#c6a36a] focus:ring-offset-2"
              >
                Go to Checkout
              </Link>
            </aside>
          </div>
        )}
      </div>

      {isClearConfirmOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#10251f]/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsClearConfirmOpen(false)
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="clear-cart-title"
            className="w-full max-w-md rounded-2xl border border-[#e9e3d8] bg-[#fffdf9] p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a47b3d]">
                  HS Collection
                </p>
                <h2
                  id="clear-cart-title"
                  className="mt-2 font-serif text-2xl font-semibold text-[#17342d]"
                >
                  Clear your cart?
                </h2>
              </div>
              <button
                type="button"
                aria-label="Cancel clearing cart"
                onClick={() => setIsClearConfirmOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition hover:bg-[#f4efe5] hover:text-[#17342d]"
              >
                <FiX size={19} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              This will remove all {itemCount} {itemCount === 1 ? 'item' : 'items'}{' '}
              from your cart.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setIsClearConfirmOpen(false)}
                className="rounded-full border border-[#ded7cb] px-5 py-2.5 text-sm font-semibold text-[#17342d] transition hover:bg-[#f4efe5] focus:outline-none focus:ring-2 focus:ring-[#c6a36a]"
              >
                Keep Cart
              </button>
              <button
                type="button"
                onClick={confirmClearCart}
                className="rounded-full bg-[#17342d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#23483e] focus:outline-none focus:ring-2 focus:ring-[#17342d] focus:ring-offset-2"
              >
                Clear All Items
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}
