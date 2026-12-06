import { Link } from "react-router-dom";
import CategoryCard from "../categories/CategoryCard.jsx";
import {
  formatSubcategoryTitle,
  getCategoryCollections,
  getCategoryImage,
  shopCategories,
} from "../../data/products/shopCategories.js";

const categoryCards = shopCategories.map((category) => ({
  ...category,
  image: getCategoryImage(category.dataCategory),
  to: `/shop/${category.slug}`,
}));

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
      <section
        aria-labelledby="home-hero-heading"
        className="mt-6 overflow-hidden rounded-3xl bg-[#17342d] px-6 py-14 text-center text-white sm:mt-8 sm:px-12 sm:py-20"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f4d8a8] sm:text-sm">
          HS Collection
        </p>
        <h1
          id="home-hero-heading"
          className="mx-auto mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
        >
          Discover a collection that feels like you
        </h1>
        <p className="mt-5 font-serif text-lg tracking-wide text-[#f4d8a8] sm:text-xl">
          Discover. Feel. Belong.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-flex rounded-full bg-[#c6a36a] px-6 py-3 text-sm font-semibold text-[#17342d] transition hover:bg-[#d6b77f] focus:outline-none focus:ring-2 focus:ring-[#f4d8a8] focus:ring-offset-2 focus:ring-offset-[#17342d]"
        >
          Explore collections
        </Link>
      </section>

      <section
        className="pt-12 sm:pt-16"
        aria-labelledby="shop-by-category-heading"
      >
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3d]">
              Find your next favorite
            </p>
            <h2
              id="shop-by-category-heading"
              className="mt-2 font-serif text-3xl font-semibold text-[#17342d] sm:text-4xl"
            >
              Shop by Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-sm font-semibold text-[#a47b3d] transition hover:text-[#17342d]"
          >
            View all collections
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {categoryCards.map((category) => (
            <CategoryCard key={category.slug} {...category} />
          ))}
        </div>
      </section>

      {shopCategories.map((category) => {
        const collections = getCategoryCollections(category.dataCategory);

        return (
          <section
            key={category.slug}
            className="pt-12 sm:pt-16"
            aria-labelledby={`${category.slug}-heading`}
          >
            <header className="mb-6 flex flex-col gap-4 border-b border-[#e9e3d8] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3d]">
                  HS Collection
                </p>
                <h2
                  id={`${category.slug}-heading`}
                  className="mt-2 font-serif text-3xl font-semibold text-[#17342d] sm:text-4xl"
                >
                  {category.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
                  {category.description}
                </p>
              </div>
              <Link
                to={`/shop/${category.slug}`}
                className="inline-flex shrink-0 items-center text-sm font-semibold text-[#a47b3d] transition hover:text-[#17342d]"
              >
                Explore collection
                <span aria-hidden="true" className="ml-2">
                  &rarr;
                </span>
              </Link>
            </header>

            {collections.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
                {collections.map((collection) => {
                  const productWithImage = collection.products.find(
                    (product) => product.image
                  );
                  const title = formatSubcategoryTitle(
                    collection.subcategory
                  );

                  return (
                    <CategoryCard
                      key={collection.subcategory}
                      title={title}
                      description={`Explore ${title.toLowerCase()} in the ${category.title.toLowerCase()}.`}
                      image={productWithImage?.image}
                      to={`/shop/${category.slug}/${collection.subcategory}`}
                    />
                  );
                })}
              </div>
            ) : (
              <p className="rounded-xl border border-[#e9e3d8] bg-white p-6 text-slate-600">
                There are no subcategories in this collection yet.
              </p>
            )}
          </section>
        );
      })}

      <section className="mt-14 rounded-3xl border border-[#e9e3d8] bg-[#f4efe5] px-6 py-10 text-center sm:mt-20 sm:px-10 sm:py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3d]">
          HS Collection
        </p>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-[#17342d] sm:text-4xl">
          Discover. Feel. Belong.
        </h2>
        <Link
          to="/shop"
          className="mt-6 inline-flex rounded-full bg-[#17342d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#23483e] focus:outline-none focus:ring-2 focus:ring-[#c6a36a] focus:ring-offset-2"
        >
          Explore the shop
        </Link>
      </section>
    </main>
  );
}
