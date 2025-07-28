import { fetchItemById } from "@/app/lib/data";
import EditFormToggle from "./Edit-Form-Toggle";

interface PageProps {
  params: { itemId: any };
}

export default async function Page()
{
    

    const brands = await fetchBrands();
    
    
    return( <main>
            <SelectBrandForm brands={brands} />
        </main>)


}