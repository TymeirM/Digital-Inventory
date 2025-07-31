'use client'

import { addType } from '@/app/lib/actions';
import Link from 'next/link';
import { PreviewTypeForm } from './preview-button';
import { useState } from 'react';

export default function AddTypeForm({userId}: {userId: any}) {

        const [formData, setFormData] = useState<any>(null);
        const [showPreview, setShowPreview] = useState(false);
      
        function handlePreview(e: React.FormEvent<HTMLFormElement>) {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const form = Object.fromEntries(data.entries());
          
          setFormData(form);
          setShowPreview(true);
        }
    
        if (showPreview && formData) {
    
          
          const previewFormData = {
            typeName: formData.typeId
          }
          console.log("formData",previewFormData)
          return (
           
            <PreviewTypeForm
              formData={previewFormData}
              onCancel={() => setShowPreview(false)}
              onConfirm={async () => {
                try {
                  await addType(previewFormData,userId);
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
        <div className="rounded-md bg-gray-50 p-4 md:p-6 space-y-6">
          {/* Type Field */}
          <div>
            <label htmlFor="brand" className="block text-sm font-medium mb-2">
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