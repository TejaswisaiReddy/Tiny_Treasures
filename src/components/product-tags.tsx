import { ConditionPill } from "@/components/condition-pill";
import { productTagLabel, type Product } from "@/lib/products";

/** Size (or age) and condition side by side in one row, the same on every card. */
export function ProductTags({ product }: { product: Product }) {
  return (
    <div className="flex h-6 min-w-0 items-center gap-1">
      <span className="one-line flex-initial rounded-full border border-[#0FD0FC]/40 bg-[#0FD0FC]/10 px-1.5 font-sans text-[11px] leading-[22px] font-medium text-ink">{productTagLabel(product)}</span>
      <span className="flex shrink-0"><ConditionPill condition={product.condition} /></span>
    </div>
  );
}
