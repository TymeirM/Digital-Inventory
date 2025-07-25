import { fetchUsers } from '@/app/lib/data'; // Import user fetching component
import { fetchItems } from '@/app/lib/data'; // Import item fetching component

export default async function Page() {
  const users = await fetchUsers();
  const items = await fetchItems({}); // Fetch items without any filters
  return (
    <main className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-4">
        {/* Profile information */}
        <div className = "w-125 h-64 rounded bg-gray-200 p-4 flex flex-col items-center justify-center">
          {/* Will Display email associated with the user */}
          <p className="text-lg font-semibold">Email:</p> 
         
          {users.map((user, index) => (
          <li key={index} className="bg-gray-100 p-2 rounded-md">
            {user.email}
          </li>
          
        ))}
        
        <div>
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Change Password?
          </button>
        </div>
        </div>
        <div className="rounded bg-gray-100 m-10 w-100 outline outline-1 outline-black" >
            Place Holder
            <div className="text-lg font-semibold w-96 h-64  flex flex-col items-center justify-center">
            Example Description: 
            {items.map((item, index) => (
          <li key={index} className="bg-gray-100 p-2 rounded-md">
            {item.user_id} - {item.description}
          </li>
          
        ))}
            </div> 
            
        </div>
        <div className="rounded bg-gray-100 m-10 w-100 outline outline-1 outline-black">
            Place Holder
            <div className="text-lg font-semibold w-96 h-64  flex flex-col items-center justify-center">
            Example Description 
            </div>        </div>
        <div className="rounded bg-gray-100 m-10 w-100 outline outline-1 outline-black">
            Place Holder
            <div className="text-lg font-semibold w-96 h-64  flex flex-col items-center justify-center">
            Example Description 
            </div>
        </div>
      </div>
    </main>
  );
}