import { auth } from '@/auth';
import {fetchItembyUserID, fetchUsers, fetchUsersbyEmail} from '@/app/lib/data';
import Link from '@/node_modules/next/link';
import AdminButton from '@/app/ui/User-Profile/Show-Admin-Buttons';

export default async function Page() {
  const session = await auth();

  const userArray =  await fetchUsersbyEmail(session?.user?.email);

  const users = await fetchUsers()
  
  const userId = userArray[0].user_id;
  
  const items = await fetchItembyUserID(userId);
  
  const userpermissions = userArray[0].permissions;


  return (
    <main className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-4">
        {/* Profile information */}
        <h1>Welcome, {userArray[0].first_name ?? 'John'} {userArray[0].last_name ?? 'Doe'} </h1>
            <div className="flex flex-col items-center justify-center space-y-4">
        <div className = "w-96 h-64 rounded bg-gray-200 p-4 flex flex-col items-center justify-center">
          {/* Will Display email associated with the user */}
          <p className="text-lg font-semibold">Email: {session?.user?.email}</p>
        
        <div>
          <Link href="/navigation/user-profile/Change-Password">
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700">
            Change Password?
          </button>
          </Link>
        </div>
        </div>
        
<AdminButton userpermission={userpermissions} items={items} users={users} />

        {/* Conditional rendering based on user permissions */}
        {(userpermissions === 'Read' || userpermissions === 'Read-Upload') ? (
  <ul className="w-full max-w-md p-4">
    {items.map((item) => (
      <li key={item.item_id} className="border p-4 rounded-md shadow mb-4">
        <Link href={`/navigation/item-details/${item.item_id}`}>
          <p><strong>{item.name[0]} {item.name[1]}</strong></p>
          <p><strong>SN: </strong>{item.serial_number}</p>
          <p className="text-gray-500">{item.description}</p>
        </Link>
      </li>
    ))}
  </ul>
) : null}


        </div>
      </div>
    </main>
  );
}