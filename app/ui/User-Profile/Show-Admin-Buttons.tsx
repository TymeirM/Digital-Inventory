'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link'; 
import ChangePasswordForm from '@/app/navigation/user-profile/Change-Password/page';
import { change_perms } from '@/app/lib/actions';

export default function AdminButton({ userpermission, items, users }: { userpermission: any, items: any[],  users: any[]}) {
  const [showItems, setshowItems] = useState(false);
  const [showUsers, setshowUsers] = useState(false); 
  const router = useRouter();

  const showButton = userpermission === 'Admin' || userpermission === 'Read-Write';

  return (
    <div>
      {/* Button Row */}
      {showButton && (
        <div className="flex gap-3 mb-4">
          <button
            onClick={() => {
                setshowUsers(false);
                setshowItems(!showItems);
                }}
            className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded text-sm"
          >
            View Your Items
          </button>
          <button
            className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded text-sm"
            onClick={() => {
                setshowUsers(!showUsers);
                setshowItems(false);
                }}
          >
            View All Users
          </button>
        </div>
      )}

      {/* Conditional item list */}
      {showItems && (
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
      )}


      {/* Conditional item list */}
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
            onChange={(e) => change_perms(user.user_id, e.target.value)}
            defaultValue={user.permissions}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            
            <option value="Null">Null</option>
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
    </div>
  );
}
