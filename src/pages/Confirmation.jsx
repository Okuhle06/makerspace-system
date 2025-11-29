// src/pages/Confirmation.jsx

export default function Confirmation() {
  const equipment = "Laser Cutter";
  const date = "2025-12-01";
  const time = "10:00 - 11:00";

  function handleBackToBookings() {
    alert("Go back to bookings screen (implement navigation)");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col justify-center items-center">
      <div className="bg-white max-w-md w-full rounded-lg shadow-lg p-8 text-center">

        {/* Success Icon */}
        <svg
          className="mx-auto mb-6 w-24 h-24 text-green-500 animate-pulse"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>

        <h1 className="text-3xl font-bold mb-4 text-green-700">Booking Confirmed!</h1>

        <p className="mb-6 text-gray-700">
          You have successfully booked the <strong>{equipment}</strong> on <strong>{date}</strong> at <strong>{time}</strong>.
        </p>

        <button
          onClick={handleBackToBookings}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded"
        >
          Back to Bookings
        </button>

        <a
          href="#"
          onClick={() => alert("Navigate to My Bookings (implement navigation)")}
          className="text-blue-600 hover:underline cursor-pointer block text-center mt-4"
        >
          View My Bookings
        </a>
      </div>
    </div>
  );
}
