
export const homepageImages = [
  {
    desktop: "/images/branding/homepage/desktop/home-hero-01.jpg",
    mobile: "/images/branding/homepage/mobile/home-hero-01.jpg",
  },
  {
    desktop: "/images/branding/homepage/desktop/home-hero-02.jpg",
    mobile: "/images/branding/homepage/mobile/home-hero-02.jpg",
  },
  {
    desktop: "/images/branding/homepage/desktop/home-hero-03.jpg",
    mobile: "/images/branding/homepage/mobile/home-hero-03.jpg",
  },
  {
    desktop: "/images/branding/homepage/desktop/home-hero-04.jpg",
    mobile: "/images/branding/homepage/mobile/home-hero-04.jpg",
  },
  {
    desktop: "/images/branding/homepage/desktop/home-hero-05.jpg",
    mobile: "/images/branding/homepage/mobile/home-hero-05.jpg",
  },
];

export const categoryImages = {
  women: [
    {
      desktop: "/images/branding/women/desktop/women-banner%20-01.jpg",
      mobile: "/images/branding/women/mobile/women-banner-01.jpg",
    },
    {
      desktop: "/images/branding/women/desktop/women-banner-02.jpg",
      mobile: "/images/branding/women/mobile/women-banner-02.jpg",
    },
    {
      desktop: "/images/branding/women/desktop/women-banner-03.jpg",
      mobile: "/images/branding/women/mobile/women-banner-03.jpg",
    },
  ],

  men: [
    {
      desktop: "/images/branding/men/desktop/men-banner-01.jpg",
      mobile: "/images/branding/men/mobile/men-banner-01.jpg",
    },
    {
      desktop: "/images/branding/men/desktop/men-banner-02.jpg",
      mobile: "/images/branding/men/mobile/men-banner-02.jpg",
    },
    {
      desktop: "/images/branding/men/desktop/men-banner-03.jpg",
      mobile: "/images/branding/men/mobile/men-banner-03.jpg",
    },
  ],

  fragrances: [
    {
      desktop: "/images/branding/fragrances/desktop/fragrance-banner-01.jpg",
      mobile: "/images/branding/fragrances/mobile/fragrance-banner-01.jpg",
    },
    {
      desktop: "/images/branding/fragrances/desktop/fragrance-banner-02.jpg",
      mobile: "/images/branding/fragrances/mobile/fragrance-banner-02.jpg",
    },
    {
      desktop: "/images/branding/fragrances/desktop/fragrance-banner-03.jpg",
      mobile: "/images/branding/fragrances/mobile/fragrance-banner-03.jpg",
    },
  ],

  footwear: [
    {
      desktop: "/images/branding/footware/desktop/footwear-banner-01.jpg",
      mobile: "/images/branding/footware/mobile/footware-banner-01.jpg",
    },
    {
      desktop: "/images/branding/footware/desktop/footwear-banner-02.jpg",
      mobile: "/images/branding/footware/mobile/footware-banner-02.jpg",
    },
    {
      desktop: "/images/branding/footware/desktop/footwear-banner-03.jpg",
      mobile: "/images/branding/footware/mobile/footware-banner-03.jpg",
    },
  ],

  personalCare: [
    {
      desktop: "/images/branding/personal-care/desktop/personal-care-banner-01.jpg",
      mobile: "/images/branding/personal-care/mobile/personal-care-banner-01.jpg",
    },
    {
      desktop: "/images/branding/personal-care/desktop/personal-care-banner-02.jpg",
      mobile: "/images/branding/personal-care/mobile/personal-care-banner-02.jpg",
    },
    {
      desktop: "/images/branding/personal-care/desktop/personal-care-banner-03.jpg",
      mobile: "/images/branding/personal-care/mobile/personal-care-banner-03.jpg",
    },
  ],
};

export function getCategoryBannerImages(categorySlug) {
  if (categorySlug === "personal-care") {
    return categoryImages.personalCare;
  }

  return categoryImages[categorySlug] ?? [];
}
