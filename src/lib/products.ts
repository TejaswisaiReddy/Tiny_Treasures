export type Product = {
  id: string;
  name: string;
  price: number;
  /** Product image file name or an absolute path within /public. */
  image?: string;
  category: string;
  ageGroup?: string;
  brand?: string;
  size: string;
  /** Shown instead of the size when another detail is more useful, such as an age range. */
  fit?: string;
  color?: string;
  condition: string;
  location: string;
  rating?: string;
  shortDescription?: string;
};

// Temporary sample listings. A database will supply these in a later step.
export const seasonalProducts: Product[] = [
  { id: "pink-1", color: "Pink", name: "Pink Hooded Puffer Jacket", price: 24, image: "pink-jacket.png", category: "Outerwear", size: "110", ageGroup: "4–5Y", condition: "Excellent", location: "Tampere", rating: "4.8", shortDescription: "Warm pink padded coat with a hood and dark star-print lining." },
  { id: "winter-1", color: "Orange and yellow", name: "Orange and Yellow Winter Snowsuit", price: 28, image: "winter-jacket.png", category: "Outerwear", size: "92", ageGroup: "1–2Y", condition: "Used", location: "Turku", rating: "4.6", shortDescription: "Bright mustard-and-orange hooded winter snowsuit with warm quilted panels." },
];
export const recentProducts: Product[] = [
  { id: "hm-jumpsuit", name: "Navy Baby Jumpsuit", price: 12, image: "jumpsuit.png", category: "Clothing", size: "92", color: "Navy", ageGroup: "1–2Y", condition: "Good", location: "Helsinki", rating: "4.9", shortDescription: "Dark navy long-sleeve one-piece with a button front and full-length legs." },
  { id: "scooter", color: "Green", name: "Scooter", price: 18, image: "scooter.jpg", category: "Outdoor", size: "One size", fit: "3–5 years", condition: "Used", location: "Oulu", rating: "4.8", shortDescription: "Green three-wheel kick scooter with a wide deck and child-size hand grips." },
  { id: "stroller", color: "Navy and red", name: "ABC Stroller", price: 30, image: "stroller.jpg", category: "Baby gear", size: "One size", fit: "6–36 months", condition: "Worn but loved", location: "Espoo", rating: "4.7", shortDescription: "Navy stroller with a red canopy, safety harness and under-seat basket." },
  { id: "white-frock", color: "White", name: "White Party Dress", price: 18, image: "white-frock.jpg", category: "Clothing", size: "110", ageGroup: "4–5Y", condition: "New with tags", location: "Jyväskylä", rating: "4.8", shortDescription: "White sleeveless party dress with a gathered tulle skirt." },
  { id: "wooden-blocks", color: "Multicolour", name: "Wooden Alphabet Blocks", price: 8, image: "wooden-blocks.png", category: "Toys", size: "One size", fit: "18+ months", condition: "Like new", location: "Vantaa", rating: "4.5", shortDescription: "Muted wooden alphabet and play blocks for early learning." },
  { id: "yellow-raincoat", color: "Yellow", name: "Yellow Raincoat", price: 15, image: "yellow-raincoat.png", category: "Outerwear", size: "104", ageGroup: "3–4Y", condition: "Very good", location: "Turku", rating: "4.6", shortDescription: "Bright yellow hooded raincoat with a snap front and roomy patch pockets." },
];

// Sample ages for items without a clothing or shoe size.
const sampleFits: Record<string, string> = {
  "bath-toys-listing": "6+ months",
  "high-chair": "6–36 months",
  "stacking-rings": "6+ months",
  "wooden-train": "3–6 years",
  "bath-duck-set": "6+ months",
  "picture-books": "2–5 years",
  "animal-storybook": "3–6 years",
  "first-words-books": "6–24 months",
  "nature-storybook": "3–6 years",
  "wooden-animal-puzzle": "2–4 years",
  "farm-piece-puzzle": "2–4 years",
  "rainbow-shape-puzzle": "18+ months",
  "space-jigsaw": "4–6 years",
  "plush-bunny": "12+ months",
  "classic-teddy": "12+ months",
  "soft-elephant": "12+ months",
  "dinosaur-plush": "12+ months",
  "toddler-backpack": "2–4 years",
  "picnic-blanket": "All ages",
  "toddler-bookshelf": "2–6 years",
  "wooden-step-stool": "2–6 years",
  "nursery-lamp": "All ages",
  "toy-storage-basket": "All ages",
};

const listing = (
  category: string,
  id: string,
  name: string,
  price: number,
  size: string,
  condition: string,
  location: string,
  rating?: string,
  image?: string,
  ageGroup?: string,
): Product => ({ category, id, name, price, size, fit: sampleFits[id], color: sampleColors[id], condition, location, rating, image, ageGroup });

// Only colours confirmed by the item's photo or name. Other items show no colour until it is known.
const sampleColors: Record<string, string> = { "plush-bunny": "Grey", "dinosaur-plush": "Green" };

// Category pages reuse the home page's record, so a product is identical everywhere.
function homeProduct(id: string): Product {
  const product = [...seasonalProducts, ...recentProducts].find(item => item.id === id);
  if (!product) throw new Error(`Unknown home product: ${id}`);
  return product;
}

// TODO: Add photos for sample listings without an image; SafeImage displays its fallback until then.
export const categoryProducts: Product[] = [
  listing("Clothing", "linen-romper", "Linen Summer Romper", 14, "86", "Excellent", "Helsinki", "4.8", undefined, "1–2Y"),
  listing("Clothing", "striped-cotton-tee", "Striped Cotton T-shirt", 6, "98", "Used", "Espoo", "4.5", undefined, "2–3Y"),
  listing("Clothing", "denim-overalls", "Soft Denim Overalls", 16, "104", "New with tags", "Turku", undefined, undefined, "3–4Y"),
  listing("Clothing", "party-dress-listing", "Floral Party Dress", 12, "116", "Very good", "Oulu", "4.7", undefined, "5–6Y"),
  listing("Shoes", "rain-boots-listing", "Kids' Rain Boots", 11, "25", "Worn but loved", "Vantaa", "4.7", undefined, "2–3Y"),
  listing("Shoes", "canvas-sneakers", "Canvas Sneakers", 9, "27", "Like new", "Jyväskylä", "4.6", undefined, "3–4Y"),
  listing("Shoes", "leather-sandals", "Leather Sandals", 14, "24", "Good", "Tampere", undefined, undefined, "2–3Y"),
  listing("Shoes", "winter-boots", "Lined Winter Boots", 18, "29", "Excellent", "Helsinki", "4.9", undefined, "4–5Y"),
  homeProduct("pink-1"),
  homeProduct("winter-1"),
  homeProduct("yellow-raincoat"),
  listing("Outerwear", "fleece-jacket", "Fleece Zip Jacket", 10, "98", "Used", "Espoo", "4.4", undefined, "2–3Y"),
  listing("Baby gear", "bath-toys-listing", "Bath Time Toy Set", 6, "One size", "Like new", "Vantaa", "4.6"),
  homeProduct("stroller"),
  listing("Baby gear", "sleeping-bag", "Baby Sleeping Bag", 18, "70 cm", "Very good", "Jyväskylä", undefined),
  listing("Baby gear", "high-chair", "Adjustable High Chair", 32, "One size", "Worn but loved", "Tampere", "4.7"),
  listing("Toys", "stacking-rings", "Wooden Stacking Rings", 9, "One size", "Like new", "Tampere", "4.8"),
  homeProduct("wooden-blocks"),
  listing("Toys", "wooden-train", "Wooden Train Set", 15, "One size", "Good", "Oulu", undefined),
  listing("Toys", "bath-duck-set", "Rubber Duck Bath Set", 5, "One size", "Excellent", "Turku", "4.4"),
  listing("Books", "picture-books", "Children's Picture Book Set", 10, "One size", "Used", "Tampere", "4.8"),
  listing("Books", "animal-storybook", "Animal Storybook", 6, "One size", "Like new", "Helsinki", "4.9"),
  listing("Books", "first-words-books", "First Words Board Books", 8, "One size", "Very good", "Espoo", "4.7"),
  listing("Books", "nature-storybook", "Little Nature Stories", 5, "One size", "Worn but loved", "Jyväskylä", "4.6"),
  listing("Puzzles", "wooden-animal-puzzle", "Wooden Animal Jigsaw", 12, "One size", "Like new", "Tampere", "4.9"),
  listing("Puzzles", "farm-piece-puzzle", "Farm Friends Large-Piece Puzzle", 9, "One size", "Good", "Espoo", "4.8"),
  listing("Puzzles", "rainbow-shape-puzzle", "Rainbow Shape Puzzle", 7, "One size", "Excellent", "Vantaa", "4.7"),
  listing("Puzzles", "space-jigsaw", "Space Adventure 48-Piece Puzzle", 6, "One size", "Used", "Helsinki", "4.6"),
  listing("Soft toys", "plush-bunny", "Plush Bunny Soft Toy", 12, "One size", "New with tags", "Tampere", "4.9", "/images/soft-toys.png"),
  listing("Soft toys", "classic-teddy", "Classic Teddy Bear", 10, "One size", "Very good", "Helsinki", "4.8"),
  listing("Soft toys", "soft-elephant", "Soft Elephant Plush", 8, "One size", "Worn but loved", "Espoo", "4.7"),
  listing("Soft toys", "dinosaur-plush", "Green Dinosaur Soft Toy", 7, "One size", "Like new", "Vantaa", "4.6"),
  listing("Outdoor", "toddler-backpack", "Toddler Daypack", 14, "One size", "Good", "Helsinki", "4.9"),
  homeProduct("scooter"),
  listing("Outdoor", "kids-rain-poncho", "Kids' Rain Poncho", 8, "104", "Excellent", "Turku", undefined, undefined, "3–4Y"),
  listing("Outdoor", "picnic-blanket", "Children's Picnic Blanket", 11, "One size", "Used", "Jyväskylä", "4.5"),
  listing("Furniture", "toddler-bookshelf", "Toddler Bookshelf", 25, "One size", "Like new", "Espoo", "4.8"),
  listing("Furniture", "wooden-step-stool", "Wooden Step Stool", 12, "One size", "Very good", "Tampere", "4.7"),
  listing("Furniture", "nursery-lamp", "Soft Glow Nursery Lamp", 9, "One size", "Worn but loved", "Vantaa", undefined),
  listing("Furniture", "toy-storage-basket", "Woven Toy Storage Basket", 15, "One size", "Like new", "Turku", "4.4"),
];

export const categoryPageDefinitions = [
  { slug: "clothing", title: "Clothing", category: "Clothing", image: "/images/products/pink-jacket.png" },
  { slug: "shoes", title: "Shoes", category: "Shoes", image: "/images/boots.png" },
  { slug: "outerwear", title: "Outerwear", category: "Outerwear", image: "/images/autumn.png" },
  { slug: "baby-gear", title: "Baby gear", category: "Baby gear", image: "/images/products/stroller.jpg" },
  { slug: "toys", title: "Toys", category: "Toys", image: "/images/products/wooden-blocks.png" },
  { slug: "books", title: "Books", category: "Books", image: "/images/books.png" },
  { slug: "puzzles", title: "Puzzles", category: "Puzzles", image: "/images/puzzles.png" },
  { slug: "soft-toys", title: "Soft toys", category: "Soft toys", image: "/images/soft-toys.png" },
  { slug: "outdoor", title: "Outdoor", category: "Outdoor", image: "/images/products/scooter.jpg" },
  { slug: "furniture", title: "Furniture", category: "Furniture", image: undefined },
] as const;

export function getCategoryPage(slug: string) {
  const definition = categoryPageDefinitions.find(category => category.slug === slug);
  if (!definition) return undefined;
  return {
    title: definition.title,
    products: categoryProducts.filter(product => product.category === definition.category),
  };
}

/** The size or age label for a product. Every page uses this, so the label always matches. */
export function productFitLabel({ fit, size }: Pick<Product, "fit" | "size">): string {
  return fit ?? (size === "One size" ? size : `Size ${size}`);
}

/** A shorter version for cards, such as "18+ mo" or "3–5 yrs", so it fits beside the condition. */
export function productTagLabel(product: Pick<Product, "fit" | "size">): string {
  return productFitLabel(product).replace(/ \(.*\)$/, "").replace(/ cm$/, "").replace(/ months$/, " mo").replace(/ years$/, " yrs");
}

/** Public path of a product's photo, or undefined when it has none (SafeImage then shows its fallback). */
export function productImageSrc(product: Pick<Product, "image">): string | undefined {
  if (!product.image) return undefined;
  return product.image.startsWith("/") ? product.image : `/images/products/${product.image}`;
}

// A Set removes the repeats of products shown on both the home page and a category page.
export const allProducts = [...new Set([...seasonalProducts, ...recentProducts, ...categoryProducts])];

export type Seller = {
  name: string;
  avatar: string;
  rating: string;
  reviewCount: number;
  verified: boolean;
  responseTime: string;
};

export type ItemDetails = {
  product: Product;
  description: string;
  sizeLabel: string;
  color?: string;
  pickup: string;
  seller?: Seller;
};

export function getItemDetails(id: string): ItemDetails | undefined {
  const product = allProducts.find(item => item.id === id);
  if (!product) return undefined;

  if (id === "hm-jumpsuit") {
    return {
      product,
      description: product.shortDescription ?? `${product.name}. Condition: ${product.condition}. ${productFitLabel(product)}.`,
      sizeLabel: "Size 92 (1.5-2Y)",
      color: product.color,
      pickup: "Pickup in Kaleva, Tampere",
      seller: { name: "Aisha", avatar: "/images/item/seller-aisha.png", rating: "4.9", reviewCount: 12, verified: true, responseTime: "Responds in 1 hr" },
    };
  }

  return {
    product,
    description: product.shortDescription ?? `${product.name}. Condition: ${product.condition}. ${productFitLabel(product)}.`,
    sizeLabel: productFitLabel(product),
    color: product.color,
    pickup: `Pickup in ${product.location}`,
  };
}
