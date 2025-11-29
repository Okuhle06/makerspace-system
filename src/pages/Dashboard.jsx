export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* SIDEBAR */}
      <aside className="w-64 bg-white shadow-md p-6">
        <h2 className="text-xl font-bold mb-6">Makerspace</h2>

        <nav className="flex flex-col gap-4">
          <a className="text-gray-700 hover:text-blue-600" href="#">Dashboard</a>
          <a className="text-gray-700 hover:text-blue-600" href="#">Book Equipment</a>
          <a className="text-gray-700 hover:text-blue-600" href="#">My Bookings</a>
          <a className="text-gray-700 hover:text-blue-600" href="#">Logout</a>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-10">
        <h1 className="text-2xl font-bold mb-6">Available Equipment</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* MOCK DATA CARDS */}
          <div className="p-6 bg-white rounded-lg shadow">
            <h3 className="text-lg font-semibold">Laser Cutter</h3>
            <p className="text-gray-600">Available this week</p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              Book Now
            </button>
          </div>

          <div className="p-6 bg-white rounded-lg shadow">
            <h3 className="text-lg font-semibold">3D Printer</h3>
            <p className="text-gray-600">High demand — limited slots</p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              Book Now
            </button>
          </div>

          <div className="p-6 bg-white rounded-lg shadow">
            <h3 className="text-lg font-semibold">Woodworking Bench</h3>
            <p className="text-gray-600">Open all week</p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              Book Now
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
