import Form from "@/app/ui/setup/add-item-form";
import { fetchTypes, fetchBrands, fetchUsers, fetchLocation } from '@/app/lib/data'; 


export default async function Page()
{
    

    const brands = await fetchBrands();
    
    
    return( <main>
            <Form brands={brands} />
        </main>)


}