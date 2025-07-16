import Form from "@/app/ui/setup/add-item-form";
import { fetchTypes, fetchBrands, fetchUsers, fetchLocation } from '@/app/lib/data'; 


export default async function Page()
{
    

    const types = await fetchTypes();
    const brands = await fetchBrands();
    const users = await fetchUsers();
    const locations = await fetchLocation();
    
    return( <main>
            <Form types={types} brands={brands} users={users} locations={locations} />
        </main>)


}