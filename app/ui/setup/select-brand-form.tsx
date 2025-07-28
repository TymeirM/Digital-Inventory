interface SelectBrandFormProps {
  brands: BrandField[];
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
    <select value={selectedBrand} onChange={handleChange}>
      <option value="">Select a brand</option>
      {brands.map((brand) => (
        <option key={brand.brand_id} value={brand.name}>
          {brand.name}
        </option>
      ))}
    </select>
  );
}
