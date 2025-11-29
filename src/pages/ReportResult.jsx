// src/pages/ReportResult.jsx
import Button from '../components/Button';

const finalReportData = [
  { id: 1, equipment: 'Laser Cutter', bookings: 15, revenue: '$1500' },
  { id: 2, equipment: '3D Printer', bookings: 23, revenue: '$2300' },
  { id: 3, equipment: 'Woodworking Bench', bookings: 8, revenue: '$800' },
];

export default function ReportResult() {
  const exportPDF = () => {
    alert("Export to PDF functionality not implemented yet.");
  };

  const backToDashboard = () => {
    alert("Back to Dashboard functionality not implemented yet.");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">Report Results</h1>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <table className="w-full border-collapse border border-gray-300 text-left rounded-md overflow-hidden">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-3">Equipment</th>
              <th className="p-3">Bookings</th>
              <th className="p-3">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {finalReportData.map(({ id, equipment, bookings, revenue }) => (
              <tr key={id} className="odd:bg-white even:bg-gray-50">
                <td className="p-3 border-t border-gray-300">{equipment}</td>
                <td className="p-3 border-t border-gray-300">{bookings}</td>
                <td className="p-3 border-t border-gray-300">{revenue}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-center gap-4 mt-8">
          <Button label="Export PDF" onClick={exportPDF} variant="primary" />
          <Button label="Back to Dashboard" onClick={backToDashboard} variant="secondary" />
        </div>
      </div>
    </div>
  );
}
