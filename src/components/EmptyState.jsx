// src/components/EmptyState.jsx
export default function EmptyState({ message = "No data to display." }) {
  return (
    <div className="text-center text-gray-500 py-8">
      {message}
    </div>
  );
}
