'use client';
import { useState } from 'react';
import ReportPreview from '@/app/ui/report/report-preview';
import { useRouter } from 'next/navigation';

export default function SearchResultsWithReport({
  items,
  query,
}: {
  items: any[];
  query: any;
}) {
  const [showReport, setShowReport] = useState(false);
  const router = useRouter();

  if (items.length === 0) return null;

  const handleFullReport = () => {
    // Pass filters to full-report page to regenerate full report
    router.push(`/navigation/report/full-report?query=${encodeURIComponent(query)}`);

    };
  

  return (
    <div className="flex flex-col items-center mt-8 w-full max-w-md">
      <div className="flex items-center gap-4 mb-4">
        <p className="text-gray-500">{items.length} items found.</p>

        <button
          onClick={() => setShowReport(!showReport)}
          className="flex h-[30px] items-center justify-center gap-2 rounded-md bg-blue-500 px-3 text-sm font-medium text-white hover:bg-blue-600"
        >
          {showReport ? 'Hide Preview' : 'Generate Preview Report'}
        </button>

        <button
          onClick={handleFullReport}
          className="flex h-[30px] items-center justify-center gap-2 rounded-md bg-green-500 px-3 text-sm font-medium text-white hover:bg-green-600"
        >
          Generate Full Report
        </button>
      </div>

      {showReport && (
        <div className="mt-6 w-full max-w-6xl">
          <ReportPreview items={items} />
        </div>
      )}
    </div>
  );
}
