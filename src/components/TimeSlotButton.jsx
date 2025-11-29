// src/components/TimeSlotButton.jsx
export default function TimeSlotButton({ time, selected, onClick, disabled }) {
  const baseStyles = "px-4 py-2 rounded-md font-medium border transition";

  const selectedStyles = selected
    ? "bg-blue-600 text-white border-blue-600"
    : "bg-white text-gray-800 border-gray-300 hover:bg-blue-100";

  const disabledStyles = disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer";

  return (
    <button
      className={`${baseStyles} ${selectedStyles} ${disabledStyles}`}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      type="button"
    >
      {time}
    </button>
  );
}
