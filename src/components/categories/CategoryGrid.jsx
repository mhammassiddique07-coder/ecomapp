import CategoryCard from "./CategoryCard.jsx";

export default function CategoryGrid({ categories }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <CategoryCard key={category.slug} {...category} />
      ))}
    </div>
  );
}
