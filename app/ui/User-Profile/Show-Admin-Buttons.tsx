'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import { Admin_change_password, change_perms } from '@/app/lib/actions';

export default function AdminButton({ userpermission, items, users, currentUserId }: { userpermission: any, items: any[], users: any[], currentUserId: any }) {
  const [showItems, setShowItems] = useState(false);
  const [showUsers, setShowUsers] = useState(false);
  const [showPasswordChange, setShowPasswordChange] = useState(false);

  const router = useRouter();
  const showButton = userpermission === 'Admin';

  return (
    <div>
      {/* Button Row */}
      {showButton && (
        <div className="flex gap-3 mb-4">
          <button
            onClick={() => {
              setShowUsers(false);
              setShowPasswordChange(false);
              setShowItems(!showItems);
            }}
            className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded text-sm"
          >
            View Your Items
          </button>
          <button
            onClick={() => {
              setShowItems(false);
              setShowPasswordChange(false);
              setShowUsers(!showUsers);
            }}
            className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded text-sm"
          >
            View All Users
          </button>
          <button
            onClick={() => {
              setShowItems(false);
              setShowUsers(false);
              setShowPasswordChange(!showPasswordChange);
            }}
            className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded text-sm"
          >
            Change Users Passwords
          </button>
        </div>
      )}

      {/* Items View */}
      {showItems && (
        <ul className="w-full max-w-md p-4">
          {items.map((item) => (
            <li key={item.item_id} className="border p-4 rounded-md shadow mb-4">
              <Link href={`/navigation/item-details/${item.item_id}`}>
                <p><strong>{item.name[0]} {item.name[1]}</strong></p>
                <p><strong>SN:</strong> {item.serial_number}</p>
                <p className="text-gray-500">{item.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {/* Users List with Permissions */}
      {showUsers && (
        <ul className="w-full max-w-md p-4">
          {users.map((user) => (
            <li key={user.user_id} className="border p-4 rounded-md shadow mb-4">
                <p><strong>{user.first_name} {user.last_name}</strong></p>
                <p><strong>Email: </strong>{user.email}</p>
        
        <div className="mt-2">
          <label htmlFor={`permissions-${user.user_id}`} className="block text-sm font-medium text-gray-700">
            Permissions:
          </label>
          <select
            id={`permissions-${user.user_id}`}
            value={user.permissions}
            onChange={(e) => change_perms(currentUserId, user.user_id,user, e.target.value)}
            defaultValue={user.permissions}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            
            <option value="NULL">Null</option>
            <option value="Read">Read</option>
            <option value="Read-Upload">Read-Upload</option>
            <option value="Read-Write">Read-Write</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
             
            </li>
          ))}
        </ul>
      )}

      {/* Password Change Form */}
      {showPasswordChange && (
        <div className="w-full max-w-md p-4 border rounded shadow">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const userId = formData.get('user') as string;
              const password = formData.get('password') as string;

              await Admin_change_password(currentUserId,userId, password);
              e.currentTarget.reset();
            }}
          >
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Select User:
            </label>
            <select
              name="user"
              required
              className="mb-4 block w-full rounded border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="">-- Select a user --</option>
              {users.map((user) => (
                <option key={user.user_id} value={user.user_id}>
                  {user.first_name} {user.last_name} ({user.email})
                </option>
              ))}
            </select>

            <label className="block mb-2 text-sm font-medium text-gray-700">
              New Password:
            </label>
            <input
              type="password"
              name="password"
              required
              placeholder="Enter new password"
              className="mb-4 block w-full rounded border border-gray-300 px-3 py-2 text-sm"
            />

            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm"
            >
              Update Password
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
