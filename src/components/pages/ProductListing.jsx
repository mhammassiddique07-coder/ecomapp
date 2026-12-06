import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Breadcrumbs from "../categories/Breadcrumbs.jsx";
import CatalogNotFound from "../categories/CatalogNotFound.jsx";
import ProductGrid from "../products/ProductGrid.jsx";
import {
  formatSubcategoryTitle,
  getCategoryCollections,
  getShopCategoryBySlug,
} from "../../data/products/shopCategories.js";

function FilterControls({
  products,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  selectedSize,
  setSelectedSize,
  selectedColor,
  setSelectedColor,
  inStockOnly,
  setInStockOnly,
  onClear,
  idPrefix,
}) {
  const sizes = [...new Set(products.flatMap((product) => product.sizes ?? []))]
    .sort((first, second) => first.localeCompare(second));
  const colors = [...new Set(products.flatMap((product) => product.colors ?? []))]
    .sort((first, second) => first.localeCompare(second));
  const hasStockData = products.some(
    (product) => typeof product.inStock === "boolean"
  );

  return (
    <div className="space-y-5">
      <fieldset>
        <legend className="text-sm font-semibold text-[#17342d]">
          Price range
        </legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          <label className="text-xs text-slate-600" htmlFor={`${idPrefix}-min-price`}>
            Minimum
            <input
              id={`${idPrefix}-min-price`}
              type="number"
              min="0"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              placeholder="Any"
              className="mt-1 w-full rounded-lg border border-[#ded7cb] px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#a47b3d] focus:ring-2 focus:ring-[#c6a36a]/20"
            />
          </label>
          <label className="text-xs text-slate-600" htmlFor={`${idPrefix}-max-price`}>
            Maximum
            <input
              id={`${idPrefix}-max-price`}
              type="number"
              min="0"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              placeholder="Any"
              className="mt-1 w-full rounded-lg border border-[#ded7cb] px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#a47b3d] focus:ring-2 focus:ring-[#c6a36a]/20"
            />
          </label>
        </div>
      </fieldset>

      {sizes.length > 0 && (
        <label
          className="block text-sm font-semibold text-[#17342d]"
          htmlFor={`${idPrefix}-size`}
        >
          Size
          <select
            id={`${idPrefix}-size`}
            value={selectedSize}
            onChange={(event) => setSelectedSize(event.target.value)}
            className="mt-2 w-full rounded-lg border border-[#ded7cb] bg-white px-3 py-2.5 text-sm font-normal text-slate-700 outline-none focus:border-[#a47b3d] focus:ring-2 focus:ring-[#c6a36a]/20"
          >
            <option value="">All sizes</option>
            {sizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
      )}

      {colors.length > 0 && (
        <label
          className="block text-sm font-semibold text-[#17342d]"
          htmlFor={`${idPrefix}-color`}
        >
          Color
          <select
            id={`${idPrefix}-color`}
            value={selectedColor}
            onChange={(event) => setSelectedColor(event.target.value)}
            className="mt-2 w-full rounded-lg border border-[#ded7cb] bg-white px-3 py-2.5 text-sm font-normal text-slate-700 outline-none focus:border-[#a47b3d] focus:ring-2 focus:ring-[#c6a36a]/20"
          >
            <option value="">All colors</option>
            {colors.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </label>
      )}

      {hasStockData && (
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(event) => setInStockOnly(event.target.checked)}
            className="h-4 w-4 rounded border-[#c6a36a] accent-[#17342d]"
          />
          In stock only
        </label>
      )}

      <button
        type="button"
        onClick={onClear}
        className="text-sm font-semibold text-[#a47b3d] underline-offset-4 hover:underline"
      >
        Clear filters
      </button>
    </div>
  );
}

export function ProductListingView({ title, products }) {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState("featured");

  const clearFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setSelectedSize("");
    setSelectedColor("");
    setInStockOnly(false);
    setSortOrder("featured");
  };

  const filteredProducts = products
    .filter((product) => {
      const price = Number(product.price);
      if (minPrice !== "" && price < Number(minPrice)) return false;
      if (maxPrice !== "" && price > Number(maxPrice)) return false;
      if (selectedSize && !product.sizes?.includes(selectedSize)) return false;
      if (selectedColor && !product.colors?.includes(selectedColor)) return false;
      if (inStockOnly && product.inStock !== true) return false;
      return true;
    })
    .slice()
    .sort((first, second) => {
      if (sortOrder === "price-low-high") {
        return Number(first.price) - Number(second.price);
      }
      if (sortOrder === "price-high-low") {
        return Number(second.price) - Number(first.price);
      }
      return 0;
    });

  const filterProps = {
    products,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    selectedSize,
    setSelectedSize,
    selectedColor,
    setSelectedColor,
    inStockOnly,
    setInStockOnly,
    onClear: clearFilters,
  };

  return (
    <section>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#17342d] sm:text-3xl">
            {title}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>
        <label
          className="flex items-center gap-3 text-sm font-medium text-slate-700"
          htmlFor="product-sort"
        >
          Sort by
          <select
            id="product-sort"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
            className="rounded-lg border border-[#ded7cb] bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#a47b3d] focus:ring-2 focus:ring-[#c6a36a]/20"
          >
            <option value="featured">Featured</option>
            <option value="price-low-high">Price: Low to High</option>
            <option value="price-high-low">Price: High to Low</option>
          </select>
        </label>
      </div>

      <details className="mb-5 rounded-xl border border-[#e9e3d8] bg-white p-4 lg:hidden">
        <summary className="cursor-pointer font-semibold text-[#17342d]">
          Filter products
        </summary>
        <div className="mt-5 border-t border-[#eee8de] pt-5">
          <FilterControls {...filterProps} idPrefix="mobile-filter" />
        </div>
      </details>

      <div className="grid gap-8 lg:grid-cols-[230px_minmax(0,1fr)]">
        <aside className="hidden self-start rounded-xl border border-[#e9e3d8] bg-white p-5 lg:block">
          <h3 className="mb-5 font-semibold text-[#17342d]">Filter products</h3>
          <FilterControls {...filterProps} idPrefix="desktop-filter" />
        </aside>

        <div>
          {filteredProducts.length > 0 ? (
            <ProductGrid
              products={filteredProducts}
              productLink={(product) =>
                `/shop/product/${encodeURIComponent(product.id)}`
              }
            />
          ) : (
            <div className="rounded-xl border border-[#e9e3d8] bg-white px-6 py-12 text-center">
              <h3 className="font-serif text-xl font-semibold text-[#17342d]">
                No products match these filters
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Try adjusting your selection or clearing the filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 rounded-full bg-[#17342d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#23483e]"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default function ProductListing() {
  const { category: categorySlug, subcategory } = useParams();
  const category = getShopCategoryBySlug(categorySlug);

  if (!category) {
    return <CatalogNotFound />;
  }

  const collection = getCategoryCollections(category.dataCategory).find(
    (item) => item.subcategory === subcategory
  );

  if (!collection) {
    return <CatalogNotFound title="Subcategory not found" />;
  }

  const title = formatSubcategoryTitle(collection.subcategory);

  return (
    <main className="bg-[#fffdf9]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Shop", to: "/shop" },
            { label: category.title, to: `/shop/${category.slug}` },
            { label: title },
          ]}
        />
        <header className="mb-8 rounded-2xl bg-[#f4efe5] px-6 py-8 sm:px-10 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3d]">
            {category.title}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#17342d] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Explore {collection.products.length} products in this collection.
          </p>
          <Link
            to={`/shop/${category.slug}`}
            className="mt-5 inline-flex text-sm font-semibold text-[#a47b3d] underline-offset-4 hover:underline"
          >
            &larr; Back to {category.title}
          </Link>
        </header>
        <ProductListingView
          key={`${category.slug}-${collection.subcategory}`}
          title={title}
          products={collection.products}
        />
      </div>
    </main>
  );
}
