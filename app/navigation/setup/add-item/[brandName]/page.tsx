import AddItemForm from "@/app/ui/setup/add-item-form";
import { fetchBrands, fetchTypebyBrand, fetchUsers, fetchLocation,fetchUsersbyEmail } from "@/app/lib/data";
import { auth } from '@/auth';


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

   const session = await auth();
  
    const userArray =  await fetchUsersbyEmail(session?.user?.email);
    
    const userId = userArray[0].user_id;

  return (
    <div className="p-4">
      <AddItemForm brand={brand} types={types} users={users} locations={locations} userId={userId} />
    </div>
  );
}