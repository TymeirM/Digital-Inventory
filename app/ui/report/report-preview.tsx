'use client';
import Link from "react"

interface Item {
  item_id: number;
  name: [string, string]; // [brand, type]
}

export default function ReportPreview({ items }: { items: Item[] }) {
  const brandMap: Record<string, number> = {};
  const typeMap: Record<string, number> = {};

  items.forEach((item) => {
    const [brand, type] = item.name;
    brandMap[brand] = (brandMap[brand] || 0) + 1;
    typeMap[type] = (typeMap[type] || 0) + 1;
  });

  return (
    <div className="bg-gray-50 border rounded-md shadow p-4 w-full">
      <h2 className="font-semibold text-lg mb-2">Quick Report Summary</h2>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <h3 className="font-medium mb-1">Top Brands</h3>
          {Object.entries(brandMap).slice(0, 3).map(([brand, count]) => (
            <p key={brand}>{brand}: {count}</p>
          ))}
        </div>
        <div>
          <h3 className="font-medium mb-1">Top Types</h3>
          {Object.entries(typeMap).slice(0, 3).map(([type, count]) => (
            <p key={type}>{type}: {count}</p>
          ))}
        </div>
      </div>
      <div className="flex items-center mt-4 w-full max-w-md">
      <p className="text-gray-500 text-xs mt-2">*Full report includes location and user breakdown</p>
      
      

      </div>
      
    </div>
  );
}
