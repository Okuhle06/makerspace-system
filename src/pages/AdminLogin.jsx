// src/pages/AdminLogin.jsx
import { useState } from 'react';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function validateEmail(email) {
    // Simple email regex
    return /\S+@\S+\.\S+/.test(email);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Both email and password are required.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    alert('Admin logged in successfully (implement real auth)');
    // Proceed with login logic here
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow">

        <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <label htmlFor="email" className="font-semibold">Email</label>
          <input
            id="email"
            type="email"
            className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="admin@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password" className="font-semibold">Password</label>
          <input
            id="password"
            type="password"
            className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="text-red-600 text-sm font-semibold">{error}</p>
          )}

          <button
            type="submit"
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded font-semibold transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
