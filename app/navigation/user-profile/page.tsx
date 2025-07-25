import { auth } from '@/auth';
import {fetchItembyUserID, fetchUsersbyEmail} from '@/app/lib/data';


export default async function Page() {
  const session = await auth();

  const userArray =  await fetchUsersbyEmail(session?.user?.email);
  
  const userId = userArray[0].user_id;
  
  const itemArray = await fetchItembyUserID(userId);

  const item = itemArray[0];

  return (
    <main className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-4">
        {/* Profile information */}
        <h1>Welcome, {item.first_name ?? 'John'} {item.last_name ?? 'Doe'} </h1>
            
        <div className = "w-96 h-64 rounded bg-gray-200 p-4 flex flex-col items-center justify-center">
          {/* Will Display email associated with the user */}
          <p className="text-lg font-semibold">Email: {session?.user?.email}</p>
        
        <div>
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Change Password?
          </button>
        </div>
        </div>
        <div className="rounded bg-gray-100 m-10 w-96 h-64">
            {item.name}
            <div className="text-lg font-semibold">
            <div>
            Item Details:
            </div>
      Serial Number: {item.serial_number} <br />
      Description: {item.description} <br />
      Asset Tag: {item.asset_tag}
          
            </div> 
        </div>
        <div className="rounded bg-gray-100 m-10 w-100">
            Place Holder
            <div className="text-lg font-semibold">
            Example Description 
            </div>        </div>
        <div className="rounded bg-gray-100 m-10 w-100">
            Place Holder
            <div className="text-lg font-semibold">
            Example Description 
            </div>
        </div>
      </div>
    </main>
  );
}