import { useRef, useState } from 'react'
import {
  FiArrowLeft,
  FiCheck,
  FiMapPin,
  FiPackage,
  FiShoppingBag,
  FiTag,
  FiTruck,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/useCart.jsx'

const CHECKOUT_DRAFT_KEY = 'hs-collection-checkout-draft'

const emptyForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
}

const formatPrice = (price) => `Rs. ${Number(price).toLocaleString('en-PK')}`

function ProductImage({ item }) {
  return item.image ? (
    <img
      src={item.image}
      alt={item.name}
      className="h-20 w-16 shrink-0 rounded-lg bg-[#FFF8EF] object-contain"
    />
  ) : (
    <div
      role="img"
      aria-label={`No image available for ${item.name}`}
      className="flex h-20 w-16 shrink-0 items-center justify-center rounded-lg bg-[#FFF8EF] text-[#C9A568]"
    >
      <FiShoppingBag size={22} aria-hidden="true" />
    </div>
  )
}

function CheckoutField({
  id,
  label,
  error,
  className = '',
  children,
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-[#17382F]"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

function inputClassName(hasError) {
  return `w-full rounded-lg border bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#C9A568] focus:ring-2 focus:ring-[#C9A568]/20 ${
    hasError ? 'border-red-500' : 'border-[#ded7cb]'
  }`
}

function CheckoutBenefits() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="flex items-start gap-3 rounded-xl bg-[#f8f5ef] p-4">
        <span className="mt-0.5 text-[#C9A568]">
          <FiTag size={19} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-sm font-semibold text-[#17382F]">Best Price</h3>
          <p className="mt-1 text-xs leading-5 text-slate-600">
            Review each item at its listed price before continuing.
          </p>
        </div>
      </div>
      <div className="flex items-start gap-3 rounded-xl bg-[#f8f5ef] p-4">
        <span className="mt-0.5 text-[#C9A568]">
          <FiTruck size={20} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-sm font-semibold text-[#17382F]">
            Fast Shipping
          </h3>
          <p className="mt-1 text-xs leading-5 text-slate-600">
            Add your delivery details so they are ready for order processing.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  const { items, subtotal } = useCart()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submissionError, setSubmissionError] = useState('')
  const [isSaved, setIsSaved] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const submitGuard = useRef(false)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSubmissionError('')
    setIsSaved(false)
    submitGuard.current = false
  }

  const validateForm = () => {
    const nextErrors = {}
    const phoneDigits = form.phone.replace(/\D/g, '')

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Enter your full name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (
      !/^[\d\s()+.-]+$/.test(form.phone.trim()) ||
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      nextErrors.phone = 'Enter a valid phone number with 7 to 15 digits.'
    }
    if (!form.address.trim()) {
      nextErrors.address = 'Enter your complete delivery address.'
    }
    if (!form.city.trim()) {
      nextErrors.city = 'Enter your city.'
    }

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (isSubmitting || submitGuard.current) return

    if (items.length === 0) {
      setSubmissionError('Your cart is empty. Add an item before checkout.')
      return
    }

    const nextErrors = validateForm()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSubmissionError('Please review the highlighted fields.')
      const firstInvalidField = event.currentTarget.elements.namedItem(
        Object.keys(nextErrors)[0]
      )
      firstInvalidField?.focus()
      return
    }

    submitGuard.current = true
    setIsSubmitting(true)
    setSubmissionError('')

    const checkoutDraft = {
      type: 'checkout-draft',
      status: 'draft',
      createdAt: new Date().toISOString(),
      customer: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        postalCode: form.postalCode.trim(),
      },
      items: items.map((item) => ({
        key: item.key,
        id: item.id,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
      })),
      subtotal,
      total: subtotal,
      paymentMethod: 'cash-on-delivery',
    }

    try {
      window.sessionStorage.setItem(
        CHECKOUT_DRAFT_KEY,
        JSON.stringify(checkoutDraft)
      )
      setIsSaved(true)
    } catch (error) {
      console.error('Unable to save the checkout draft:', error)
      submitGuard.current = false
      setSubmissionError(
        'We could not save your checkout details. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="relative min-h-[55vh] bg-[#FFF8EF]">
      <Link
        to="/shop"
        aria-label="Go back to shopping"
        title="Back to shopping"
        className="fixed left-4 top-24 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#ded7cb] bg-white text-[#17382F] shadow-md transition hover:border-[#C9A568] hover:bg-[#FFF8EF] focus:outline-none focus:ring-2 focus:ring-[#C9A568] focus:ring-offset-2 sm:left-6 sm:top-28 lg:left-8"
      >
        <FiArrowLeft size={20} aria-hidden="true" />
      </Link>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <header className="mb-8 rounded-2xl bg-[#FFF8EF] px-6 py-7 sm:px-10 sm:py-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A568]">
            HS Collection · Discover. Feel. Belong.
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#17382F] sm:text-4xl">
            Checkout
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Share your delivery details and review your selection before
            continuing.
          </p>
        </header>

        {items.length === 0 ? (
          <section className="rounded-2xl border border-[#e9e3d8] bg-white px-6 py-14 text-center shadow-sm sm:py-20">
            <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#FFF8EF] text-[#17382F]">
              <FiShoppingBag size={42} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <h2 className="mt-6 font-serif text-2xl font-semibold text-[#17382F] sm:text-3xl">
              Your cart is empty
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">
              Add a product to your cart before entering checkout.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#17382F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#09251D] focus:outline-none focus:ring-2 focus:ring-[#17382F] focus:ring-offset-2"
            >
              <FiArrowLeft aria-hidden="true" />
              Continue Shopping
            </Link>
          </section>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)] lg:gap-8">
            <section className="order-2 rounded-2xl border border-[#e9e3d8] bg-white p-5 shadow-sm sm:p-7 lg:order-1">
              {isSaved && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl border border-[#e4d7ba] bg-[#FFF8EF] px-5 py-9 text-center shadow-[0_12px_35px_rgba(23,52,45,0.08)] sm:px-8 sm:py-12"
                >
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#17382F] text-[#E3C58D] ring-4 ring-[#C9A568]/20">
                    <FiShoppingBag size={27} aria-hidden="true" />
                  </span>
                  <h2 className="mt-6 font-serif text-2xl font-semibold leading-tight text-[#17382F] sm:text-3xl">
                    Your Checkout Details Are Saved!
                  </h2>
                  <p className="mt-4 text-sm leading-6 text-[#17382F] sm:text-base">
                    Thank you for choosing HS Collection.
                  </p>
                  <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
                    We&apos;ve saved your details and selected items to make
                    your shopping experience smooth and convenient.
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[#17382F] sm:text-base">
                    We appreciate your choice and look forward to serving you.
                  </p>
                  <p className="mt-7 text-xs font-semibold tracking-[0.2em] text-[#C9A568] sm:text-sm">
                    Discover. Feel. Belong.
                  </p>
                </div>
              )}
              <div
                className={`mb-6 flex items-start gap-3 ${
                  isSaved ? 'hidden' : ''
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF8EF] text-[#17382F]">
                  <FiMapPin size={19} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#17382F]">
                    Customer &amp; Delivery
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Fields marked required are needed to prepare your checkout.
                  </p>
                </div>
              </div>

              <form
                noValidate
                onSubmit={handleSubmit}
                className={`space-y-4 ${isSaved ? 'hidden' : ''}`}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <CheckoutField
                    id="fullName"
                    label="Full Name"
                    error={errors.fullName}
                  >
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={updateField}
                      aria-required="true"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'fullName-error' : undefined
                      }
                      className={inputClassName(errors.fullName)}
                      placeholder="Your full name"
                    />
                  </CheckoutField>

                  <CheckoutField
                    id="email"
                    label="Email Address"
                    error={errors.email}
                  >
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={updateField}
                      aria-required="true"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={inputClassName(errors.email)}
                      placeholder="you@example.com"
                    />
                  </CheckoutField>
                </div>

                <CheckoutField
                  id="phone"
                  label="Phone Number"
                  error={errors.phone}
                >
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={updateField}
                    aria-required="true"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    className={inputClassName(errors.phone)}
                    placeholder="Your contact number"
                  />
                </CheckoutField>

                <CheckoutField
                  id="address"
                  label="Complete Delivery Address"
                  error={errors.address}
                >
                  <textarea
                    id="address"
                    name="address"
                    autoComplete="street-address"
                    rows={3}
                    value={form.address}
                    onChange={updateField}
                    aria-required="true"
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={
                      errors.address ? 'address-error' : undefined
                    }
                    className={`${inputClassName(errors.address)} resize-y`}
                    placeholder="House, street, area, and any useful directions"
                  />
                </CheckoutField>

                <div className="grid gap-4 sm:grid-cols-2">
                  <CheckoutField
                    id="city"
                    label="City"
                    error={errors.city}
                  >
                    <input
                      id="city"
                      name="city"
                      type="text"
                      autoComplete="address-level2"
                      value={form.city}
                      onChange={updateField}
                      aria-required="true"
                      aria-invalid={Boolean(errors.city)}
                      aria-describedby={errors.city ? 'city-error' : undefined}
                      className={inputClassName(errors.city)}
                      placeholder="Your city"
                    />
                  </CheckoutField>

                  <CheckoutField id="postalCode" label="Postal Code (optional)">
                    <input
                      id="postalCode"
                      name="postalCode"
                      type="text"
                      autoComplete="postal-code"
                      value={form.postalCode}
                      onChange={updateField}
                      className={inputClassName(false)}
                      placeholder="Postal code"
                    />
                  </CheckoutField>
                </div>

                <fieldset className="rounded-xl border border-[#e9e3d8] p-4">
                  <legend className="px-1 text-sm font-semibold text-[#17382F]">
                    Payment Method
                  </legend>
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg bg-[#f8f5ef] p-4">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash-on-delivery"
                      checked
                      readOnly
                      aria-label="Cash on Delivery selected"
                      className="h-4 w-4 accent-[#17382F]"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-[#17382F]">
                        Cash on Delivery (COD)
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-600">
                        Pay with cash when your order is delivered.
                      </span>
                    </span>
                    <FiCheck
                      className="ml-auto text-[#C9A568]"
                      size={18}
                      aria-hidden="true"
                    />
                  </label>
                </fieldset>

                {submissionError && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                  >
                    {submissionError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting || isSaved}
                  className="w-full rounded-full bg-[#C9A568] px-5 py-3.5 text-sm font-semibold text-[#17382F] shadow-sm transition hover:bg-[#E3C58D] focus:outline-none focus:ring-2 focus:ring-[#C9A568] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? 'Saving checkout details…' : 'Place Order'}
                </button>
              </form>
            </section>

            <aside className="order-1 space-y-5 lg:order-2 lg:sticky lg:top-32">
              <section className="rounded-2xl border border-[#e9e3d8] bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF8EF] text-[#17382F]">
                    <FiPackage size={19} aria-hidden="true" />
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-[#17382F]">
                    Order Summary
                  </h2>
                </div>

                <ul className="mt-5 divide-y divide-[#eee8de]">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="flex gap-3 py-4 first:pt-0 last:pb-0"
                    >
                      <ProductImage item={item} />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-medium leading-5 text-[#17382F]">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600">
                          Quantity: {item.quantity}
                        </p>
                        <p className="mt-1 text-xs text-slate-600">
                          {formatPrice(item.price)} each
                        </p>
                      </div>
                      <p className="shrink-0 text-sm font-semibold text-[#17382F]">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 space-y-3 border-t border-[#e9e3d8] pt-5 text-sm">
                  <div className="flex items-center justify-between gap-4 text-slate-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#17382F]">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-[#eee8de] pt-3 text-base font-semibold text-[#17382F]">
                    <span>Order Total</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-5 text-slate-500">
                  Shipping charges are not configured, so no shipping fee has
                  been added.
                </p>
              </section>

              <CheckoutBenefits />
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}
