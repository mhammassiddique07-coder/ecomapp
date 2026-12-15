import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiShoppingBag } from "react-icons/fi";
import Breadcrumbs from "../categories/Breadcrumbs.jsx";
import CatalogNotFound from "../categories/CatalogNotFound.jsx";
import {
  getShopCategoryByDataCategory,
  formatSubcategoryTitle,
} from "../../data/products/shopCategories.js";
import { allProducts } from "../../data/products/index.jsx";
import { useCart } from "../../context/useCart.jsx";

export default function LocalProductDetail() {
  const { pid } = useParams();
  const product = allProducts.find((item) => String(item.id) === pid);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  if (!product) {
    return <CatalogNotFound title="Product not found" />;
  }

  const category = getShopCategoryByDataCategory(product.category);
  const categoryPath = category ? `/shop/${category.slug}` : "/shop";
  const subcategoryTitle = formatSubcategoryTitle(product.subcategory);
  const subcategoryPath = `${categoryPath}/${product.subcategory}`;

  return (
    <main className="bg-[#FFF8EF]">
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
              className="h-80 w-full rounded-2xl border border-[#e9e3d8] bg-[#FFF8EF] object-contain sm:h-112"
            />
          ) : (
            <div
              role="img"
              aria-label="No product image available"
              className="flex h-80 items-center justify-center rounded-xl bg-[#FFF8EF] text-slate-500 sm:h-112"
            >
              No image available
            </div>
          )}

          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A568]">
              {category?.title ?? "HS Collection"}
            </p>
            {product.brand && (
              <p className="mt-3 text-sm font-medium text-slate-500">
                {product.brand}
              </p>
            )}
            <h1 className="mt-2 font-serif text-3xl font-semibold text-[#17382F] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-5 leading-7 text-slate-600">
              {product.description}
            </p>

            <div className="mt-6 flex flex-wrap items-baseline gap-3">
              <p className="text-2xl font-semibold text-[#17382F]">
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
                <span className="font-semibold text-[#17382F]">Sizes:</span>{" "}
                {product.sizes.join(", ")}
              </p>
            )}
            {product.colors?.length > 0 && (
              <p className="mt-2 text-sm text-slate-600">
                <span className="font-semibold text-[#17382F]">Colors:</span>{" "}
                {product.colors.join(", ")}
              </p>
            )}
            {typeof product.inStock === "boolean" && (
              <p
                className={`mt-4 text-sm font-semibold ${
                  product.inStock ? "text-[#17382F]" : "text-slate-500"
                }`}
              >
                {product.inStock ? "In Stock" : "Out of Stock"}
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <label className="sr-only" htmlFor="product-quantity">
                Quantity
              </label>
              <input
                id="product-quantity"
                type="number"
                min="1"
                step="1"
                value={quantity}
                onChange={(event) => {
                  const nextQuantity = Number(event.target.value);
                  if (Number.isInteger(nextQuantity) && nextQuantity > 0) {
                    setQuantity(nextQuantity);
                  }
                }}
                className="w-20 rounded-full border border-[#ded7cb] bg-white px-3 py-3 text-center text-sm text-[#17382F] outline-none focus:border-[#C9A568] focus:ring-2 focus:ring-[#C9A568]/20"
              />
              <button
                type="button"
                disabled={product.inStock === false}
                onClick={() => addToCart(product, quantity)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A568] px-6 py-3 text-sm font-semibold text-[#17382F] transition hover:bg-[#E3C58D] focus:outline-none focus:ring-2 focus:ring-[#C9A568] focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <FiShoppingBag aria-hidden="true" />
                Add to Cart
              </button>
            </div>

            <Link
              to={subcategoryPath}
              className="mt-8 inline-flex w-fit rounded-full bg-[#17382F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#09251D] focus:outline-none focus:ring-2 focus:ring-[#17382F] focus:ring-offset-2"
            >
              Back to {subcategoryTitle}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
