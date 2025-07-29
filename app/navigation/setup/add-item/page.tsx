import SelectBrandAddItem from '@/app/ui/setup/select-brand-add-item'; 

import { fetchBrands } from "@/app/lib/data";

export default async function Page() {
  const brands = await fetchBrands();

  return (
    <main>
      <SelectBrandAddItem brands={brands}
      />
    </main>
  );
}