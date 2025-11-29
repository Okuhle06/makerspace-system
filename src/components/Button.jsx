// src/components/Button.jsx
export default function Button({ label, onClick, type = "button", className = "", variant = "primary", disabled = false }) {
  const baseStyles = "px-4 py-2 rounded-md font-medium transition";

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800",
    secondary: "bg-gray-300 text-gray-700 hover:bg-gray-400 active:bg-gray-500",
  };

  const disabledStyles = disabled ? "bg-gray-400 cursor-not-allowed hover:none active:none" : "";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${disabledStyles} ${className}`}
    >
      {label}
    </button>
  );
}
