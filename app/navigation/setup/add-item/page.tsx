import Form from "@/app/ui/setup/add-item-form";
import { fetchTypes } from '@/app/lib/data'; ///NEED to make


export default async function Page()
{
    

    const types = await fetchTypes();
    return( <main>
            <Form types={types} />
        </main>)


}