import CategoryGrid from "../categories/CategoryGrid.jsx";
import {
  getCategoryImage,
  getCategoryProducts,
  shopCategories,
} from "../../data/products/shopCategories.js";
import { getCategoryBannerImages } from "../../data/brandingImages.js";

export default function Shop() {
  const categories = shopCategories.map((category) => ({
    ...category,
    count: getCategoryProducts(category.dataCategory).length,
    image:
      getCategoryBannerImages(category.slug)[0]?.desktop ??
      getCategoryImage(category.dataCategory),
    to: `/shop/${category.slug}`,
  }));

  return (
    <main className="bg-[#FFF8EF]">
      <section className="relative overflow-hidden bg-[#17382F] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border border-white/10 sm:h-[30rem] sm:w-[30rem]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-16 h-56 w-56 rounded-full border border-[#C9A568]/25 sm:h-80 sm:w-80"
        />
        <div className="relative mx-auto max-w-7xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E3C58D] sm:text-sm">
            HS Collection
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Explore Our Collections
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Discover clothing, footwear, fragrances, and everyday essentials
            selected for the way you want to feel.
          </p>
          <p className="mt-6 font-serif text-lg tracking-wide text-[#E3C58D]">
            Discover. Feel. Belong.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <CategoryGrid categories={categories} />
      </section>
    </main>
  );
}
