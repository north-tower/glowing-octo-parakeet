const JIJI = "https://assets.jijistatic.com/art/attributes";

/** Output basename in `public/categories/{slug}` → full Jiji CDN URL. */
export const JIJI_CATEGORY_SOURCES = {
  vehicles: `${JIJI}/categories/vehicles-x3.png`,
  "real-estate": `${JIJI}/categories/property-x3.png`,
  "mobile-phones-tablets": `${JIJI}/categories/phones-x3.png`,
  electronics: `${JIJI}/categories/electronics-x3.png`,
  "home-garden": `${JIJI}/categories/home-x3.png`,
  "fashion-and-beauty": `${JIJI}/categories/fashion-x3.png`,
  "agriculture-and-foodstuff": `${JIJI}/categories/agriculture-x3.png`,
  stays: `${JIJI}/categories/hobbies/camping-x3.png`,
  "health-and-beauty": `${JIJI}/categories/health-x3.png`,
  "babies-and-kids": `${JIJI}/categories/babies/childrens-clothing-x3.png`,
  "animals-and-pets": `${JIJI}/categories/animals-x3.png`,
  "hobbies-art-sport": `${JIJI}/categories/hobbies-x3.png`,
  "office-and-commercial-equipment-tools": `${JIJI}/categories/equipment-x3.png`,
  "business-and-industry": `${JIJI}/categories/business-and-industry-x3.png`,
  services: `${JIJI}/categories/services-new-x3.png`,
  "repair-and-construction": `${JIJI}/categories/repair-x3.png`,
  taxi: `${JIJI}/categories/vehicles/buses-x3.png`,
  rider: `${JIJI}/categories/vehicles/moto.png`,
  jobs: `${JIJI}/categories/jobs-x3.png`,
  "seeking-work-cvs": `${JIJI}/categories/jobseekers-new-x3.png`,
  /** Popular shortcut: TOPC electricians (not a directory root). */
  "topc-electricians": `${JIJI}/top-selection/building-and-trades-services/electrical-services.png`,
};

/** Keys that match `CATEGORY_ROOT_IMAGE_SLUGS` / `build-category-images` SLUGS. */
export const JIJI_OFFICIAL_SLUGS = Object.keys(JIJI_CATEGORY_SOURCES).filter(
  (slug) => !slug.startsWith("topc-"),
);