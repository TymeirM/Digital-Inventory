"use client";
import Link from "next/link";
import { useState } from "react";
import * as XLSX from "xlsx"; // importing from excel libray to handle excel files 

export default function AddBulkPage() {
  const [excelData, setExcelData] = useState<any[]>([]);

  const handleExcelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: "array" });
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(worksheet);
      setExcelData(json);
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <main className="p-10">
      {/* Add Bulk Title */}
      <h1 className="text-xl font-bold mb-4">Add Bulk</h1>

      <div className="mb-6 rounded-lg border border-gray-300 bg-white p-6 shadow-sm">
        <p className="text-center text-sm font-medium text-gray-800">
          Please download and use this template when importing via Excel.{" "}
          <a
            href="/pha_digital_inventoryItemDetailPage.xlsx"
            download
            className="text-blue-600 hover:underline"
          >
            Download Excel Template
          </a>
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-6">
        {/* Download Template Button */}
        <a
          href="/pha_digital_inventoryItemDetailPage.xlsx"
          download
          className="flex items-center justify-center rounded-lg bg-black px-6 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Download Template
        </a>

        {/* Import Excel File */}
        <label
          htmlFor="excel-upload"
          className="cursor-pointer flex items-center justify-center rounded-lg bg-black px-6 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Import via Excel
          <input
            id="excel-upload"
            type="file"
            accept=".xlsx"
            onChange={handleExcelUpload}
            hidden
          />
        </label>
      </div>

      {/* Excel Data Preview */}
      {excelData.length > 0 && (
        <div className="overflow-x-auto border rounded-md p-4 bg-white shadow">
          <h2 className="text-lg font-semibold mb-3">Preview Imported Data</h2>
          <table className="min-w-full text-sm text-left text-gray-700">
            <thead>
              <tr className="bg-gray-200 text-gray-800">
                {Object.keys(excelData[0]).map((header) => (
                  <th key={header} className="px-4 py-2 font-semibold border">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {excelData.map((row, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  {Object.values(row).map((cell, j) => (
                    <td key={j} className="px-4 py-2 border">
                      {cell as string}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}


