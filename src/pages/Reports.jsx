// src/pages/Reports.jsx
import { useState } from 'react';
import Input from '../components/Input';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';

export default function Reports() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState(null);

  const mockData = [
    { id: 1, equipment: 'Laser Cutter', bookings: 15 },
    { id: 2, equipment: '3D Printer', bookings: 23 },
    { id: 3, equipment: 'Woodworking Bench', bookings: 8 },
  ];

  const generateReport = () => {
    if (!startDate || !endDate) {
      alert('Please select both start and end dates');
      return;
    }
    setLoading(true);
    setReportData(null);

    setTimeout(() => {
      if (startDate <= endDate) {
        setReportData(mockData);
      } else {
        setReportData([]);
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">Reports</h1>

      <div className="bg-white p-6 rounded-lg shadow-md">
        {/* Inputs stacked */}
        <div className="flex flex-col gap-6 mb-8">
          <Input
            label="Start Date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            placeholder="Select start date"
          />
          <Input
            label="End Date"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            placeholder="Select end date"
          />
        </div>

        {/* Centered button */}
        <div className="flex justify-center">
          <Button
            label={loading ? 'Generating...' : 'Generate Report'}
            onClick={generateReport}
            disabled={loading}
            className={`${loading ? 'bg-gray-400 cursor-not-allowed' : ''} w-full max-w-xs`}
          />
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-600 mt-6">Loading report data...</p>
        )}

        {/* Table or empty state */}
        {!loading && reportData && reportData.length > 0 && (
          <table className="w-full border-collapse border border-gray-300 mt-8 text-left rounded-md overflow-hidden">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3">Equipment</th>
                <th className="p-3">Number of Bookings</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map(({ id, equipment, bookings }) => (
                <tr key={id} className="odd:bg-white even:bg-gray-50">
                  <td className="p-3 border-t border-gray-300">{equipment}</td>
                  <td className="p-3 border-t border-gray-300">{bookings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!loading && reportData && reportData.length === 0 && (
          <EmptyState message="No bookings found for the selected date range." />
        )}
      </div>
    </div>
  );
}
