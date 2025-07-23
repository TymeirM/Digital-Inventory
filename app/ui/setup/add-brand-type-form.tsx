'use client';

import { addBrandType } from '@/app/lib/actions';
import Link from 'next/link';
import { useState } from 'react';
import { TypeField } from '@/app/lib/definitions';

interface FormProps {
  types: TypeField[];

}


export default function AddBrandTypeForm({ types }: FormProps) {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]); 

  
  return (
    <form action={addBrandType}>
      <div className="rounded-md bg-gray-50 p-4 md:p-6 space-y-6">
        {/* Brand Field */}
        <div>
          <label htmlFor="brand" className="block text-sm font-medium mb-2">
            Enter Brand Name
          </label>
          <input
            type="text"
            id="brandId"
            name="brandName"
            placeholder="Enter Brand"
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
            required
          />
        </div>

        {/* Type Checkboxes */}
        <div>
          <label className="block text-sm font-medium mb-2">Select Types</label>
          <div className="grid grid-cols-1 gap-2">
            
            {types.map((type) => (
              <label key={type.type_id} className="flex items-center space-x-2 text-sm">
                <input
                  type="checkbox"
                  name="typeNames"
                  value={type.type_id}
                  checked={selectedTypes.includes(type.type_id)}
                  onChange={(e) => {
                    const id = type.type_id;
                    setSelectedTypes((prev) =>
                      e.target.checked
                        ? [...prev, id]
                        : prev.filter((t) => t !== id)
                    );
                  }}
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring focus:ring-blue-200"
                />
                <span>{type.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex justify-end gap-4">
          <Link
            href="/navigation/home"
            className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700"
          >
            Submit
          </button>
        </div>
      </div>
    </form>
  );
}