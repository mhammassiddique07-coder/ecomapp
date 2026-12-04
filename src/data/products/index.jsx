
import casualShoes from "./footwear/casual-shoes.json";
import flats from "./footwear/flats.json";
import formalShoes from "./footwear/formal-shoes.json";
import heels from "./footwear/heels.json";
import joggers from "./footwear/joggers.json";
import sandalsSlides from "./footwear/sandals-slides.json";
import sneakers from "./footwear/sneakers.json";

import mensBodySprays from "./fragrances/mens-body-sprays.json";
import mensPerfumes from "./fragrances/mens-perfumes.json";
import womensBodyMists from "./fragrances/womens-body-mists.json";
import womensPerfumes from "./fragrances/womens-perfumes.json";

import casualShirtProducts from "./mens/casual-shirts.json";
import formalShirts from "./mens/formal-shirts.json";
import poloShirts from "./mens/polo-shirts.json";
import summerShirts from "./mens/summer-shirts.json";
import mensTshirts from "./mens/t-shirts.json";
import winterShirts from "./mens/winter-shirts.json";

import faceWash from "./personal-care/face-wash.json";
import mensBodyWash from "./personal-care/mens-body-wash.json";
import soaps from "./personal-care/soaps.json";

import casualTops from "./womens/casual-tops-shirts.json";
import dressesGowns from "./womens/dresses-gowns.json";
import jeansTrousers from "./womens/jeans-trousers.json";
import kurtisTunics from "./womens/kurtis-tunics.json";
import summerWear from "./womens/summer-wear.json";
import womensTshirts from "./womens/t-shirts-polos.json";
import winterWear from "./womens/winter-wear.json";

const casualShirts = {
  category: "mens",
  subcategory: "casual-shirts",
  title: "Men's Casual Shirts",
  products: casualShirtProducts,
};

export const productCollections = [
  casualShoes,
  flats,
  formalShoes,
  heels,
  joggers,
  sandalsSlides,
  sneakers,

  mensBodySprays,
  mensPerfumes,
  womensBodyMists,
  womensPerfumes,

  casualShirts,
  formalShirts,
  poloShirts,
  summerShirts,
  mensTshirts,
  winterShirts,

  faceWash,
  mensBodyWash,
  soaps,

  casualTops,
  dressesGowns,
  jeansTrousers,
  kurtisTunics,
  summerWear,
  womensTshirts,
  winterWear,
];

export const allProducts = productCollections.flatMap(
  (collection) => collection?.products ?? []
);
