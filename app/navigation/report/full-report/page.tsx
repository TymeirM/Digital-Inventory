
import Report from "@/app/ui/report/generate-report";
import { fetchItems,fetchItemById } from "@/app/lib/data";


interface PageProps {
  searchParams?: Promise<{ query?: string }>
}


export default async function FullReportPage({ searchParams }:PageProps) {
    const params = searchParams ? await searchParams : {};
    const query = params.query || "";
    const itemsSummary = await fetchItems({ query });

    // Fetch full details for all items in parallel
    const detailedItems = await Promise.all(
    itemsSummary.map(item => fetchItemById(item.item_id))
  );
  
  // Flatten the result if fetchItemById returns an array
  const fullItems = detailedItems.flat();

    return <Report items={fullItems} />;
  }