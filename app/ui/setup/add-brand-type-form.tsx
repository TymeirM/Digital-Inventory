'use client';
import { addBrandType } from '@/app/lib/actions';
import Link from 'next/link';
import { useState } from 'react';

export default function AddBrandTypeForm() {
  const [brand, setBrand] = useState('');
  const [type, setType] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    
    console.log('Brand:', brand);
    console.log('Type:', type);

    
    setBrand('');
    setType('');
  };

  return (
    <form action = {addBrandType}>
      <div className="rounded-md bg-gray-50 p-4 md:p-6 space-y-6">
        {/* Brand Field */}
        <div>
          <label htmlFor="brand" className="block text-sm font-medium mb-2">
            Enter Brand Name
          </label>
          <input
            type="text"
            id="brand"
            name="brandId"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            placeholder="Enter Brand"
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
            required
          />
        </div>

        {/* Type Field */}
        <div>
          <label htmlFor="type" className="block text-sm font-medium mb-2">
            Enter Type Name
          </label>
          <input
            type="text"
            id="type"
            name="typeId"
            value={type}
            onChange={(e) => setType(e.target.value)}
            placeholder="Enter Type"
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
            required
          />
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
    </form>
  );
}
