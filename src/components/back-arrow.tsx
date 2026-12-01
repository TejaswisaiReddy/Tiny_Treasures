import Link from "next/link";

// The arrow is drawn inline so it takes its purple from text-brand.
export function BackArrow({ href, label = "Back", onClick }: { href: string; label?: string; onClick?: () => void }) {
  return (
    <Link href={href} aria-label={label} onClick={onClick} className="flex size-11 shrink-0 items-center justify-center rounded-full text-brand hover:bg-brand-50">
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-[18px]" fill="currentColor"><path d="M3.825 9L9.425 14.6L8 16L0 8L8 0L9.425 1.4L3.825 7H16V9H3.825Z" /></svg>
    </Link>
  );
}
