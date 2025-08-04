'use client';

import { useRouter } from 'next/navigation';
import SelectBrandForm from './select-brand-form';

export default function SelectBrandEditBrand({
  brands,
}: {
  brands: { brand_id: string; name: string }[];
}) {
  const router = useRouter();

  return (
    <div>
      {/* Small gray "Add Item" button that refreshes the page */}
      

      <SelectBrandForm
        brands={brands}
        onSelect={(brandName) =>
          router.push(`/navigation/setup/edit-delete-brand/${brandName}`)
        }
      />
    </div>
  );
}

