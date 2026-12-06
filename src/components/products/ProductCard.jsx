
import { Link } from "react-router-dom";

export default function ProductCard({ product, to }) {
  const price = Number(product.price);
  const originalPrice = Number(product.originalPrice);
  const hasPrice = Number.isFinite(price);
  const hasOriginalPrice =
    product.originalPrice != null &&
    Number.isFinite(originalPrice) &&
    hasPrice &&
    originalPrice > price;

  const card = (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#e9e3d8] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="aspect-[4/5] overflow-hidden bg-[#f4efe5]">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            No Image Available
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        {product.brand && (
          <p className="text-xs font-medium uppercase tracking-wide text-[#a47b3d]">
            {product.brand}
          </p>
        )}

        <h3 className="mt-2 min-h-12 font-semibold leading-6 text-[#17342d]">
          {product.name}
        </h3>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-baseline gap-2">
            {hasPrice && (
              <p className="text-base font-bold text-[#17342d]">
                Rs. {price.toLocaleString("en-PK")}
              </p>
            )}
            {hasOriginalPrice && (
              <p className="text-sm text-slate-400 line-through">
                Rs. {originalPrice.toLocaleString("en-PK")}
              </p>
            )}
          </div>

          {product.sizes?.length > 0 && (
            <p className="mt-2 text-xs text-slate-600 sm:text-sm">
              Sizes: {product.sizes.join(", ")}
            </p>
          )}

          <p
            className={`mt-2 text-xs font-medium sm:text-sm ${
              product.inStock ? "text-green-700" : "text-red-600"
            }`}
          >
            {product.inStock ? "In Stock" : "Out of Stock"}
          </p>
        </div>
      </div>
    </div>
  );

  return to ? (
    <Link
      to={to}
      aria-label={`View details for ${product.name}`}
      className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a36a] focus-visible:ring-offset-2"
    >
      {card}
    </Link>
  ) : (
    card
  );
}
