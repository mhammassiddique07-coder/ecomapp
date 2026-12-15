
import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products = [], productLink }) {
  if (products.length === 0) {
    return (
      <p className="py-8 text-center text-slate-500">
        No products available in this category yet.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          to={productLink ? productLink(product) : undefined}
        />
      ))}
    </div>
  );
}
