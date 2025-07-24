import AddItemForm from "@/app/ui/setup/add-item-form";
import { fetchBrands, fetchTypebyBrand, fetchUsers, fetchLocation } from "@/app/lib/data";

interface PageProps {
  params: { brandName: string };
}

export default async function AddItemWithBrand({ params }: PageProps) {
  const brands = await fetchBrands();
  const brandName = decodeURIComponent(params.brandName);
  const brand = brands.find((b) => b.name === brandName);

  if (!brand) throw new Error("Brand not found");

  const types = await fetchTypebyBrand(brand.brand_id);
  const users = await fetchUsers();
  const locations = await fetchLocation();

  return (
    <div className="p-4">
      <AddItemForm brand={brand} types={types} users={users} locations={locations} />
    </div>
  );
}