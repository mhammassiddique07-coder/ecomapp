import { Link, useParams } from "react-router-dom";
import Breadcrumbs from "../categories/Breadcrumbs.jsx";
import CatalogNotFound from "../categories/CatalogNotFound.jsx";
import {
  getShopCategoryByDataCategory,
  formatSubcategoryTitle,
} from "../../data/products/shopCategories.js";
import { allProducts } from "../../data/products/index.jsx";

export default function LocalProductDetail() {
  const { pid } = useParams();
  const product = allProducts.find((item) => String(item.id) === pid);

  if (!product) {
    return <CatalogNotFound title="Product not found" />;
  }

  const category = getShopCategoryByDataCategory(product.category);
  const categoryPath = category ? `/shop/${category.slug}` : "/shop";
  const subcategoryTitle = formatSubcategoryTitle(product.subcategory);
  const subcategoryPath = `${categoryPath}/${product.subcategory}`;

  return (
    <main className="bg-[#fffdf9]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Shop", to: "/shop" },
            ...(category
              ? [{ label: category.title, to: categoryPath }]
              : []),
            { label: subcategoryTitle, to: subcategoryPath },
            { label: product.name },
          ]}
        />

        <section className="grid gap-8 rounded-2xl border border-[#e9e3d8] bg-white p-5 shadow-sm sm:p-8 md:grid-cols-2">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="h-80 w-full rounded-xl bg-[#f4efe5] object-contain sm:h-112"
            />
          ) : (
            <div
              role="img"
              aria-label="No product image available"
              className="flex h-80 items-center justify-center rounded-xl bg-[#f4efe5] text-slate-500 sm:h-112"
            >
              No image available
            </div>
          )}

          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3d]">
              {category?.title ?? "HS Collection"}
            </p>
            {product.brand && (
              <p className="mt-3 text-sm font-medium text-slate-500">
                {product.brand}
              </p>
            )}
            <h1 className="mt-2 font-serif text-3xl font-semibold text-[#17342d] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-5 leading-7 text-slate-600">
              {product.description}
            </p>

            <div className="mt-6 flex flex-wrap items-baseline gap-3">
              <p className="text-2xl font-semibold text-[#17342d]">
                Rs. {Number(product.price).toLocaleString("en-PK")}
              </p>
              {product.originalPrice > product.price && (
                <p className="text-sm text-slate-400 line-through">
                  Rs. {Number(product.originalPrice).toLocaleString("en-PK")}
                </p>
              )}
            </div>

            {product.sizes?.length > 0 && (
              <p className="mt-5 text-sm text-slate-600">
                <span className="font-semibold text-[#17342d]">Sizes:</span>{" "}
                {product.sizes.join(", ")}
              </p>
            )}
            {product.colors?.length > 0 && (
              <p className="mt-2 text-sm text-slate-600">
                <span className="font-semibold text-[#17342d]">Colors:</span>{" "}
                {product.colors.join(", ")}
              </p>
            )}
            {typeof product.inStock === "boolean" && (
              <p
                className={`mt-4 text-sm font-semibold ${
                  product.inStock ? "text-green-700" : "text-red-600"
                }`}
              >
                {product.inStock ? "In Stock" : "Out of Stock"}
              </p>
            )}

            <Link
              to={subcategoryPath}
              className="mt-8 inline-flex w-fit rounded-full bg-[#17342d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#23483e] focus:outline-none focus:ring-2 focus:ring-[#17342d] focus:ring-offset-2"
            >
              Back to {subcategoryTitle}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
