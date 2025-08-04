  'use client'
  import { useActionState } from 'react'
  import { addBrandType, EditBrandById, deleteBrandById } from '@/app/lib/actions';
  import Link from 'next/link';
  import { useState } from 'react';
  import { TypeField } from '@/app/lib/definitions';
  import { PreviewBrandForm } from './preview-button';
  import { useRouter } from 'next/router';

  interface FormProps {
    brandTypes: TypeField[];
    types: TypeField[];
    brand: {brand_id: string; name: string};
    userId: any;
    

  }


  export default function EditDeleteBrandForm({ brandTypes, types, brand, userId }: FormProps) {
    const [selectedTypes, setSelectedTypes] = useState<string[]>(
  brandTypes.map((bt) => bt.type_id.toString())
); // pre-select existing types
  
   


      const handleEdit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        const data = new FormData(e.currentTarget);
        const form = {
          typeNames: data.getAll("typeNames") as string[],
        };


        console.log("form data: ", form)
        const editFormData = {
          brandId: brand.brand_id,
          brandName: brand.name,
          typeIds: form.typeNames.map((typeStr: string) => JSON.parse(typeStr)[0]),
          typeNames: form.typeNames.map((typeStr: string) => JSON.parse(typeStr)[1])
        };


        await EditBrandById(editFormData,userId);
      };


    return (

<form onSubmit={handleEdit}>
  <div className="rounded-md bg-gray-50 p-4 md:p-6 space-y-6">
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

    {/* Type Checkboxes */}
    <div className="grid grid-cols-1 gap-2">
      {types.map((type) => {
        const typeIdStr = type.type_id.toString();
        return (
          <label key={type.type_id} className="flex items-center space-x-2 text-sm">
            <input
              type="checkbox"
              name="typeNames"
              value={JSON.stringify([type.type_id, type.name])}
              checked={selectedTypes.includes(typeIdStr)}
              onChange={(e) => {
                setSelectedTypes((prev) =>
                  e.target.checked
                    ? [...prev, typeIdStr]
                    : prev.filter((t) => t !== typeIdStr)
                );
              }}
              className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring focus:ring-blue-200"
            />
            <span>{type.name}</span>
          </label>
        );
      })}
    </div>
    </div>

    {/* Action Buttons - All on One Row */}
    <div className="flex justify-end gap-4 mt-6">
      <button
        type="submit"
        className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700"
      >
        Submit
      </button>

      <button
        type="button" // prevents form submission
        className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
        onClick={() => deleteBrandById(Number(brand.brand_id), brand.name, userId)}
      >
        Delete
      </button>

      <Link
        href="/navigation/home"
        className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
      >
        Cancel
      </Link>
    </div>
  
</form>

    

      
    );
  }
