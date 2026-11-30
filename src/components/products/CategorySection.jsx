
import ProductGrid from "./ProductGrid.jsx";

export default function CategorySection({ title, products = [] }) {
  return (
    <section className="py-10">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          {title}
        </h2>

        <span className="text-sm text-gray-500">
          {products.length} Products
        </span>
      </div>

      <ProductGrid products={products} />
    </section>
  );
}
