import React, { useMemo } from 'react';
import { UnifiedSchema } from '../api/dataConsolidationApi';

interface UnifiedSchemaTableProps {
  data: UnifiedSchema[];
}

// Utility function to safely stringify JSON data for display
function safeJsonStringify(data: any): string {
  try {
    return JSON.stringify(data, null, 2);
  } catch {
    return 'Error displaying data';
  }
}

export const UnifiedSchemaTable: React.FC<UnifiedSchemaTableProps> = ({ data }) => {
  const columns = useMemo(() => [
    { key: 'id', label: 'ID' },
    { key: 'patientId', label: 'Patient ID' },
    { key: 'recordType', label: 'Record Type' },
    { key: 'sourceSystem', label: 'Source System' },
    { key: 'lastUpdated', label: 'Last Updated' },
  ], []);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="text-left py-2 px-4 border-b border-gray-300"
              >
                {col.label}
              </th>
            ))}
            <th className="text-left py-2 px-4 border-b border-gray-300">Data Preview</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id} className="even:bg-gray-50">
              <td className="py-2 px-4 border-b border-gray-300">{item.id}</td>
              <td className="py-2 px-4 border-b border-gray-300">{item.patientId}</td>
              <td className="py-2 px-4 border-b border-gray-300">{item.recordType}</td>
              <td className="py-2 px-4 border-b border-gray-300">{item.sourceSystem}</td>
              <td className="py-2 px-4 border-b border-gray-300">{new Date(item.lastUpdated).toLocaleString()}</td>
              <td className="py-2 px-4 border-b border-gray-300 text-xs break-words max-w-xs">
                <pre>{safeJsonStringify(item.data)}</pre>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
