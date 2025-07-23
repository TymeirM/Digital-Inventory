import { fetchItemById } from "@/app/lib/data";

interface PageProps{
    params: {itemId: any };
}
export default async function Page({params}: PageProps)
{
    const itemArrary = await fetchItemById(params.itemId);
    const item = itemArrary[0];
    
    return(
    <div key={item.item_id} className="border p-4 rounded-md shadow">
                <p><strong>Brand: </strong>{item.name[0]}</p>
                <p><strong>Type: </strong>{item.name[1]}</p>
                <p><strong>SN: </strong>{item.serial_number}</p>
                <p><strong>Description: </strong>{item.description}</p>
                <p><strong>Asset Tag: </strong>{item.asset_tag}</p>
                <p><strong>Assigned To: </strong>{item.first_name} {item.last_name}</p>
                <p><strong>Location: </strong>{item.address} {item.building} {item.room} {item.shelf}</p>
            </div>

    );
}