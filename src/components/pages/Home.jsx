import Header from "../common/Header.jsx";
import Footer from "../common/Footer.jsx";
import CategorySection from "../products/CategorySection.jsx";
import { productCollections } from "../../data/products/index.jsx";

export default function Home() {
  const availableCollections = productCollections.filter(
    (collection) => collection?.products?.length > 0
  );

  return (
    <>
      <Header />

      <main className="mx-auto max-w-7xl px-4">
        {availableCollections.map((collection) => (
          <CategorySection
            key={`${collection.category}-${collection.subcategory}`}
            title={collection.title}
            products={collection.products}
          />
        ))}

        {availableCollections.length === 0 && (
          <p className="py-20 text-center text-gray-500">
            Products will be available soon.
          </p>
        )}
      </main>

      <Footer />
    </>
  );
}
