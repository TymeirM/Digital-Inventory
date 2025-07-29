'use client'
import {useState} from 'react'



interface SelectBrandFormProps {
  brands: { brand_id: string; name: string }[];
  onSelect: (brandName: string) => void;
}

export default function SelectBrandForm({ brands, onSelect }: SelectBrandFormProps) {
  const [selectedBrand, setSelectedBrand] = useState('');


  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const brandName = e.target.value;
    setSelectedBrand(brandName);
    if (brandName) {
      onSelect(brandName);
    }
  };

  return (
    <form>
    <div className="rounded-md bg-gray-50 p-4 md:p-6 space-y-6">
      <div>
        <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-2">
          Select Brand
        </label>
        <select
          id="brand"
          value={selectedBrand}
          onChange={handleChange}
          className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm text-gray-800"
        >
          <option value="">Select Brand</option>
          {brands.map((brand) => (
            <option key={brand.brand_id} value={brand.name}>
              {brand.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  </form>
    
  );
}
