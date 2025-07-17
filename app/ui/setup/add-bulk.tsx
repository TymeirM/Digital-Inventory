import Link from "next/link";

export default function AddBulkPage() {
  return (
    <main className="p-35">
      <div className="mb-6 rounded-lg border border-gray-300 bg-white p-6 shadow-sm">
        <p className="text-center text-sm font-medium text-gray-800">
          Please download and use this template when importing via Excel.{' '}
          <a href="#" className="text-blue-600 hover:underline">
            Link
          </a>
        </p>
      </div>

      <div className="flex justify-center gap-4">
        <Link
          href="/navigation/home"
          className="flex items-center justify-center rounded-lg bg-black px-6 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Download Template
        </Link>
        <Link
          href="/navigation/home"
          className="flex items-center justify-center rounded-lg bg-black px-6 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Import via Excel
        </Link>
      </div>
    </main>
  );
}


