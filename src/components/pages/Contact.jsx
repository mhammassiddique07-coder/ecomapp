import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const supportTopics = [
  {
    label: 'Choosing a piece',
    description: 'Questions about a product, its details, or availability.',
  },
  {
    label: 'Orders and delivery',
    description: 'Help with an order or a delivery question.',
  },
  {
    label: 'Returns and exchanges',
    description: 'Get guidance if something is not quite right.',
  },
]

const inputClassName =
  'w-full rounded-lg border border-[#ded7cb] bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#a47b3d] focus:ring-2 focus:ring-[#c6a36a]/20'

export default function Contact() {
  return (
    <main className="bg-[#fffdf9]">
      <section className="relative overflow-hidden bg-[#17342d] px-4 py-14 text-center text-white sm:px-6 sm:py-18 lg:px-8 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-16 h-52 w-52 rounded-full border border-[#c6a36a]/25 sm:h-72 sm:w-72"
        />
        <div className="relative mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f4d8a8] sm:text-sm">
            HS Collection · We are here to help
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Let’s talk style
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Whether you have a question about a product, an order, or finding
            the right piece, we’re here to help you feel at home with your
            collection.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-[#e9e3d8] bg-white shadow-lg shadow-[#17342d]/5 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="bg-[#17342d] px-6 py-8 text-white sm:px-9 sm:py-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f4d8a8]">
              Get in touch
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold">
              How can we help?
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Send us a note about any part of your HS Collection experience.
            </p>

            <dl className="mt-9 space-y-6">
              {supportTopics.map(({ label, description }, index) => (
                <div key={label} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#c6a36a]/60 font-serif text-sm text-[#f4d8a8]">
                    0{index + 1}
                  </span>
                  <div>
                    <dt className="font-semibold text-white">{label}</dt>
                    <dd className="mt-1 text-sm leading-6 text-white/65">
                      {description}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-10 border-t border-white/15 pt-5">
              <p className="text-sm text-white/70">
                Looking for a quick answer?
              </p>
              <Link
                to="/faq"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#f4d8a8] transition hover:text-white"
              >
                Visit our FAQs <FiArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </aside>

          <section className="px-6 py-8 sm:px-9 sm:py-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3d]">
              Discover. Feel. Belong.
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#17342d] sm:text-3xl">
              Send us a message
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Share a few details so we know how best to help.
            </p>

            <form
              className="mt-7 space-y-5"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label
                  className="block text-sm font-medium text-slate-700"
                  htmlFor="contact-name"
                >
                  Your name
                  <input
                    className={`${inputClassName} mt-2`}
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    type="text"
                    required
                  />
                </label>
                <label
                  className="block text-sm font-medium text-slate-700"
                  htmlFor="contact-email"
                >
                  Email address
                  <input
                    className={`${inputClassName} mt-2`}
                    id="contact-email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    type="email"
                    required
                  />
                </label>
              </div>

              <label
                className="block text-sm font-medium text-slate-700"
                htmlFor="contact-subject"
              >
                What can we help with?
                <select
                  className={`${inputClassName} mt-2`}
                  id="contact-subject"
                  name="subject"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Choose a topic
                  </option>
                  <option value="product">Product question</option>
                  <option value="order">Order or delivery</option>
                  <option value="returns">Returns or exchange</option>
                  <option value="other">Something else</option>
                </select>
              </label>

              <label
                className="block text-sm font-medium text-slate-700"
                htmlFor="contact-message"
              >
                Your message
                <textarea
                  className={`${inputClassName} mt-2 resize-y`}
                  id="contact-message"
                  name="message"
                  placeholder="Tell us how we can help..."
                  rows={5}
                  required
                />
              </label>

              <button
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#17342d] px-6 py-3 font-semibold text-white transition hover:bg-[#23483e] focus:outline-none focus:ring-2 focus:ring-[#17342d] focus:ring-offset-2 sm:w-auto"
                type="submit"
              >
                Send message <FiArrowUpRight aria-hidden="true" />
              </button>
            </form>
          </section>
        </div>
      </section>
    </main>
  )
}
