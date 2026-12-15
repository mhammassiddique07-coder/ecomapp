import { useParams, useSearchParams } from "react-router-dom";
import Breadcrumbs from "../categories/Breadcrumbs.jsx";
import CatalogNotFound from "../categories/CatalogNotFound.jsx";
import SubcategoryGrid from "../categories/SubcategoryGrid.jsx";
import { getCategoryProducts, getCategoryCollections, getShopCategoryBySlug } from "../../data/products/shopCategories.js";
import { ProductListingView } from "./ProductListing.jsx";
import ImageSliderBanner from "../common/ImageSliderBanner.jsx";
import { getCategoryBannerImages } from "../../data/brandingImages.js";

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
  const bannerImages = getCategoryBannerImages(category.slug);

  return (
    <main className="overflow-x-clip bg-[#FFF8EF]">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Shop", to: "/shop" },
            { label: category.title },
          ]}
        />
      </div>

      <ImageSliderBanner
        images={bannerImages}
        imageFit="cover"
        fillViewport
        title={category.title}
        tagline={category.description}
        buttonText={`Browse all ${products.length} products`}
        buttonTo={`/shop/${category.slug}?view=all#all-products`}
        interval={3000}
      />

      <section className="pb-12 sm:pb-16" aria-labelledby="subcategories-heading">
        <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A568]">
              Find your collection
            </p>
            <h2
              id="subcategories-heading"
              className="mt-2 font-serif text-2xl font-semibold text-[#17382F] sm:text-3xl"
            >
              Shop by category
            </h2>
          </div>
        </div>
        {collections.length > 0 ? (
          <SubcategoryGrid
            categorySlug={category.slug}
            collections={collections}
          />
        ) : (
          <p className="mx-auto max-w-7xl rounded-xl border border-[#e9e3d8] bg-white p-6 text-slate-600">
            There are no products in this collection yet.
          </p>
        )}
      </section>

      {showAllProducts && products.length > 0 && (
        <section
          id="all-products"
          className="mx-auto max-w-7xl scroll-mt-32 px-4 pb-12 pt-8 sm:px-6 lg:px-8"
        >
          <ProductListingView
            key={`${category.slug}-all`}
            title={`All ${category.title}`}
            products={products}
          />
        </section>
      )}
    </main>
  );
}
