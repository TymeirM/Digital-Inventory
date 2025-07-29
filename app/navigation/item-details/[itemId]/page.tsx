// app/navigation/item-details/[itemId]/page.tsx
import { fetchBrands, fetchItemById } from "@/app/lib/data";
import ItemDetailDisplay from "@/app/ui/item-details/item-detail-display";

export default async function Page({ params }: { params: { itemId: any } }) {
  const itemArray = await fetchItemById(params.itemId);
  const item = itemArray[0]
  const brands = await fetchBrands();

  return (
      <ItemDetailDisplay item={item} brands={brands}/>
  );
}