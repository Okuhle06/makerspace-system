// src/components/ErrorMessage.jsx
export default function ErrorMessage({ message }) {
  if (!message) return null;
  return (
    <p className="text-red-600 text-sm font-semibold mt-2">{message}</p>
  );
}
