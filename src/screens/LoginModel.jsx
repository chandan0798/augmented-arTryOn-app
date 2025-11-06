import React, { useState } from "react";
import Register from "../screens/Register";
import ForgotPassword from "../screens/ForgotPassword";

const LoginModal = ({ onClose }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [isForgot, setIsForgot] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (isRegister)
    return <Register onClose={onClose} onBack={() => setIsRegister(false)} />;

  if (isForgot)
    return <ForgotPassword onClose={onClose} onBack={() => setIsForgot(false)} />;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
      <div className="bg-white rounded-xl shadow-lg w-96 p-8 relative animate-fadeIn">
        {/* ❌ Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-lg"
        >
          ✕
        </button>

        <h2 className="text-2xl font-semibold text-center mb-2">Login</h2>
        <p className="text-gray-500 text-center mb-6">
          Enter your email below to login to your account.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            console.log("Logging in with:", email, password);
          }}
          className="space-y-5"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="john.doe@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Password123"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition"
          >
            Sign In
          </button>
        </form>

        <div className="flex justify-between mt-4 text-sm text-gray-600">
          <button onClick={() => setIsForgot(true)} className="hover:text-blue-600">
            Forgot Password?
          </button>
          <button
            onClick={() => setIsRegister(true)}
            className="hover:text-blue-600"
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
