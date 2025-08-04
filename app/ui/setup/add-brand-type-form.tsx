  'use client';

import { useState } from 'react';
import { useActionState } from 'react';
import Link from 'next/link';
import { addBrandType, EditBrandById } from '@/app/lib/actions';
import { TypeField } from '@/app/lib/definitions';
import { PreviewBrandForm } from './preview-button';
import DuplicateError from '@/app/ui/setup/DuplicateError'; // ✅ Fix import

interface FormProps {
  types: TypeField[];
  brands: { brand_id: string; name: string }[];
  userId: any;
}

export default function AddBrandTypeForm({ types, brands, userId }: FormProps) {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [formData, setFormData] = useState<any>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showForm, setShowForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const handleEdit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const form = {
      brandName: data.get("brandName") as string,
      typeNames: data.getAll("typeNames") as string[],
    };
    const editFormData = {
      brandId: JSON.parse(form.brandName)[0],
      brandName: JSON.parse(form.brandName)[1],
      typeIds: form.typeNames.map((typeStr: string) => JSON.parse(typeStr)[0]),
      typeNames: form.typeNames.map((typeStr: string) => JSON.parse(typeStr)[1])
    };
    await EditBrandById(editFormData, userId);
  };

  function handlePreview(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const form = {
      brandName: data.get("brandName") as string,
      typeNames: data.getAll("typeNames") as string[],
    };
    setFormData(form);
    setShowPreview(true);
  }

  if (showPreview && formData) {
    const previewFormData = {
      brandName: formData.brandName,
      typeNames: formData.typeNames.map((typeStr: string) => JSON.parse(typeStr)[1])
    };

    const actionFormData = {
      brandName: formData.brandName,
      typeIds: formData.typeNames.map((typeStr: string) => JSON.parse(typeStr)[0])
    };

    return (
      <PreviewBrandForm
        formData={previewFormData}
        onCancel={() => setShowPreview(false)}
        onConfirm={async () => {
          try {
            const result = await addBrandType(actionFormData, userId);

            if (result?.error) {
              setErrorMessage(result.error);
              setShowPreview(false);
              return;
            }

            setErrorMessage('');
            window.location.href = "/navigation/home";

          } catch (error) {
            console.error("Unexpected error:", error);
            setErrorMessage("Something went wrong. Please try again.");
            setShowPreview(false);
          }
        }}
      />
    );
  }

  return (
    <div>
      {/* Display Error */}
      {errorMessage && <DuplicateError message={errorMessage} />}

      {/* Add Form */}
      {showForm && (
        <form onSubmit={handlePreview} className="space-y-6 rounded-md bg-gray-50 p-4 md:p-6">
          <div>
            <label htmlFor="brandId" className="block text-sm font-medium mb-2">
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

          <div>
            <label className="block text-sm font-medium mb-2">Select Types</label>
            <div className="grid grid-cols-1 gap-2">
              {types.map((type) => (
                <label key={type.type_id} className="flex items-center space-x-2 text-sm">
                  <input
                    type="checkbox"
                    name="typeNames"
                    value={JSON.stringify([type.type_id, type.name])}
                    checked={selectedTypes.includes(type.type_id)}
                    onChange={(e) => {
                      const id = type.type_id;
                      setSelectedTypes((prev) =>
                        e.target.checked ? [...prev, id] : prev.filter((t) => t !== id)
                      );
                    }}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring focus:ring-blue-200"
                  />
                  <span>{type.name}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700"
          >
            Submit
          </button>
        </form>
      )}

      {/* Edit Form */}
      {showEditForm && (
        <form onSubmit={handleEdit} className="space-y-6 bg-gray-100 p-4 rounded-md shadow">
          <div>
            <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-2">
              Select Brand
            </label>
            <select
              id="brand"
              name="brandName"
              className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm text-gray-800"
            >
              <option value="">Select Brand</option>
              {brands.map((brand) => (
                <option key={brand.brand_id} value={JSON.stringify([brand.brand_id, brand.name])}>
                  {brand.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Select Types</label>
            <div className="grid grid-cols-1 gap-2">
              {types.map((type) => (
                <label key={type.type_id} className="flex items-center space-x-2 text-sm">
                  <input
                    type="checkbox"
                    name="typeNames"
                    value={JSON.stringify([type.type_id, type.name])}
                    checked={selectedTypes.includes(type.type_id)}
                    onChange={(e) => {
                      const id = type.type_id;
                      setSelectedTypes((prev) =>
                        e.target.checked ? [...prev, id] : prev.filter((t) => t !== id)
                      );
                    }}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring focus:ring-blue-200"
                  />
                  <span>{type.name}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700"
          >
            Submit
          </button>
        </form>
      )}

      {/* Action Buttons */}
      <div className="mt-6 flex justify-end gap-4">
        <button
          onClick={() => {
            setShowEditForm(!showEditForm);
            setShowForm(!showForm);
          }}
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
        >
          Edit
        </button>
        <Link
          href="/navigation/home"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
        >
          Cancel
        </Link>
      </div>
    </div>
  );
}
