import { auth } from '@/auth';
import {fetchItembyUserID , fetchUsers ,fetchUsersbyEmail,
} from '@/app/lib/data';
import Link from 'next/link';
import AdminButton from '@/app/ui/user-profile/Show-Admin-Buttons';

export default async function Page() {
  const session = await auth();
  const userArray = await fetchUsersbyEmail(session?.user?.email);
  const users = await fetchUsers();
  const userId = userArray[0].user_id;
  const items = await fetchItembyUserID(userId);
  const userpermissions = userArray[0].permissions;

  return (
    <main className="flex justify-center  min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-3xl bg-white rounded-lg shadow-md p-6 space-y-6">
        {/* Welcome header */}
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome, {userArray[0].first_name ?? 'John'} {userArray[0].last_name ?? 'Doe'}
        </h1>

        {/* Email & Password Change */}
        <div className="bg-gray-100 rounded-md p-4 flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
          <p className="text-gray-700 font-medium">
            Email: {session?.user?.email}
          </p>
          <Link href="/navigation/user-profile/Change-Password">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition">
              Change Password
            </button>
          </Link>
        </div>

        {/* Admin Controls */}
        <AdminButton userpermission={userpermissions} items={items} users={users} currentUserId={userId} />

        {/* User Items List */}
        {(userpermissions === 'Read' || userpermissions === 'Read-Upload'|| userpermissions === "Read-Write") && (
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Your Uploaded Items
            </h2>
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.item_id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow transition"
                >
                  <Link href={`/navigation/item-details/${item.item_id}`}>
                    <div>
                      <h3 className="font-bold text-lg text-blue-700">
                        {item.name[0]} {item.name[1]}
                      </h3>
                      <p className="text-sm text-gray-600">
                        <strong>Serial Number:</strong> {item.serial_number}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}
