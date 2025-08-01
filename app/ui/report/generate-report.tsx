'use client';
import { useMemo } from 'react';

interface Item {
  item_id: number;
  serial_number: string;
  description: string;
  asset_tag: number;
  name: [string, string]; // [brand, type]
  address: string;
  building: string;
  department: string;
  room: string;
  shelf: string;
  first_name: string;
  last_name: string;
}

export default function Report({ items }: { items: Item[] }) {
  const { brandCounts, typeCounts, locationCounts, userCounts } = useMemo(() => {
    const brandMap: Record<string, number> = {};
    const typeMap: Record<string, number> = {};
    const locationMap: Record<string, number> = {};
    const userMap: Record<string, number> = {};

    items.forEach((item) => {
      const brand = item.name[0];
      const type = item.name[1];
      const location = `${item.address}, ${item.building}, ${item.department}, ${item.room}, Shelf ${item.shelf}`;
      const user = item.first_name && item.last_name
        ? `${item.first_name} ${item.last_name}`
        : 'Unassigned';

      brandMap[brand] = (brandMap[brand] || 0) + 1;
      typeMap[type] = (typeMap[type] || 0) + 1;
      locationMap[location] = (locationMap[location] || 0) + 1;
      userMap[user] = (userMap[user] || 0) + 1;
    });

    return {
      brandCounts: brandMap,
      typeCounts: typeMap,
      locationCounts: locationMap,
      userCounts: userMap,
    };
  }, [items]);

  const printReport = () => window.print();

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white text-gray-800">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Inventory Report</h1>
          <p className="text-sm text-gray-600">
            Generated on {new Date().toLocaleString()}
          </p>
        </div>
        <div className="flex gap-2 print:hidden">
          <button
            onClick={printReport}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Print Report
          </button>
          <a
            href="/Pha_report_page.xlsx"
            download
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center justify-center"
          >
            Export to Excel
          </a>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-gray-50 p-4 rounded shadow">
          <h2 className="font-semibold">Total Items</h2>
          <p className="text-2xl">{items.length}</p>
        </div>
        <div className="bg-gray-50 p-4 rounded shadow">
          <h2 className="font-semibold">Unique Brands</h2>
          <p className="text-2xl">{Object.keys(brandCounts).length}</p>
        </div>
        <div className="bg-gray-50 p-4 rounded shadow">
          <h2 className="font-semibold">Unique Types</h2>
          <p className="text-2xl">{Object.keys(typeCounts).length}</p>
        </div>
      </div>

      {/* Brand Distribution */}
      <ReportTable title="Items per Brand" data={brandCounts} />
      {/* Type Distribution */}
      <ReportTable title="Items per Type" data={typeCounts} />
      {/* Location Distribution */}
      <ReportTable title="Items per Location" data={locationCounts} />
      {/* User Assignment */}
      <ReportTable title="Items per Assigned User" data={userCounts} />
    </div>
  );
}

function ReportTable({ title, data }: { title: string; data: Record<string, number> }) {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-bold mb-2">{title}</h2>
      <table className="w-full text-sm border">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2 text-left">Category</th>
            <th className="px-4 py-2 text-left">Count</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(data).map(([key, count]) => (
            <tr key={key}>
              <td className="px-4 py-2">{key}</td>
              <td className="px-4 py-2">{count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


