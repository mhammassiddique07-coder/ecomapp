import { productCollections } from "./index.jsx";

export const shopCategories = [
  {
    slug: "women",
    dataCategory: "womens",
    title: "Women's Collection",
    description:
      "Explore clothing and everyday styles for the moments that feel like you.",
  },
  {
    slug: "men",
    dataCategory: "mens",
    title: "Men's Collection",
    description:
      "Discover casual and considered pieces made for your everyday wardrobe.",
  },
  {
    slug: "fragrances",
    dataCategory: "fragrances",
    title: "Fragrances",
    description:
      "Find perfumes, body sprays, and mists to make your style personal.",
  },
  {
    slug: "footwear",
    dataCategory: "footwear",
    title: "Footwear",
    description:
      "Complete your look with shoes, sneakers, flats, and more.",
  },
  {
    slug: "personal-care",
    dataCategory: "personal-care",
    title: "Personal Care",
    description:
      "Browse simple everyday essentials for your personal-care routine.",
  },
];

export function getShopCategoryBySlug(slug) {
  return shopCategories.find((category) => category.slug === slug);
}

export function getShopCategoryByDataCategory(dataCategory) {
  return shopCategories.find(
    (category) => category.dataCategory === dataCategory
  );
}

export function getCategoryCollections(dataCategory) {
  return productCollections.filter(
    (collection) =>
      collection.category === dataCategory && collection.products.length > 0
  );
}

export function getCategoryProducts(dataCategory) {
  return getCategoryCollections(dataCategory).flatMap(
    (collection) => collection.products
  );
}

export function getCategoryImage(dataCategory) {
  const collections = getCategoryCollections(dataCategory);

  for (const collection of collections) {
    const productWithImage = collection.products.find((product) => product.image);
    if (productWithImage) return productWithImage.image;
  }

  return "";
}

export function formatSubcategoryTitle(subcategory) {
  return subcategory
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
