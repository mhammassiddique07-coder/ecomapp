
export default function ProductCard({ product }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg">

      {/* Product Image */}
      <div className="h-64 overflow-hidden bg-gray-100">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            No Image Available
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="space-y-2 p-4">
        {product.brand && (
          <p className="text-sm text-gray-500">{product.brand}</p>
        )}

        <h3 className="font-semibold text-gray-900">
          {product.name}
        </h3>

        <div className="flex flex-wrap items-center gap-2">
          <p className="font-bold text-gray-900">
            Rs. {Number(product.price).toLocaleString("en-PK")}
          </p>

          {product.originalPrice > product.price && (
            <p className="text-sm text-gray-400 line-through">
              Rs. {Number(product.originalPrice).toLocaleString("en-PK")}
            </p>
          )}
        </div>

        {product.sizes?.length > 0 && (
          <p className="text-sm text-gray-600">
            Sizes: {product.sizes.join(", ")}
          </p>
        )}

        <p
          className={`text-sm font-medium ${
            product.inStock ? "text-green-600" : "text-red-600"
          }`}
        >
          {product.inStock ? "In Stock" : "Out of Stock"}
        </p>
      </div>
    </div>
  );
}
