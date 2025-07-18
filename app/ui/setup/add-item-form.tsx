'use client';

import { useRef, useState } from 'react';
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
  const formRef = useRef<HTMLFormElement>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [previewData, setPreviewData] = useState<any>(null);

  const handleBeforeSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formRef.current) {
      const fd = new FormData(formRef.current);

      setPreviewData({
        type: types.find((t) => t.id === fd.get("typeId"))?.name || "N/A",
        brand: brands.find((b) => b.id === fd.get("brandId"))?.name || "N/A",
        sn: fd.get("s/n") || "N/A",
        assetTag: fd.get("AssetTag") || "N/A",
        user: users.find((u) => u.id === fd.get("userId"))?.name || "N/A",
        location: locations.find((l) => l.id === fd.get("locationId"))?.name || "N/A",
      });

      setShowConfirm(true);
    }
  };

  const confirmSubmit = () => {
    setShowConfirm(false);
    if (formRef.current) {
      formRef.current.requestSubmit(); // submits the form
    }
  };

  return (
    <>
      <form ref={formRef} action={addItem} onSubmit={handleBeforeSubmit}>
        <h1 className="text-xl font-bold mb-4 text-gray-800">Add Item</h1>
        <div className="rounded-md bg-gray-50 p-4 md:p-6 space-y-6">

          {/* Type */}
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
              <option value="" disabled>Select Type</option>
              {types.map((type) => (
                <option key={type.id} value={type.id}>{type.name}</option>
              ))}
            </select>
          </div>

          {/* Brand */}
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
                <option key={brand.id} value={brand.id}>{brand.name}</option>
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

          {/* User */}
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
                <option key={user.id} value={user.id}>{user.name}</option>
              ))}
            </select>
          </div>

          {/* Location */}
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
                <option key={location.id} value={location.id}>
                  {location.name || `Location ${location.id}`}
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

      {/* Transparent Confirmation Modal with Preview */}
      {showConfirm && previewData && (
        <div className="fixed inset-0 bg-transparent flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h2 className="text-lg font-semibold mb-4 text-gray-900 text-center">
              Confirm Submission
            </h2>
            <ul className="text-sm text-gray-700 mb-6 space-y-2">
              <li><strong>Type:</strong> {previewData.type}</li>
              <li><strong>Brand:</strong> {previewData.brand}</li>
              <li><strong>Serial Number:</strong> {previewData.sn}</li>
              <li><strong>Asset Tag:</strong> {previewData.assetTag}</li>
              <li><strong>User:</strong> {previewData.user}</li>
              <li><strong>Location:</strong> {previewData.location}</li>
            </ul>
            <div className="flex justify-center gap-4">
              <button
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                onClick={confirmSubmit}
              >
                Confirm Submission
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


