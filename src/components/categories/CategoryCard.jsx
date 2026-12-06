import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function CategoryCard({
  title,
  description,
  image,
  to,
  count,
}) {
  return (
    <Link
      to={to}
      className="group block overflow-hidden rounded-2xl border border-[#e9e3d8] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#17342d]/10 focus:outline-none focus:ring-2 focus:ring-[#c6a36a] focus:ring-offset-2"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#f4efe5]">
        {image ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[#f4efe5] font-serif text-2xl text-[#17342d]">
            HS Collection
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#10251f]/55 via-transparent to-transparent"
        />
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#17342d] sm:text-2xl">
              {title}
            </h2>
            {count != null && (
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-[#a47b3d]">
                {count} {count === 1 ? "product" : "products"}
              </p>
            )}
          </div>
          <span
            aria-hidden="true"
            className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f4efe5] text-[#17342d] transition group-hover:bg-[#c6a36a]"
          >
            <FiArrowUpRight />
          </span>
        </div>

        <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
        <span className="mt-5 inline-block text-sm font-semibold text-[#a47b3d]">
          Explore collection
        </span>
      </div>
    </Link>
  );
}
