import { Link } from 'react-router-dom'

export default function Error404() {
  return (
    <main className="relative isolate flex min-h-[65vh] items-center justify-center overflow-hidden bg-amber-50 px-6 py-20 sm:px-8">
      <div
        aria-hidden="true"
        className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-amber-200/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-orange-200/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-white shadow-lg shadow-amber-900/10 ring-1 ring-amber-900/5">
          <svg
            aria-hidden="true"
            className="h-14 w-14 text-amber-500"
            viewBox="0 0 64 64"
            fill="none"
          >
            <path
              d="M18 23h28l3 30H15l3-30Z"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M24 25v-5a8 8 0 0 1 16 0v5"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="27" cy="36" r="2" fill="currentColor" />
            <circle cx="37" cy="36" r="2" fill="currentColor" />
            <path
              d="M27 44c2.8-3 7.2-3 10 0"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-700">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          This page is out of stock.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-gray-600 sm:text-lg">
          We couldn’t find the page you’re looking for. It may have moved, or
          the link might be incorrect.
        </p>

        <Link
          to="/"
          className="mt-9 inline-flex items-center justify-center rounded-lg bg-amber-400 px-6 py-3 text-sm font-semibold text-gray-950 shadow-sm transition hover:bg-amber-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          Back to home
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </Link>
      </div>
    </main>
  )
}
