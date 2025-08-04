'use client';

import { useState } from 'react';
import Link from 'next/link';
import { addType } from '@/app/lib/actions';
import { PreviewTypeForm } from './preview-button';
import DuplicateError from '@/app/ui/setup/DuplicateError';

export default function AddTypeForm({ userId }: { userId: any }) {
  const [formData, setFormData] = useState<any>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  function handlePreview(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const form = Object.fromEntries(data.entries());
    setFormData(form);
    setShowPreview(true);
  }

  const handleConfirm = async () => {
    try {
      const result = await addType({ typeName: formData.typeId }, userId);

      if (result?.error) {
        setErrorMessage(result.error); // e.g. "Type already exists"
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
  };

  if (showPreview && formData) {
    return (
      <PreviewTypeForm
        formData={{ typeName: formData.typeId }}
        onCancel={() => setShowPreview(false)}
        onConfirm={handleConfirm}
      />
    );
  }

  return (
    <form onSubmit={handlePreview}>
      <div className="rounded-md bg-gray-50 p-4 md:p-6 space-y-6">

        {/* Duplicate/Error Message */}
        {errorMessage && <DuplicateError message={errorMessage} />}

        {/* Type Field */}
        <div>
          <label htmlFor="type" className="block text-sm font-medium mb-2">
            Enter Type Name
          </label>
          <input
            type="text"
            id="type"
            name="typeId"
            placeholder="Enter Type"
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
            required
          />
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
