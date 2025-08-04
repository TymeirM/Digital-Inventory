import EditDeleteBrandForm from "@/app/ui/setup/edit-delete-brand-form";
import { fetchBrands, fetchTypes} from '@/app/lib/data'; 
import { auth } from '@/auth';
import {fetchItembyUserID, fetchUsersbyEmail,fetchTypebyBrand} from '@/app/lib/data';
import Link from "next/link";

interface PageProps {
  params: Promise<{brandName: string }>;
 
}


export default async function EditBrandTypePage({ params }: PageProps)
 {
 const { brandName } = await params;

  const brands = await fetchBrands();
  const decodebrandName = decodeURIComponent(brandName);
  const brand = brands.find((b) => b.name === decodebrandName);

  
   const session = await auth();
  
    const userArray =  await fetchUsersbyEmail(session?.user?.email);
    
    const userId = userArray[0].user_id;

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

  const brandTypes = await fetchTypebyBrand(brand.brand_id);
  const types = await fetchTypes()
  return (
    
    <main className="p-6">
            <h1 className="mb-4">
  <Link
    href="/navigation/setup/edit-delete-brand"
    className="inline-flex items-center rounded-md bg-gray-100 px-5 py-3 text-base font-semibold text-gray-700 shadow-sm hover:bg-gray-200 transition"
  >
    Edit and Delete Brand/Type
  </Link>
</h1>
        
      <EditDeleteBrandForm  brandTypes={brandTypes} types={types} brand={brand} userId={userId}/>
    </main>
  );
}