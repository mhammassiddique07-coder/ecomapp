import CategorySection from "../products/CategorySection.jsx";
import { productCollections } from "../../data/products/index.jsx";

const homeSections = [
  { category: "womens", title: "Women's Collection" },
  { category: "mens", title: "Men's Collection" },
  { category: "fragrances", title: "Fragrances" },
  { category: "footwear", title: "Footwear" },
  { category: "personal-care", title: "Personal Care" },
];

const availableCollections = productCollections.filter(
  (collection) => collection?.products?.length > 0
);

function formatSubcategoryTitle(subcategory) {
  return subcategory
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-4">
      {homeSections.map(({ category, title }) => {
        const collections = availableCollections.filter(
          (collection) => collection.category === category
        );

        return (
          <section key={category} className="pt-10">
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>

            {collections.map((collection) => (
              <CategorySection
                key={`${collection.category}-${collection.subcategory}`}
                title={formatSubcategoryTitle(collection.subcategory)}
                products={collection.products}
              />
            ))}
          </section>
        );
      })}

      {availableCollections.length === 0 && (
        <p className="py-20 text-center text-gray-500">
          Products will be available soon.
        </p>
      )}
    </main>
  );
}
