import AddItemForm from "@/app/ui/setup/add-item-form";
import { fetchBrands, fetchTypebyBrand, fetchUsers, fetchLocation,fetchUsersbyEmail } from "@/app/lib/data";
import { auth } from '@/auth';
import Link from "next/link"; 


interface PageProps {
  params: Promise<{brandName: string }>;
 
}

export default async function AddItemWithBrand({ params }: PageProps) {

  const { brandName } = await params;

  const brands = await fetchBrands();
  const decodebrandName = decodeURIComponent(brandName);
  const brand = brands.find((b) => b.name === decodebrandName);

  if (!brand) {
    return (
      <div className="p-6 text-center text-grey-400 text-lg font-semibold">
         Brand "{decodebrandName}" does not exist.
        <div className="mt-6">
          <Link
            href="/navigation/setup/add-item"
            className="inline-block px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
          >
            ← Back to Select Brand
          </Link>
        </div>
      </div>
    );
  }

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
