
import { Link } from "react-router-dom";
import CategoryCard from "../categories/CategoryCard.jsx";

import {
  formatSubcategoryTitle,
  getCategoryCollections,
  shopCategories,
} from "../../data/products/shopCategories.js";

import ImageSliderBanner from "../common/ImageSliderBanner.jsx";
import { homepageImages } from "../../data/brandingImages.js";

export default function Home() {
  return (
    <main className="w-full overflow-x-clip bg-[#FFF8EF]">
      <ImageSliderBanner
        images={homepageImages}
        imageFit="cover"
        fillViewport
        title="Discover a collection that feels like you"
        mobileTitle="Discover Your Style"
        compactMobileContent
        tagline="Discover. Feel. Belong."
        buttonText="Explore Collections"
        buttonTo="/shop"
        interval={3000}
      />

      {shopCategories.map((category) => {
        const collections = getCategoryCollections(category.dataCategory);

        return (
          <section
            key={category.slug}
            className="pt-10 pb-12 sm:pt-14 sm:pb-16"
            aria-labelledby={`${category.slug}-heading`}
          >
            <header className="mx-auto mb-6 mt-8 flex max-w-7xl flex-col gap-4 border-b border-[#e9e3d8] px-4 pb-5 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A568]">
                  HS Collection
                </p>

                <h2
                  id={`${category.slug}-heading`}
                  className="mt-2 font-serif text-3xl font-semibold text-[#17382F] sm:text-4xl"
                >
                  {category.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
                  {category.description}
                </p>
              </div>

              <Link
                to={`/shop/${category.slug}`}
                className="inline-flex shrink-0 items-center text-sm font-semibold text-[#C9A568] transition hover:text-[#17382F]"
              >
                Explore collection

                <span aria-hidden="true" className="ml-2">
                  &rarr;
                </span>
              </Link>
            </header>

            {collections.length > 0 ? (
              <div className="grid w-full grid-cols-2 gap-2 px-1 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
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
                      variant="tile"
                      title={title}
                      image={productWithImage?.image}
                      to={`/shop/${category.slug}/${collection.subcategory}`}
                    />
                  );
                })}
              </div>
            ) : (
              <p className="mx-auto max-w-7xl rounded-xl border border-[#e9e3d8] bg-white p-6 text-slate-600">
                There are no subcategories in this collection yet.
              </p>
            )}
          </section>
        );
      })}

      {/* Closing Brand Section */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section className="mt-14 rounded-3xl border border-[#e9e3d8] bg-[#FFF8EF] px-6 py-10 text-center sm:mt-20 sm:px-10 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A568]">
            HS Collection
          </p>

          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#17382F] sm:text-4xl">
            Discover. Feel. Belong.
          </h2>

          <Link
            to="/shop"
            className="mt-6 inline-flex rounded-full bg-[#17382F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#09251D] focus:outline-none focus:ring-2 focus:ring-[#C9A568] focus:ring-offset-2"
          >
            Explore the shop
          </Link>
        </section>
      </div>
    </main>
  );
}
