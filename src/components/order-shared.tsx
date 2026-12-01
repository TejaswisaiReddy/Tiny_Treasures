import Link from "next/link";
import { SafeImage } from "@/components/safe-image";
import { productFitLabel, productImageSrc } from "@/lib/products";
import { PageHeader } from "@/components/page-header";
import { OrderIcon } from "@/components/order-icon";
import { formatCartPrice } from "@/lib/cart";
import type { OrderItem } from "@/lib/order-preview";

export function OrderHeader({ confirmation = false }: { confirmation?: boolean }) {
  return (
    <PageHeader title={confirmation ? "Tiny Treasures" : "Track Order"} titleAs={confirmation ? "p" : "h1"} backHref={confirmation ? "/checkout" : "/order-confirmation"} backLabel={confirmation ? "Back to checkout" : "Back to order confirmation"}>
      <Link href="/" aria-label="Close and continue shopping" className="flex size-11 items-center justify-center rounded-full text-brand hover:bg-brand-50"><OrderIcon name="close" /></Link>
    </PageHeader>
  );
}

export function OrderItemCard({ item, compact = false }: { item: OrderItem; compact?: boolean }) {
  const { product, quantity } = item;
  return (
    <Link href={`/items/${product.id}`} className={`flex min-w-0 items-center gap-3 rounded-xl ${compact ? "py-2" : "border border-gray-100 p-3 hover:border-filter-border"}`}>
      <SafeImage src={productImageSrc(product)} alt={product.name} width={compact ? 48 : 64} height={compact ? 48 : 64} className={`${compact ? "size-12" : "size-16"} rounded-lg bg-gray-100`} />
      <div className="min-w-0 flex-1">
        <p className="title-two-lines text-sm font-medium leading-5">{product.name}</p>
        <p className="mt-0.5 text-xs leading-4 text-gray-600">{productFitLabel(product)} · Qty: {quantity}</p>
      </div>
      {!compact && <p className="shrink-0 text-sm font-medium text-brand">{formatCartPrice(Math.round(product.price * 100) * quantity)}</p>}
    </Link>
  );
}
