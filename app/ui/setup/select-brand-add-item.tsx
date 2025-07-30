'use client';

import { useRouter } from 'next/navigation';
import SelectBrandForm from './select-brand-form';

export default function SelectBrandAddItem({
  brands,
}: {
  brands: { brand_id: string; name: string }[];
}) {
  const router = useRouter();

  return (
    <div>
      {/* Small gray "Add Item" button that refreshes the page */}
      <button
        onClick={() => router.refresh()}
           className="mb-4 inline-flex items-center rounded-md bg-gray-100 px-5 py-3 text-base font-semibold text-gray-700 shadow-sm hover:bg-gray-200 transition"
      >
        Add Item
      </button>

      <SelectBrandForm
        brands={brands}
        onSelect={(brandName) =>
          router.push(`/navigation/setup/add-item/${brandName}`)
        }
      />
    </div>
  );
}

