
import ProductGrid from "./ProductGrid.jsx";

export default function CategorySection({ title, products = [] }) {
  return (
    <section className="py-10">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-serif text-2xl font-semibold text-[#17382F]">
          {title}
        </h2>

        <span className="text-sm text-slate-500">
          {products.length} Products
        </span>
      </div>

      <ProductGrid products={products} />
    </section>
  );
}
