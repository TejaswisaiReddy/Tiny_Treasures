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
  condition: string;
  location: string;
  rating?: string;
  shortDescription?: string;
};

// Temporary sample listings. A database will supply these in a later step.
export const seasonalProducts: Product[] = [
  { id: "pink-1", name: "Pink Hooded Puffer Jacket", price: 24, image: "pink-jacket.png", category: "Outerwear", size: "110", ageGroup: "4–5Y", condition: "Good", location: "Tampere", rating: "4.8", shortDescription: "Warm pink padded coat with a hood and dark star-print lining." },
  { id: "winter-1", name: "Orange and Yellow Winter Snowsuit", price: 28, image: "winter-jacket.png", category: "Outerwear", size: "92", ageGroup: "1–2Y", condition: "Good", location: "Turku", rating: "4.6", shortDescription: "Bright mustard-and-orange hooded winter snowsuit with warm quilted panels." },
];
export const recentProducts: Product[] = [
  { id: "hm-jumpsuit", name: "Navy Baby Jumpsuit", price: 12, image: "jumpsuit.png", category: "Clothing", size: "92", ageGroup: "1–2Y", condition: "Good", location: "Helsinki", rating: "4.9", shortDescription: "Dark navy long-sleeve one-piece with a button front and full-length legs." },
  { id: "scooter", name: "Scooter", price: 18, image: "scooter.jpg", category: "Outdoor", size: "One size", condition: "Good", location: "Oulu", rating: "4.8", shortDescription: "Green three-wheel kick scooter with a wide deck and child-size hand grips." },
  { id: "stroller", name: "ABC Stroller", price: 30, image: "stroller.jpg", category: "Baby gear", size: "One size", condition: "Good", location: "Espoo", rating: "4.7", shortDescription: "Navy stroller with a red canopy, safety harness and under-seat basket." },
  { id: "white-frock", name: "White Party Dress", price: 18, image: "white-frock.jpg", category: "Clothing", size: "110", ageGroup: "4–5Y", condition: "Like new", location: "Jyväskylä", rating: "4.8", shortDescription: "White sleeveless party dress with a gathered tulle skirt." },
  { id: "wooden-blocks", name: "Wooden Alphabet Blocks", price: 8, image: "wooden-blocks.png", category: "Toys", size: "One size", condition: "Like new", location: "Vantaa", rating: "4.5", shortDescription: "Muted wooden alphabet and play blocks for early learning." },
  { id: "yellow-raincoat", name: "Yellow Raincoat", price: 15, image: "yellow-raincoat.png", category: "Outerwear", size: "104", ageGroup: "3–4Y", condition: "Good", location: "Turku", rating: "4.6", shortDescription: "Bright yellow hooded raincoat with a snap front and roomy patch pockets." },
];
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
): Product => ({ category, id, name, price, size, condition, location, rating, image, ageGroup });

// TODO: Add photos for sample listings without an image; SafeImage displays its fallback until then.
export const categoryProducts: Product[] = [
  listing("Clothing", "linen-romper", "Linen Summer Romper", 14, "86", "Like new", "Helsinki", "4.8", "jumpsuit.png", "1–2Y"),
  listing("Clothing", "striped-cotton-tee", "Striped Cotton T-shirt", 6, "98", "Good", "Espoo", "4.5", undefined, "2–3Y"),
  listing("Clothing", "denim-overalls", "Soft Denim Overalls", 16, "104", "Very good", "Turku", undefined, undefined, "3–4Y"),
  listing("Clothing", "party-dress-listing", "Floral Party Dress", 12, "116", "Good", "Oulu", "4.7", undefined, "5–6Y"),
  listing("Shoes", "rain-boots-listing", "Kids' Rain Boots", 11, "25", "Good", "Vantaa", "4.7", "/images/boots.png", "2–3Y"),
  listing("Shoes", "canvas-sneakers", "Canvas Sneakers", 9, "27", "Very good", "Jyväskylä", "4.6", undefined, "3–4Y"),
  listing("Shoes", "leather-sandals", "Leather Sandals", 14, "24", "Like new", "Tampere", undefined, undefined, "2–3Y"),
  listing("Shoes", "winter-boots", "Lined Winter Boots", 18, "29", "Good", "Helsinki", "4.9", undefined, "4–5Y"),
  listing("Outerwear", "pink-jacket-listing", "Pink Hooded Puffer Jacket", 24, "110", "Good", "Tampere", "4.8", "pink-jacket.png", "4–5Y"),
  listing("Outerwear", "winter-snowsuit-listing", "Winter Snowsuit", 28, "92", "Good", "Turku", "4.6", "winter-jacket.png", "1–2Y"),
  listing("Outerwear", "yellow-raincoat-listing", "Yellow Raincoat", 15, "104", "Very good", "Oulu", undefined, "yellow-raincoat.png", "3–4Y"),
  listing("Outerwear", "fleece-jacket", "Fleece Zip Jacket", 10, "98", "Good", "Espoo", "4.4", undefined, "2–3Y"),
  listing("Baby gear", "bath-toys-listing", "Bath Time Toy Set", 6, "One size", "Good", "Vantaa", "4.6"),
  listing("Baby gear", "stroller-listing", "Compact Travel Stroller", 85, "One size", "Very good", "Helsinki", "4.9", "stroller.jpg"),
  listing("Baby gear", "sleeping-bag", "Baby Sleeping Bag", 18, "70 cm", "Like new", "Jyväskylä", undefined),
  listing("Baby gear", "high-chair", "Adjustable High Chair", 32, "One size", "Good", "Tampere", "4.7"),
  listing("Toys", "stacking-rings", "Wooden Stacking Rings", 9, "One size", "Good", "Tampere", "4.8"),
  listing("Toys", "alphabet-blocks", "Wooden Alphabet Blocks", 8, "One size", "Like new", "Vantaa", "4.5", "wooden-blocks.png"),
  listing("Toys", "wooden-train", "Wooden Train Set", 15, "One size", "Very good", "Oulu", undefined),
  listing("Toys", "bath-duck-set", "Rubber Duck Bath Set", 5, "One size", "Good", "Turku", "4.4"),
  listing("Books", "picture-books", "Children's Picture Book Set", 10, "One size", "Good", "Tampere", "4.8"),
  listing("Books", "animal-storybook", "Animal Storybook", 6, "One size", "Like new", "Helsinki", "4.9"),
  listing("Books", "first-words-books", "First Words Board Books", 8, "One size", "Good", "Espoo", "4.7"),
  listing("Books", "nature-storybook", "Little Nature Stories", 5, "One size", "Fair", "Jyväskylä", "4.6"),
  listing("Puzzles", "wooden-animal-puzzle", "Wooden Animal Jigsaw", 12, "One size", "Good", "Tampere", "4.9"),
  listing("Puzzles", "farm-piece-puzzle", "Farm Friends Large-Piece Puzzle", 9, "One size", "Like new", "Espoo", "4.8"),
  listing("Puzzles", "rainbow-shape-puzzle", "Rainbow Shape Puzzle", 7, "One size", "Good", "Vantaa", "4.7"),
  listing("Puzzles", "space-jigsaw", "Space Adventure 48-Piece Puzzle", 6, "One size", "Fair", "Helsinki", "4.6"),
  listing("Soft toys", "plush-bunny", "Plush Bunny Soft Toy", 12, "One size", "Like new", "Tampere", "4.9"),
  listing("Soft toys", "classic-teddy", "Classic Teddy Bear", 10, "One size", "Good", "Helsinki", "4.8"),
  listing("Soft toys", "soft-elephant", "Soft Elephant Plush", 8, "One size", "Good", "Espoo", "4.7"),
  listing("Soft toys", "dinosaur-plush", "Green Dinosaur Soft Toy", 7, "One size", "Fair", "Vantaa", "4.6"),
  listing("Outdoor", "toddler-backpack", "Toddler Daypack", 14, "One size", "Like new", "Helsinki", "4.9"),
  listing("Outdoor", "three-wheel-scooter", "Three-Wheel Scooter", 18, "One size", "Good", "Oulu", "4.8", "scooter.jpg"),
  listing("Outdoor", "kids-rain-poncho", "Kids' Rain Poncho", 8, "104", "Good", "Turku", undefined, undefined, "3–4Y"),
  listing("Outdoor", "picnic-blanket", "Children's Picnic Blanket", 11, "One size", "Very good", "Jyväskylä", "4.5"),
  listing("Furniture", "toddler-bookshelf", "Toddler Bookshelf", 25, "One size", "Good", "Espoo", "4.8"),
  listing("Furniture", "wooden-step-stool", "Wooden Step Stool", 12, "One size", "Very good", "Tampere", "4.7"),
  listing("Furniture", "nursery-lamp", "Soft Glow Nursery Lamp", 9, "One size", "Like new", "Vantaa", undefined),
  listing("Furniture", "toy-storage-basket", "Woven Toy Storage Basket", 15, "One size", "Good", "Turku", "4.4"),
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

/** Public path of a product's photo, or undefined when it has none (SafeImage then shows its fallback). */
export function productImageSrc(product: Pick<Product, "image">): string | undefined {
  if (!product.image) return undefined;
  return product.image.startsWith("/") ? product.image : `/images/products/${product.image}`;
}

export const allProducts = [...seasonalProducts, ...recentProducts, ...categoryProducts];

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
      description: product.shortDescription ?? `${product.name} in ${product.condition.toLowerCase()} condition, size ${product.size}.`,
      sizeLabel: "Size 92 (1.5-2Y)",
      color: "Navy",
      pickup: "Pickup in Kaleva, Tampere",
      seller: { name: "Aisha", avatar: "/images/item/seller-aisha.png", rating: "4.9", reviewCount: 12, verified: true, responseTime: "Responds in 1 hr" },
    };
  }

  return {
    product,
    description: product.shortDescription ?? `${product.name} in ${product.condition.toLowerCase()} condition, size ${product.size}.`,
    sizeLabel: `Size ${product.size}`,
    pickup: `Pickup in ${product.location}`,
  };
}
