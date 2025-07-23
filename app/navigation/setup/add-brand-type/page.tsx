import AddBrandTypeForm from "@/app/ui/setup/add-brand-type-form";
import { fetchTypes} from '@/app/lib/data'; 


export default async function AddBrandTypePage()
 {
  const types = await fetchTypes();
  return (
    <main className="p-6">
      <h1 className="text-xl font-bold mb-4">Add Brand/Type</h1>
      <AddBrandTypeForm  types={types}/>
    </main>
  );
}



