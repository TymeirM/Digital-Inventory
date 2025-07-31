import { fetchLog } from "@/app/lib/data";

export default async function ActivityLogPage() {
  const logs = await fetchLog();

  
  return (
    <div className="max-w-6xl mx-auto p-6 bg-white text-gray-800">
      <h1 className="text-2xl font-bold mb-6">Activity Log</h1>

      <table className="w-full border text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2 text-left">Timestamp</th>
            <th className="px-4 py-2 text-left">User</th>
            <th className="px-4 py-2 text-left">Action</th>
            <th className="px-4 py-2 text-left">Entity</th>
            <th className="px-4 py-2 text-left">Details</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log: any) => {
            let details;
            try {
              details = JSON.parse(log.details); // Convert JSON string
            } catch {
              details = log.details; // fallback if invalid
            }

            return (
              <tr key={log.log_id} className="border-t">
                <td className="px-4 py-2">
                    {new Date(log.created_at).toLocaleString('en-US', { timeZone: 'UTC' })}
                    </td>
                <td className="px-4 py-2">
                  {log.first_name} {log.last_name}
                </td>
                <td className="px-4 py-2">{log.action}</td>
                <td className="px-4 py-2">
                  {log.target_category} 
                </td>
                <td className="px-4 py-2 text-gray-600">
                {typeof details === "object"
                  ? Object.entries(details)
                      .map(([k, v]) => {
                        if (typeof v === "object") {
                          // pretty print nested objects
                          return `${k}: ${JSON.stringify(v)}`;
                        }
                        return `${k}: ${v}`;
                      })
                      .join(", ")
                  : details}
              </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
