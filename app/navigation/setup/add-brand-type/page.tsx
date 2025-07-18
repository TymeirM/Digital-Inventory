import AddBrandTypeForm from "@/app/ui/setup/add-brand-type-form";
import { fetchTypes} from '@/app/lib/data'; 

const types = await fetchTypes();
export default function AddBrandTypePage()
 {
  return (
    <main className="p-6">
      <h1 className="text-xl font-bold mb-4">Add Brand/Type</h1>
      <AddBrandTypeForm  types={types}/>
    </main>
  );
}



