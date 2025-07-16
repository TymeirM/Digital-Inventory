import Form from "@/app/ui/setup/add-item-form";
import { fetchTypes, fetchBrands } from '@/app/lib/data'; ///NEED to make


export default async function Page()
{
    

    const types = await fetchTypes();
    const brands = await fetchBrands();
    
    return( <main>
            <Form types={types} brands={brands} />
        </main>)


}