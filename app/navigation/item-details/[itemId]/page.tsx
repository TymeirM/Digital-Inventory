// app/navigation/item-details/[itemId]/page.tsx
import { fetchBrands, fetchItemById,fetchUsersbyEmail } from "@/app/lib/data";
import ItemDetailDisplay from "@/app/ui/item-details/item-detail-display";
import {auth} from "@/auth"

export default async function Page({ params }: { params: { itemId: any } }) {
  const itemArray = await fetchItemById(params.itemId);
  const item = itemArray[0]
  const brands = await fetchBrands();

  const session = await auth();
  
  const userArray =  await fetchUsersbyEmail(session?.user?.email);

  const userpermission = userArray[0].permissions
  const userId = userArray[0].user_id
    

  return (
      <ItemDetailDisplay item={item} brands={brands} userpermission={userpermission} userId={userId}/>
  );
}