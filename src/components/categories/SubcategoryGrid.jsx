import CategoryCard from "./CategoryCard.jsx";
import { formatSubcategoryTitle } from "../../data/products/shopCategories.js";

export default function SubcategoryGrid({ categorySlug, collections }) {
  return (
    <div className="grid w-full grid-cols-2 gap-2 px-1 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
      {collections.map((collection) => {
        const productWithImage = collection.products.find(
          (product) => product.image
        );

        return (
          <CategoryCard
            key={collection.subcategory}
            variant="tile"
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
