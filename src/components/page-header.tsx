import type { ReactNode } from "react";
import { BackArrow } from "@/components/back-arrow";

export const pageTitleClass = "navigation one-line text-xl leading-7 font-semibold text-brand";

type PageHeaderProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  backHref: string;
  backLabel?: string;
  /** Use "p" when the page already has its own h1. */
  titleAs?: "h1" | "p";
  /** Buttons on the right. */
  children?: ReactNode;
};

/** Back arrow on the left, purple title in the centre, optional buttons on the right. */
export function PageHeader({ title, subtitle, backHref, backLabel, titleAs: Title = "h1", children }: PageHeaderProps) {
  return (
    <header className="sticky top-0 z-30 grid h-16 shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-gray-200 bg-white px-3">
      <BackArrow href={backHref} label={backLabel} />
      <div className="min-w-0 text-center">
        <Title className={pageTitleClass}>{title}</Title>
        {subtitle && <p className="one-line text-xs text-gray-600">{subtitle}</p>}
      </div>
      <div className="flex justify-end">{children}</div>
    </header>
  );
}
