

import { TypeField, BrandField, UserField, LocationField } from '@/app/lib/definitions';
import { fetchBrands, fetchTypebyBrand, fetchUsers, fetchLocation } from '@/app/lib/data';
import { addItem } from '@/app/lib/actions';
import Link from "next/link";

interface PageProps {
    params: { brandName: string };
  }

export default async function AddItemWithBrand({ params}: PageProps) 
{
  const brands = await fetchBrands();

  const brandName = decodeURIComponent(params.brandName);
  // Find brand by name from params

  
  
  const brand = brands.find(b => b.name === brandName);
  const types = await fetchTypebyBrand(brand.brand_id);


  const users = await fetchUsers();
  const locations = await fetchLocation();

    
  return (
    <form action={addItem}>
      {/* Page Title */}
      <h1 className="text-xl font-bold mb-4 text-gray-800">Add Item</h1>
      <div className="rounded-md bg-gray-50 p-4 md:p-6 space-y-6">

        {/* Brand Dropdown - preselected */}
        <div>
          <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-2">
            Selected Brand
          </label>
          <select
            id="brand"
            name="brandId"
            value={brandName}
            className="pointer-events-none block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm text-gray-800"
            
          >
            <option value={brand.brand_id}>{brandName}</option>
          </select>
        </div>

        {/* Type Dropdown */}
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
            Select Type
          </label>
          <select
            id="type"
            name="typeId"
            defaultValue=""
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm text-gray-800"
            required
          >
            <option value="" disabled>
              Select Type
            </option>
            {types.map((type) => (
              <option  value={type.type_id}>
                {type.name}
              </option>
            ))}
          </select>
        </div>

        

        {/* Serial Number */}
        <div>
          <label htmlFor="s/n" className="block text-sm font-medium text-gray-700 mb-2">
            Enter Serial Number
          </label>
          <input
            type="text"
            id="s/n"
            name="s/n"
            placeholder="Enter Serial Number"
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm text-gray-800"
          />
        </div>

        {/* Asset Tag */}
        <div>
          <label htmlFor="AssetTag" className="block text-sm font-medium text-gray-700 mb-2">
            Enter Asset Tag
          </label>
          <input
            type="text"
            id="AssetTag"
            name="AssetTag"
            placeholder="Enter Asset Tag"
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm text-gray-800"
          />
        </div>

         {/* Description */}
        <div>
          <label htmlFor="Description" className="block text-sm font-medium text-gray-700 mb-2">
            Enter Item Description
          </label>
          <input
            type="text"
            id="description"
            name="description"
            placeholder="Enter Item Description"
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm text-gray-800"
          />
        </div>

        {/* User Field */}
        <div>
          <label htmlFor="user" className="block text-sm font-medium text-gray-700 mb-2">
            Select User
          </label>
          <select
            id="user"
            name="userId"
            defaultValue=""
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm text-gray-800"
          >
            <option value="" disabled>Select User</option>
            {users.map((user) => (
              <option key={user.user_id} value={user.user_id}>
                {user.first_name} {user.last_name}
              </option>
            ))}
          </select>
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
            <option key={location.location_id} value={location.location_id}>
              {location.address}-{location.building}-{location.department}-{location.room}-{location.shelf}
            </option>
            ))}
          </select>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex justify-end gap-4">
        <Link
          href="/navigation/home"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 hover:bg-gray-200"
        >
          Cancel
        </Link>
        <button
          type="submit"
          className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700"
        >
          Add Item
        </button>
      </div>
    </form>
  );
}

