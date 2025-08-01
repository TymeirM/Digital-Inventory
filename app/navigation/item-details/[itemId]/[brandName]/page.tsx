import { fetchBrands, fetchItemById, fetchLocation, fetchTypebyBrand, fetchTypes, fetchUsers,fetchUsersbyEmail } from "@/app/lib/data";
import EditFormToggle from "@/app/ui/item-details/Edit-Form-Toggle"
import { auth } from '@/auth';


interface PageProps {
  params: Promise<{ itemId: number; brandName: string }>;
 
}

export default async function Page({ params }: PageProps) {
  const { itemId, brandName } = await params;

  const itemArray = await fetchItemById(itemId);
  const users = await fetchUsers()
  const locations = await fetchLocation()
  const item = itemArray[0];

  const brands = await fetchBrands();
  const decodedbrandName = decodeURIComponent(brandName);
  const brand = brands.find((b) => b.name === decodedbrandName);

  const types = await fetchTypebyBrand(brand.brand_id)

  
  const session = await auth();

  const userArray =  await fetchUsersbyEmail(session?.user?.email);
  
  const userId = userArray[0].user_id;

  return (
    <div key={item.item_id} className="max-w-5xl mx-auto p-6 bg-white rounded-md shadow space-y-6">
      {/*Image + Title/Location/Description */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Image Placeholder */}
        <div className="w-60 h-44 border border-gray-300 rounded-md flex items-center justify-center text-gray-400 text-sm">
          Image Placeholder
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center text-gray-800 md:ml-6 space-y-2">
          <h2 className="text-2xl font-semibold">
            {item.name[0]}: {item.name[1]}
          </h2>
          <p><strong>Location:</strong> {item.address}, {item.building}, Room: {item.room}</p>
          <p className="text-sm text-gray-600 italic">
            Description: {item.description || "No description provided."}
          </p>
        </div>
      </div>

      {/* Item Box */}
      <div className="bg-gray-50 p-4 rounded-md border text-gray-800 space-y-2">
        <h3 className="text-lg font-semibold mb-2">About this Item</h3>
        <p><strong>Type:</strong> {item.name[1]}</p>
        <p><strong>Brand:</strong> {item.name[0]}</p>
        <p><strong>Assigned To:</strong> {item.first_name} {item.last_name}</p>
        <p><strong>Serial Number:</strong> {item.serial_number}</p>
        <p><strong>Asset Tag:</strong> {item.asset_tag}</p>
      </div>

      {/* Edit Form Toggle */}
      <EditFormToggle item={item} itemId={itemId} brand = {brand} types={types} users={users} locations={locations} userId={userId} />
    </div>
  );
}
