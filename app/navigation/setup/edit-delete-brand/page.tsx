

import SelectBrandEditBrand from '@/app/ui/setup/select-brand-edit-brand'; 
import { fetchBrands } from "@/app/lib/data";
  import Link from 'next/link';

export default async function Page() {
  const brands = await fetchBrands();


  return (
    <main>
        
        <h1 className="mb-4">
  <Link
    href="/navigation/setup/edit-delete-brand"
    className="inline-flex items-center rounded-md bg-gray-100 px-5 py-3 text-base font-semibold text-gray-700 shadow-sm hover:bg-gray-200 transition"
  >
    Edit and Delete Brand/Type
  </Link>
</h1>
      <SelectBrandEditBrand brands={brands}
      />
    </main>
  );
}


