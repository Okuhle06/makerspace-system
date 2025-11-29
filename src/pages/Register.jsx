import Input from "../components/Input";

export default function Register() {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg p-8 rounded-xl w-full max-w-md">
        
        <h2 className="text-3xl font-bold text-blue-600 mb-6 text-center">
          Create Account
        </h2>

        <Input label="Full Name" placeholder="Enter your full name" />
        <Input label="Email" placeholder="Enter your email" type="email" />
        <Input label="Password" placeholder="Enter your password" type="password" />

        <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition mt-4">
          Register
        </button>

        <p className="text-center mt-4 text-gray-600">
          Already have an account?
          <a href="#" className="text-blue-600 font-semibold ml-1">Login</a>
        </p>
      </div>
    </div>
  );
}
