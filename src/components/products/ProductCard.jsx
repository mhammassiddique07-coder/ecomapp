
import { Link } from 'react-router-dom'
import { FiShoppingBag } from 'react-icons/fi'
import { useCart } from '../../context/useCart.jsx'

export default function ProductCard({ product, to, source = 'local' }) {
  const { addToCart } = useCart()
  const price = Number(
    product.price ?? product.sale_price ?? product.regular_price
  )
  const originalPrice = Number(product.originalPrice)
  const hasPrice = Number.isFinite(price)
  const hasOriginalPrice =
    product.originalPrice != null &&
    Number.isFinite(originalPrice) &&
    hasPrice &&
    originalPrice > price
  const image = product.image ?? product.images?.[0]?.path
  const isInStock = product.inStock !== false

  const details = (
    <>
      <div className="aspect-[4/5] overflow-hidden bg-[#f4efe5]">
        {image ? (
          <img
            src={image}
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
        {product.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-5 text-slate-500">
            {product.description}
          </p>
        )}

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-baseline gap-2">
            {hasPrice && (
              <p className="text-base font-bold text-[#17342d]">
                Rs. {price.toLocaleString('en-PK')}
              </p>
            )}
            {hasOriginalPrice && (
              <p className="text-sm text-slate-400 line-through">
                Rs. {originalPrice.toLocaleString('en-PK')}
              </p>
            )}
          </div>

          {product.sizes?.length > 0 && (
            <p className="mt-2 text-xs text-slate-600 sm:text-sm">
              Sizes: {product.sizes.join(', ')}
            </p>
          )}

          {typeof product.inStock === 'boolean' && (
            <p
              className={`mt-2 text-xs font-medium sm:text-sm ${
                product.inStock ? 'text-green-700' : 'text-red-600'
              }`}
            >
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </p>
          )}
        </div>
      </div>
    </>
  )

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#e9e3d8] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      {to ? (
        <Link
          to={to}
          aria-label={`View details for ${product.name}`}
          className="flex flex-1 flex-col rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c6a36a]"
        >
          {details}
        </Link>
      ) : (
        <div className="flex flex-1 flex-col">{details}</div>
      )}
      <div className="px-4 pb-4">
        <button
          type="button"
          disabled={!isInStock || !hasPrice}
          onClick={() => addToCart(product, 1, source)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#17342d] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#23483e] focus:outline-none focus:ring-2 focus:ring-[#c6a36a] focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          <FiShoppingBag size={16} aria-hidden="true" />
          {isInStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </article>
  )
}
