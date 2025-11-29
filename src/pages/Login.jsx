import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm bg-white p-6 rounded-lg shadow-md space-y-4">
        <h1 className="text-2xl font-bold text-center">Login</h1>

        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />

        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />

        <Button label="Login" className="w-full" />

        <p className="text-center text-sm text-blue-600 hover:underline cursor-pointer">
          Forgot password?
        </p>

        <p className="text-center text-sm">
          Don't have an account?{" "}
          <span className="text-blue-600 hover:underline cursor-pointer">Create Account</span>
        </p>
      </div>
    </div>
  );
}
