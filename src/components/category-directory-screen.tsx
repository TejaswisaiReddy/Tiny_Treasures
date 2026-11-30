"use client";

import Image from "next/image";
import Link from "next/link";
import { BottomNavigation } from "@/components/bottom-navigation";
import { SafeImage } from "@/components/safe-image";
import { categoryPageDefinitions, getCategoryPage } from "@/lib/products";

export function CategoryDirectoryScreen() {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-[430px] bg-white shadow-sm">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-gray-200 bg-white px-3">
        <Link href="/" aria-label="Back to home" className="flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-gray-50">
          <Image src="/images/back.svg" alt="" width={18} height={18} />
        </Link>
        <div>
          <h1 className="text-lg font-medium text-ink">All categories</h1>
          <p className="text-xs text-gray-500">{categoryPageDefinitions.length} categories</p>
        </div>
      </header>
      <main className="grid grid-cols-2 gap-3 px-4 py-4 pb-[88px]">
        {categoryPageDefinitions.map(category => {
          const itemCount = getCategoryPage(category.slug)?.products.length ?? 0;
          return <Link key={category.slug} href={`/category/${category.slug}`} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="relative aspect-[1.4] bg-gray-100">
              <SafeImage src={category.image} alt="" fill sizes="(max-width: 430px) 44vw, 190px" />
            </div>
            <div className="p-3">
              <h2 className="font-medium text-ink">{category.title}</h2>
              <p className="mt-1 text-xs text-gray-500">{itemCount} items</p>
            </div>
          </Link>;
        })}
      </main>
      <BottomNavigation active="Search" onUnavailable={() => {}} />
    </div>
  );
}
