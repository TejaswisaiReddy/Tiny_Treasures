import Image from "next/image";
import Link from "next/link";
import { SafeImage } from "@/components/safe-image";
import { productImageSrc, type Product } from "@/lib/products";
import { ColorSwatch } from "@/components/color-swatch";
import { ProductTags } from "@/components/product-tags";

export function ProductCard({ product, saved, onToggle, returnTo = "/" }: { product: Product; saved: boolean; onToggle: () => void; returnTo?: string }) {
  return (
    <article className="relative min-w-0">
      <Link href={`/items/${product.id}?from=${encodeURIComponent(returnTo)}`} aria-label={`View ${product.name}`} className="block rounded-xl">
      <div className="relative aspect-[184/192] overflow-hidden rounded-xl bg-gray-100">
        <SafeImage src={productImageSrc(product)} alt={product.name} fill sizes="(max-width: 430px) 46vw, 198px" />
      </div>
      <div className="space-y-1 py-2">
        <h3 className="title-two-lines text-base font-medium leading-[19px]">{product.name}</h3>
        <div className="flex items-center gap-2"><p className="text-base leading-[19px] text-brand">€{product.price.toFixed(2)}</p><ColorSwatch color={product.color} labelled /></div>
        <ProductTags product={product} />
        <div className="flex items-center gap-1 pt-1 text-gray-600">
          <Image src="/images/location.svg" alt="" width={8} height={10} className="shrink-0" />
          <span className="one-line text-sm">{product.location}</span>
          {product.rating && <><Image src="/images/star.png" alt="" width={8} height={10} className="shrink-0" /><span className="shrink-0 text-[10px]"><span className="sr-only">Seller rating </span>{product.rating}</span></>}
        </div>
      </div>
      </Link>
      <button type="button" aria-label={`${saved ? "Remove" : "Save"} ${product.name}${saved ? " from favorites" : " to favorites"}`} aria-pressed={saved} onClick={onToggle} className={`absolute right-3 top-3 flex size-11 items-center justify-center rounded-full shadow-sm transition-colors ${saved ? "bg-brand-200 ring-2 ring-brand" : "bg-white hover:bg-brand-50"}`}>
        <Image src="/images/heart.svg" alt="" width={18} height={18} />
      </button>
    </article>
  );
}
