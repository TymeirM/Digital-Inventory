import SelectBrandForm from "@/app/ui/setup/select-brand-form";
import { fetchBrands} from '@/app/lib/data'; 


export default async function Page()
{
    

    const brands = await fetchBrands();
    
    
    return( <main>
            <SelectBrandForm
  brands={brands}
  onSelect={(brandName) => router.push(`/navigation/setup/add-item/${brandName}`)}
/>
        </main>)


}