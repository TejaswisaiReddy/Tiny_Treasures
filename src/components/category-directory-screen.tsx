"use client";

import Link from "next/link";
import { BottomNavigation } from "@/components/bottom-navigation";
import { SafeImage } from "@/components/safe-image";
import { categoryPageDefinitions, getCategoryPage } from "@/lib/products";
import { PageHeader } from "@/components/page-header";

export function CategoryDirectoryScreen() {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-[430px] bg-white shadow-sm">
      <PageHeader title="All categories" subtitle={`${categoryPageDefinitions.length} categories`} backHref="/" backLabel="Back to home" />
      <main className="grid grid-cols-2 gap-3 px-4 py-4 pb-[88px]">
        {categoryPageDefinitions.map(category => {
          const itemCount = getCategoryPage(category.slug)?.products.length ?? 0;
          return <Link key={category.slug} href={`/category/${category.slug}`} className="min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="relative aspect-[1.4] bg-gray-100">
              <SafeImage src={category.image} alt="" fill sizes="(max-width: 430px) 44vw, 190px" />
            </div>
            <div className="p-3">
              <h2 className="one-line font-medium text-ink">{category.title}</h2>
              <p className="mt-1 text-xs text-gray-500">{itemCount} items</p>
            </div>
          </Link>;
        })}
      </main>
      <BottomNavigation active="Search" onUnavailable={() => {}} />
    </div>
  );
}
