import CategoryCard from "./CategoryCard.jsx";
import { formatSubcategoryTitle } from "../../data/products/shopCategories.js";

export default function SubcategoryGrid({ categorySlug, collections }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {collections.map((collection) => {
        const productWithImage = collection.products.find(
          (product) => product.image
        );

        return (
          <CategoryCard
            key={collection.subcategory}
            title={formatSubcategoryTitle(collection.subcategory)}
            description="Explore this collection and find a style that feels like you."
            image={productWithImage?.image}
            count={collection.products.length}
            to={`/shop/${categorySlug}/${collection.subcategory}`}
          />
        );
      })}
    </div>
  );
}
