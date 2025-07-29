'use client';

import { useRouter } from 'next/navigation';
import SelectBrandForm from './select-brand-form';

export default function SelectBrandAddItem({ brands }: { brands:{ brand_id: string; name: string }[] }) {
  const router = useRouter();

  return (
    <div>
<h1 className="text-xl font-bold mb-4 text-gray-800">Add Item</h1>
    <SelectBrandForm
      brands={brands}
      onSelect={(brandName) => router.push(`/navigation/setup/add-item/${brandName}`)}
    />

    </div>
    
  );
}
