'use client';

import { useRouter } from 'next/navigation';
import SelectBrandForm from '@/app/ui/setup/select-brand-form';

export default function SelectBrandItemDetails({
  brands,
  itemId,
}: {
    brands:{ brand_id: string; name: string }[]
  itemId: any;
}) {
  const router = useRouter();

  return (
    <SelectBrandForm
      brands={brands}
      onSelect={(brandName) => router.push(`/navigation/item-details/${itemId}/${brandName}`)}
    />
  );
}
