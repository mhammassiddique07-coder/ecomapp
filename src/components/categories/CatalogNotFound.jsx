import { Link } from "react-router-dom";

export default function CatalogNotFound({ title = "Collection not found" }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A568]">
        HS Collection
      </p>
      <h1 className="mt-3 font-serif text-3xl font-semibold text-[#17382F] sm:text-4xl">
        {title}
      </h1>
      <p className="mt-4 leading-7 text-slate-600">
        We couldn&apos;t find that collection in our current catalog.
      </p>
      <Link
        to="/shop"
        className="mt-7 inline-flex rounded-full bg-[#17382F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#09251D] focus:outline-none focus:ring-2 focus:ring-[#17382F] focus:ring-offset-2"
      >
        Browse all collections
      </Link>
    </main>
  );
}
