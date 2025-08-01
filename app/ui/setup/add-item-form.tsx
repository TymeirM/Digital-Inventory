"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ItemPreviewForm } from "@/app/ui/setup/preview-button";
import { addItem } from '@/app/lib/actions';

interface Props {
    brand: { brand_id: string; name: string };
    types: { type_id: string; name: string }[];
    users: { user_id: string; first_name: string; last_name: string }[];
    locations: {
      location_id: string;
      address: string;
      building: string;
      department: string;
      room: string;
      shelf: string;
    }[],
    userId : any;
  }

  export default function AddItemForm({ brand, types, users, locations,userId }: Props) {
    const [formData, setFormData] = useState<any>(null);
    const [showPreview, setShowPreview] = useState(false);
    const router = useRouter();
    function handlePreview(e: React.FormEvent<HTMLFormElement>) {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      const form = Object.fromEntries(data.entries());
      
      console.log("Form data:", form); // Debug log
      
      setFormData(form);
      setShowPreview(true);
    }

    if (showPreview && formData) {

      const previewFormData = {
        brandName: JSON.parse(formData.brandId)[1],
        typeName: JSON.parse(formData.typeId)[1],
        serialNumber: formData.serialNumber,
        assetTag: formData.assetTag,
        description: formData.description,
        userName: JSON.parse(formData.userId)[1],
        locationName: JSON.parse(formData.locationId)[1],
        
    }

      return (
       
        <ItemPreviewForm
          formData={previewFormData}
          onCancel={() => setShowPreview(false)}
          onConfirm={async () => {
            try {
              await addItem(formData,userId);
              // Optionally redirect after successful submission
            } catch (error) {
              console.error("Error submitting form:", error);
            }
          }}
        />
      );
    }

    return (
        <form onSubmit={handlePreview}>
          {/* Page Title */}
          <h1 className="mb-4 inline-flex items-center rounded-md bg-gray-100 px-5 py-3 text-base font-semibold text-gray-700 shadow-sm hover:bg-gray-200 transition"
          onClick={() => router.push("/navigation/setup/add-item")}>
            Add Item
          </h1>

          <div className="rounded-md bg-gray-50 p-4 md:p-6 space-y-6">
    
            {/* Brand Dropdown - preselected */}
            <div>
              <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-2">
                Selected Brand
              </label>
              <select
                id="brand"
                name="brandId"
                defaultValue={JSON.stringify([brand.brand_id, brand.name])}
                className="pointer-events-none block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm text-gray-800"
                
              >
                <option value={JSON.stringify([brand.brand_id, brand.name])}>
                {brand.name}
                </option>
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
                  <option key={type.type_id} value={JSON.stringify([type.type_id, type.name])}>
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
                id="serialNumber"
                name="serialNumber"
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
                id="assetTag"
                name="assetTag"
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
                  <option key={user.user_id} value={JSON.stringify([user.user_id, user.first_name, user.last_name])}>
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
  <option key={location.location_id} value={JSON.stringify([
    location.location_id,
    location.address,
    location.building,
    location.department,
    location.room,
    location.shelf
  ])}>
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
  
