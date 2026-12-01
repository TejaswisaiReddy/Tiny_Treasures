import HomeScreen from "@/components/home-screen";
import { parseFilters, readQuery, type SearchParams } from "@/lib/product-filters";

export default async function Home({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const filters = parseFilters(params);
  const query = readQuery(params);
  const searching = params.search === "1"; // The Search tab opens the home page with ?search=1.
  return <HomeScreen key={JSON.stringify([filters, query, searching])} initialFilters={filters} initialQuery={query} initialSearching={searching} />;
}
