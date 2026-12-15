import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function CategoryCard({
  title,
  description,
  image,
  to,
  count,
  variant = "standard",
}) {
  const isTile = variant === "tile";

  return (
    <Link
      to={to}
      className={`group block overflow-hidden border border-[#e9e3d8] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#17382F]/10 focus:outline-none focus:ring-2 focus:ring-[#C9A568] focus:ring-offset-2 ${
        isTile
          ? "rounded-lg shadow-sm"
          : "rounded-3xl shadow-md shadow-[#17382F]/10"
      } ${isTile ? "flex h-full flex-col" : ""}`}
    >
      <div
        className={`relative overflow-hidden bg-[#FFF8EF] ${
          isTile ? "aspect-[4/5]" : "aspect-video"
        }`}
      >
        {image ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-contain object-center"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[#FFF8EF] font-serif text-2xl text-[#17382F]">
            HS Collection
          </div>
        )}
        {!isTile && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#09251D]/55 via-transparent to-transparent"
          />
        )}
      </div>

      <div
        className={
          isTile
            ? "flex h-14 shrink-0 items-center justify-center bg-[#FFF8EF] px-2"
            : "p-5 sm:p-6"
        }
      >
        <div
          className={
            isTile ? "" : "flex items-start justify-between gap-4"
          }
        >
          <div className={isTile ? "w-full" : ""}>
            <h2
              className={`font-serif font-semibold text-[#17382F] ${
                isTile
                  ? "line-clamp-2 text-center text-base sm:text-lg"
                  : "text-xl sm:text-2xl"
              }`}
            >
              {title}
            </h2>
            {!isTile && count != null && (
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-[#C9A568]">
                {count} {count === 1 ? "product" : "products"}
              </p>
            )}
          </div>
          {!isTile && (
            <span
              aria-hidden="true"
              className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF8EF] text-[#17382F] transition group-hover:bg-[#C9A568]"
            >
              <FiArrowUpRight />
            </span>
          )}
        </div>

        {!isTile && (
          <>
            <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
            <span className="mt-5 inline-block text-sm font-semibold text-[#C9A568]">
              Explore collection
            </span>
          </>
        )}
      </div>
    </Link>
  );
}
