'use client';

import { TypeField, BrandField, UserField, LocationField } from '@/app/lib/definitions';
import { addItem } from '@/app/lib/actions';
import Link from "next/link";

interface FormProps {
  types: TypeField[];
  brands: BrandField[];
  users: UserField[];
  locations: LocationField[];
}

export default function Form({ types, brands, users, locations }: FormProps) {
  return (
    <form action={addItem}>
      {/* Page Title */}
      <h1 className="text-xl font-bold mb-4 text-gray-800">Add Item</h1>
      <div className="rounded-md bg-gray-50 p-4 md:p-6 space-y-6">

        {/* Type Field */}
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
            Select Type
          </label>
          <select
            id="type"
            name="typeId"
            defaultValue=""
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm text-gray-800"
          >
            <option value="" disabled>Select Type </option>
            {types.map((type) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>
        </div>

        {/* Brand Field */}
        <div>
          <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-2">
            Select Brand
          </label>
          <select
            id="brand"
            name="brandId"
            defaultValue=""
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm text-gray-800"
          >
            <option value="" disabled>Select Brand</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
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
              <option key={user.id} value={user.id}>
                {user.name}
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

