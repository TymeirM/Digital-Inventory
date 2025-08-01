import SearchWithFilter from "@/app/ui/search";
import { fetchItems, fetchFilters } from "@/app/lib/data";
import SearchResultsWithReport from "@/app/ui/report/search-results-with-report";

interface PageProps {
  searchParams?: Promise<{ query?: string }>
}



export default async function ReportPage({ searchParams }: PageProps) {
  const params = searchParams ? await searchParams : {};
  const query = params.query || "";
  const items = await fetchItems({ query });
  const filters = await fetchFilters();

  return (
    <div className="flex justify-center items-center w-full">
      <div className="w-full max-w-md">
        {/* Title */}
        <h1 className="text-xl font-semibold text-gray-800 mb-2"> Report</h1>

        <SearchWithFilter filters={filters} />

        {query === "" ? (
          <p className="mt-6 text-center text-gray-500"></p>
        ) : items.length === 0 ? (
          <p className="mt-6 text-center text-gray-500">
            No items found for "{query}".
          </p>
        ) : (
          <SearchResultsWithReport items={items} query={query} />
        )}
      </div>
    </div>
  );
}

