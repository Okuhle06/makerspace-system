export default function Booking() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-2xl mx-auto bg-white p-8 shadow rounded-lg">

        {/* TITLE */}
        <h1 className="text-2xl font-bold mb-6">Book Equipment</h1>

        {/* EQUIPMENT DROPDOWN */}
        <label className="block mb-2 font-medium">Select Equipment</label>
        <select className="w-full border p-3 rounded mb-6">
          <option>Laser Cutter</option>
          <option>3D Printer</option>
          <option>Woodworking Bench</option>
        </select>

        {/* DATE INPUT */}
        <label className="block mb-2 font-medium">Select Date</label>
        <input
          type="date"
          className="w-full border p-3 rounded mb-6"
        />

        {/* TIME SLOTS */}
        <label className="block mb-2 font-medium">Select Time Slot</label>
        <div className="grid grid-cols-2 gap-4 mb-8">

          <button className="p-3 bg-blue-600 text-white rounded hover:bg-blue-700">
            09:00 - 10:00
          </button>

          <button className="p-3 bg-blue-600 text-white rounded hover:bg-blue-700">
            10:00 - 11:00
          </button>

          <button className="p-3 bg-blue-600 text-white rounded hover:bg-blue-700">
            13:00 - 14:00
          </button>

          <button className="p-3 bg-blue-600 text-white rounded hover:bg-blue-700">
            14:00 - 15:00
          </button>

        </div>

        {/* CONFIRM BUTTON */}
        <button className="w-full p-4 bg-green-600 text-white rounded hover:bg-green-700">
          Confirm Booking
        </button>

      </div>
    </div>
  );
}
