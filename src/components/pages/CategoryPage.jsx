import { Link, useParams, useSearchParams } from "react-router-dom";
import Breadcrumbs from "../categories/Breadcrumbs.jsx";
import CatalogNotFound from "../categories/CatalogNotFound.jsx";
import SubcategoryGrid from "../categories/SubcategoryGrid.jsx";
import { getCategoryProducts, getCategoryCollections, getShopCategoryBySlug } from "../../data/products/shopCategories.js";
import { ProductListingView } from "./ProductListing.jsx";

export default function CategoryPage() {
  const { category: categorySlug } = useParams();
  const [searchParams] = useSearchParams();
  const category = getShopCategoryBySlug(categorySlug);

  if (!category) {
    return <CatalogNotFound />;
  }

  const collections = getCategoryCollections(category.dataCategory);
  const products = getCategoryProducts(category.dataCategory);
  const showAllProducts = searchParams.get("view") === "all";

  return (
    <main className="bg-[#fffdf9]">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Shop", to: "/shop" },
            { label: category.title },
          ]}
        />

        <div className="rounded-2xl bg-[#f4efe5] px-6 py-8 sm:px-10 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3d]">
            HS Collection
          </p>
          <div className="mt-3 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h1 className="font-serif text-3xl font-semibold text-[#17342d] sm:text-4xl">
                {category.title}
              </h1>
              <p className="mt-3 leading-7 text-slate-600">
                {category.description}
              </p>
            </div>
            <Link
              to={`/shop/${category.slug}?view=all#all-products`}
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#17342d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#23483e] focus:outline-none focus:ring-2 focus:ring-[#17342d] focus:ring-offset-2"
            >
              Browse all {products.length} products
            </Link>
          </div>
        </div>

        <section className="pt-10" aria-labelledby="subcategories-heading">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3d]">
              Find your collection
            </p>
            <h2
              id="subcategories-heading"
              className="mt-2 font-serif text-2xl font-semibold text-[#17342d] sm:text-3xl"
            >
              Shop by category
            </h2>
          </div>
          {collections.length > 0 ? (
            <SubcategoryGrid
              categorySlug={category.slug}
              collections={collections}
            />
          ) : (
            <p className="rounded-xl border border-[#e9e3d8] bg-white p-6 text-slate-600">
              There are no products in this collection yet.
            </p>
          )}
        </section>

        {showAllProducts && products.length > 0 && (
          <section id="all-products" className="scroll-mt-32 pt-8">
            <ProductListingView
              key={`${category.slug}-all`}
              title={`All ${category.title}`}
              products={products}
            />
          </section>
        )}
      </section>
    </main>
  );
}
