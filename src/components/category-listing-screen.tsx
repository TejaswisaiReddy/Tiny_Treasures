"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { BottomNavigation } from "@/components/bottom-navigation";
import { EmptyState } from "@/components/empty-state";
import { useFavorites } from "@/components/favorites-provider";
import { SafeImage } from "@/components/safe-image";
import { productImageSrc, type Product } from "@/lib/products";

type SortOrder = "newest" | "price-low" | "price-high";
type PriceRange = "all" | "under-10" | "10-20" | "20-30" | "30-plus";
type FilterKind = "sort" | "size" | "condition" | "price" | "location";

const sortOptions: { label: string; value: SortOrder }[] = [
  { label: "Newest", value: "newest" },
  { label: "Price low→high", value: "price-low" },
  { label: "Price high→low", value: "price-high" },
];
const priceOptions: { label: string; value: PriceRange }[] = [
  { label: "Any price", value: "all" },
  { label: "Under €10", value: "under-10" },
  { label: "€10–20", value: "10-20" },
  { label: "€20–30", value: "20-30" },
  { label: "€30+", value: "30-plus" },
];
const filterTitles: Record<FilterKind, string> = {
  sort: "Sort by",
  size: "Choose a size",
  condition: "Choose a condition",
  price: "Choose a price range",
  location: "Choose a location",
};

function isSortOrder(value: string): value is SortOrder {
  return value === "newest" || value === "price-low" || value === "price-high";
}

function CategoryProductCard({ product, saved, onToggle, slug }: { product: Product; saved: boolean; onToggle: () => void; slug: string }) {
  return <article className="relative min-w-0">
    <Link href={`/items/${product.id}?from=${encodeURIComponent(`/category/${slug}`)}`} aria-label={`View ${product.name}`} className="block rounded-xl">
      <div className="relative aspect-[184/192] overflow-hidden rounded-xl bg-stone-100">
        <SafeImage src={productImageSrc(product)} alt={product.name} fill sizes="(max-width: 430px) 46vw, 198px" />
      </div>
      <div className="space-y-1 p-2">
        <p className="text-base font-bold leading-[19px] text-brand">€{product.price.toFixed(2)}</p>
        <h2 className="line-clamp-2 text-base font-medium leading-[19px]">{product.name}</h2>
        <p className="truncate pt-1 text-xs text-gray-600">
          {product.size === "One size" ? product.size : `Size ${product.size}`} <span aria-hidden="true">·</span> {product.condition}
        </p>
        <div className="flex items-center gap-1 pt-1 text-gray-600">
          <Image src="/images/location.svg" alt="" width={8} height={10} />
          <span className="truncate text-xs">{product.location}</span>
          {product.rating && <><Image src="/images/star.png" alt="" width={8} height={10} /><span className="text-[10px]"><span className="sr-only">Seller rating </span>{product.rating}</span></>}
        </div>
      </div>
    </Link>
    <button type="button" aria-label={`${saved ? "Remove" : "Save"} ${product.name}${saved ? " from favorites" : " to favorites"}`} aria-pressed={saved} onClick={onToggle} className={`absolute right-3 top-3 flex size-11 items-center justify-center rounded-full shadow-sm transition-colors ${saved ? "bg-fuchsia-200 ring-2 ring-brand" : "bg-white hover:bg-fuchsia-50"}`}>
      <Image src="/images/heart.svg" alt="" width={18} height={18} />
    </button>
  </article>;
}

export function CategoryListingScreen({ title, slug, products }: { title: string; slug: string; products: Product[] }) {
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [sort, setSort] = useState<SortOrder>("newest");
  const [size, setSize] = useState("");
  const [condition, setCondition] = useState("");
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [location, setLocation] = useState("");
  const [activeSheet, setActiveSheet] = useState<FilterKind | null>(null);
  const { favorites, toggleFavorite } = useFavorites();
  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const result = products.filter(product => {
      const matchesQuery = `${product.name} ${product.size} ${product.ageGroup ?? ""} ${product.location}`.toLowerCase().includes(normalizedQuery);
      const matchesPrice = priceRange === "all" ||
        (priceRange === "under-10" && product.price < 10) ||
        (priceRange === "10-20" && product.price >= 10 && product.price < 20) ||
        (priceRange === "20-30" && product.price >= 20 && product.price < 30) ||
        (priceRange === "30-plus" && product.price >= 30);
      return matchesQuery &&
        (!size || product.size === size) &&
        (!condition || product.condition === condition) &&
        matchesPrice &&
        (!location || product.location === location);
    });
    if (sort === "price-low") return result.sort((first, second) => first.price - second.price);
    if (sort === "price-high") return result.sort((first, second) => second.price - first.price);
    return result;
  }, [products, query, sort, size, condition, priceRange, location]);

  const filterOptions = {
    size: [...new Set(products.map(product => product.size))].sort(),
    condition: [...new Set(products.map(product => product.condition))].sort(),
    location: [...new Set(products.map(product => product.location))].sort(),
  };
  const selectedValues: Record<FilterKind, string> = {
    sort,
    size,
    condition,
    price: priceRange,
    location,
  };
  const chipOptions: { kind: FilterKind; label: string; active: boolean }[] = [
    { kind: "sort", label: "Sort", active: sort !== "newest" },
    { kind: "size", label: "Size", active: Boolean(size) },
    { kind: "condition", label: "Condition", active: Boolean(condition) },
    { kind: "price", label: "Price", active: priceRange !== "all" },
    { kind: "location", label: "Location", active: Boolean(location) },
  ];

  function optionsFor(kind: FilterKind) {
    if (kind === "sort") return sortOptions;
    if (kind === "price") return priceOptions;
    const options = filterOptions[kind];
    return [{ label: kind === "size" ? "Any size" : kind === "condition" ? "Any condition" : "Any location", value: "" }, ...options.map(value => ({ label: value, value }))];
  }

  function selectOption(value: string) {
    const priceOption = priceOptions.find(option => option.value === value);
    if (activeSheet === "sort" && isSortOrder(value)) setSort(value);
    if (activeSheet === "size") setSize(value);
    if (activeSheet === "condition") setCondition(value);
    if (activeSheet === "price" && priceOption) setPriceRange(priceOption.value);
    if (activeSheet === "location") setLocation(value);
    setActiveSheet(null);
  }

  return (
    <div className="mx-auto min-h-dvh w-full max-w-[430px] bg-white shadow-sm">
      <div className="sticky top-0 z-30 border-b border-gray-100 bg-white">
        <header className="flex h-16 items-center gap-3 px-3">
          <Link href="/" aria-label="Back to home" className="flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-gray-50">
            <Image src="/images/back.svg" alt="" width={18} height={18} />
          </Link>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-medium text-ink">{title}</h1>
            <p className="text-xs text-gray-500">{visibleProducts.length} {visibleProducts.length === 1 ? "item" : "items"}</p>
          </div>
          <button type="button" aria-label="Search this category" aria-expanded={searchOpen} onClick={() => setSearchOpen(open => !open)} className="flex size-11 items-center justify-center rounded-full hover:bg-gray-50">
            <Image src="/images/nav-search.svg" alt="" width={20} height={20} />
          </button>
        </header>
        {searchOpen && <div role="search" className="px-4 pb-3">
          <label className="relative block">
            <span className="sr-only">Search in {title}</span>
            <Image src="/images/search.svg" alt="" width={18} height={18} className="absolute top-1/2 left-3 -translate-y-1/2" />
            <input autoFocus type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search items" className="h-11 w-full rounded-xl bg-gray-100 pr-3 pl-10 text-sm outline-none focus:ring-2 focus:ring-brand" />
          </label>
        </div>}
        <div aria-label="Filter listings" className="category-scroll flex gap-2 overflow-x-auto px-3 pb-3">
          {chipOptions.map(chip => <button key={chip.kind} type="button" onClick={() => setActiveSheet(chip.kind)} aria-label={`${chip.label}${chip.active ? " filter selected" : ""}`} className={`flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm ${chip.active ? "border-brand bg-fuchsia-50 text-brand" : "border-gray-200 bg-white text-ink"}`}>
            {chip.label}
            {chip.active && <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />}
          </button>)}
        </div>
      </div>

      <main className="grid grid-cols-2 gap-x-3 gap-y-4 px-4 pt-3 pb-[88px]" aria-label={`${title} listings`}>
        {visibleProducts.length
          ? visibleProducts.map(product => <CategoryProductCard key={product.id} product={product} slug={slug} saved={favorites.includes(product.id)} onToggle={() => toggleFavorite(product.id)} />)
          : <div className="col-span-2"><EmptyState title={query || size || condition || location || priceRange !== "all" ? "No items found" : "No items yet"} message="Try changing your search or filters." /></div>}
      </main>

      <BottomNavigation active="Search" onUnavailable={() => {}} />

      {activeSheet && <>
        <button type="button" aria-label="Close filters" onClick={() => setActiveSheet(null)} className="fixed inset-0 z-40 bg-black/30" />
        <section role="dialog" aria-modal="true" aria-labelledby="filter-sheet-title" className="fixed bottom-0 left-1/2 z-50 w-full max-w-[430px] -translate-x-1/2 rounded-t-2xl bg-white px-4 pt-4 pb-[calc(88px+env(safe-area-inset-bottom))] shadow-xl">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="filter-sheet-title" className="text-lg font-medium">{filterTitles[activeSheet]}</h2>
            <button type="button" aria-label="Close filters" onClick={() => setActiveSheet(null)} className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100">
              <Image src="/images/sell/close.svg" alt="" width={18} height={18} />
            </button>
          </div>
          <div className="max-h-[55dvh] overflow-y-auto">
            {optionsFor(activeSheet).map(option => {
              const selected = selectedValues[activeSheet] === option.value;
              return <button key={option.value || "any"} type="button" aria-pressed={selected} onClick={() => selectOption(option.value)} className="flex min-h-12 w-full items-center justify-between border-b border-gray-100 px-2 text-left text-sm hover:bg-fuchsia-50">
                <span>{option.label}</span>
                {selected && <span aria-label="Selected" className="text-lg font-semibold text-brand">✓</span>}
              </button>;
            })}
          </div>
        </section>
      </>}
    </div>
  );
}
