import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const collectionHighlights = [
  {
    number: '01',
    title: 'Clothing',
    description:
      'Explore casual and considered styles for men and women, from shirts to everyday essentials.',
  },
  {
    number: '02',
    title: 'Footwear',
    description:
      'Find finishing touches for your look, with shoes, sneakers, flats, and more.',
  },
  {
    number: '03',
    title: 'Fragrance',
    description:
      'Discover perfumes, body sprays, and mists to make a style feel personal.',
  },
  {
    number: '04',
    title: 'Personal care',
    description:
      'Browse simple everyday essentials, including face wash and body wash.',
  },
]

export default function About() {
  return (
    <main className="bg-[#fffdf9]">
      <section className="relative overflow-hidden bg-[#17342d] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border border-white/10 sm:h-[30rem] sm:w-[30rem]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-16 h-56 w-56 rounded-full border border-[#c6a36a]/25 sm:h-80 sm:w-80"
        />
        <div className="relative mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f4d8a8] sm:text-sm">
              A little about us
            </p>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Meet HS Collection
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
              A place to discover clothing, footwear, fragrance, and personal
              care for the way you want to feel every day.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c6a36a] px-6 py-3 text-sm font-semibold text-[#17342d] transition hover:bg-[#d6b77f] focus:outline-none focus:ring-2 focus:ring-[#f4d8a8] focus:ring-offset-2 focus:ring-offset-[#17342d]"
              >
                Explore the collection <FiArrowUpRight aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-white/70"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div className="border-l border-[#c6a36a]/50 pl-6 md:ml-auto md:max-w-xs">
            <p className="font-serif text-2xl leading-snug text-[#f4d8a8] sm:text-3xl">
              Discover.
              <br />
              Feel.
              <br />
              Belong.
            </p>
            <p className="mt-4 text-sm leading-6 text-white/65">
              Our tagline is a reminder that personal style starts with what
              feels right to you.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3d]">
              Our point of view
            </p>
            <h2 className="mt-3 max-w-md font-serif text-3xl font-semibold leading-tight text-[#17342d] sm:text-4xl">
              Style is personal. Finding it should feel simple.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              HS Collection brings together pieces and everyday essentials
              across fashion and personal care. Whether you are looking for a
              fresh shirt, a pair of shoes, or a fragrance, you can explore the
              collection at your own pace.
            </p>
            <p>
              We believe the best finds are the ones that fit your life and
              feel like you. That is the idea behind everything we bring
              together: discover something new, feel good in your choice, and
              make it your own.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#eee8de] bg-[#f7f4ed] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3d]">
              What you will find
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#17342d] sm:text-4xl">
              A collection for more than one kind of day
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {collectionHighlights.map(({ number, title, description }) => (
              <article
                key={number}
                className="rounded-2xl border border-[#e9e3d8] bg-[#fffdf9] p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#17342d]/5"
              >
                <span className="font-serif text-sm font-semibold tracking-widest text-[#a47b3d]">
                  {number}
                </span>
                <h3 className="mt-5 font-serif text-xl font-semibold text-[#17342d]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-2xl bg-[#17342d] px-6 py-8 text-white sm:px-10 sm:py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f4d8a8]">
              Your next favorite find
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
              Discover. Feel. Belong.
            </h2>
          </div>
          <Link
            to="/"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#c6a36a] px-6 py-3 text-sm font-semibold text-[#17342d] transition hover:bg-[#d6b77f] focus:outline-none focus:ring-2 focus:ring-[#f4d8a8] focus:ring-offset-2 focus:ring-offset-[#17342d]"
          >
            Browse the collection <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
