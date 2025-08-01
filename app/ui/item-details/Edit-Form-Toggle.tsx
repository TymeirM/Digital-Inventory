"use client";
import { useState } from "react";
import { EditItemById } from "@/app/lib/actions";

import { useRouter } from 'next/navigation';

interface Props {
   itemId: any;
   item: any;
   brand: {brand_id: string; name: string}[];
   types: {type_id: string; name: string}[];
   users: { user_id: string; first_name: string, last_name: string}[];
   locations: {
      location_id: string;
      address: string;
      building: string;
      department: string;
      room: string;
      shelf: string;
    }[];
    userId: any
}

export default function EditFormToggle({ itemId, item, brand, types, users, locations, userId }: Props) {
const [showForm, setShowForm] = useState(true);
const [showbuttons, setShowButtons] = useState(false);
const [formdata, setformdata] = useState<any>(null);
const router = useRouter()

 const handleConfirm = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const form = Object.fromEntries(data.entries());

  setShowForm(true);
  setformdata(form); // this is fine for UI

  await EditItemById(form, itemId,userId); // use `form` directly here 
};
  if (showForm && formdata) { console.log("FormData is available,", formdata);
  } 
  const handleCancel = () => {
    setShowForm(false);
    router.push(`/navigation/item-details/${itemId}`)
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDelete = () => {
    console.log("Item Deleted");
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <button
          onClick={() => {setShowForm(!showForm)
                          setShowButtons(!showbuttons)}
          }
          className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded text-sm"
        >
          Edit
        </button>
      {showbuttons && (
        <div className="flex gap-3">
          <button className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded text-sm">
            Delete
          </button>
          <button
            onClick={handlePrint}
            className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded text-sm"
          >
            Print
          </button>
      </div>
        )}
        </div>
        
      {showForm && (
        <form
          onSubmit={handleConfirm}
          className="bg-gray-100 p-4 rounded-md shadow space-y-4"
        >

          {/* Brand */}
          <div>
              <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-2">
                Selected Brand
              </label>
              <select
                id="brand"
                name="brandId"
                value={brand.name}
                className="pointer-events-none block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm text-gray-800"
                
              >
                <option value={JSON.stringify([brand.brand_id, brand.name])}>
                {brand.name}
                </option>
              </select>
            </div>
            
          {/* Type */}
          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                Select Type
              </label>
              <select
                id="type"
                name="typeId"
                defaultValue=""
                className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 text-sm"
                required
              >
                <option value="" disabled>
                  Select Type
                </option>
                {types.map((type) => (
                  <option value={JSON.stringify([type.type_id, type.name])}>
                    {type.name}
                  </option>
                ))}
              </select>
          </div>

          {/* Users */}
          <div>
            <label htmlFor="user" className="block text-sm font-medium text-gray-700 mb-2">
                Select User
              </label>
              <select
                id="user"
                name="userId"
                defaultValue=""
                className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 text-sm"
                required
              >
                <option value="" disabled>
                  Select User
                </option>
                {users.map((user) => (
                  <option value={JSON.stringify([user.user_id, user.first_name])}>
                    {user.first_name} {user.last_name}
                  </option>
                ))}
              </select>
          </div>


          {/* Serial Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Serial Number</label>
            <input
              type="text"
              name="serialNumber"
              defaultValue={item.serial_number}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          {/* Asset Tag */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Asset Tag</label>
            <input
              type="text"
              name="assetTag"
              defaultValue={item.asset_tag}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <input
              type="text"
              name="description"
              defaultValue={item.description}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          {/* Location Field */}
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                Select Location
              </label>
              <select
                id="location"
                name="locationId"
                defaultValue=""
                className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm text-gray-800"
              >
                <option value="" disabled>Select Location</option>
                  {locations.map((location) => (
                <option value={JSON.stringify([location.location_id, location.address, location.building, location.department, location.room, location.shelf])}>
                  {location.address}-{location.building}-{location.department}-{location.room}-{location.shelf}
                </option>
                ))}
              </select>
            </div>
          

          {/* Confirm/Cancel Buttons */}
          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-green-500 text-white px-4 py-2 rounded text-sm hover:bg-green-600"
            >
              Confirm
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray-500 text-white px-4 py-2 rounded text-sm hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

