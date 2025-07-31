import AddBrandTypeForm from "@/app/ui/setup/add-brand-type-form";
import { fetchBrands, fetchTypes} from '@/app/lib/data'; 
import { auth } from '@/auth';
import {fetchItembyUserID, fetchUsersbyEmail} from '@/app/lib/data';


export default async function AddBrandTypePage()
 {
  const session = await auth();

  const userArray =  await fetchUsersbyEmail(session?.user?.email);
  
  const userId = userArray[0].user_id;
  
  const types = await fetchTypes();

  const brands = await fetchBrands()
  return (
    <main className="p-6">
      <h1 className="text-xl font-bold mb-4">Add Brand/Type</h1>
      <AddBrandTypeForm  types={types} brands={brands} userId={userId}/>
    </main>
  );
}



