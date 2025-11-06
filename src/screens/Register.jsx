// import React from "react";

// const Register = ({ onClose, onBack }) => {
//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50 backdrop-blur-sm">
//       <div className="bg-white rounded-xl shadow-lg w-96 p-8 relative">
//         {/* Close */}
//         <button
//           onClick={onClose}
//           className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-lg"
//         >
//           ✕
//         </button>

//         <h2 className="text-2xl font-semibold text-center mb-2">Register</h2>
//         <p className="text-gray-500 text-center mb-6">
//           Create your account to get started.
//         </p>

//         <form className="space-y-4">
//           <input type="text" placeholder="Name" className="w-full border rounded-md px-3 py-2" />
//           <input type="email" placeholder="Email" className="w-full border rounded-md px-3 py-2" />
//           <input type="password" placeholder="Password" className="w-full border rounded-md px-3 py-2" />
//           <input type="password" placeholder="Confirm Password" className="w-full border rounded-md px-3 py-2" />
//           <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition">
//             Register
//           </button>
//         </form>

//         <p className="text-center text-sm text-gray-600 mt-4">
//           Already have an account?{" "}
//           <button onClick={onBack} className="text-blue-600 hover:underline">
//             Login
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Register;


import React from "react";

const Register = ({ onClose, onBack }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
      <div className="bg-white rounded-xl shadow-lg w-96 p-8 relative animate-fadeIn">
        {/* ❌ Close Button */}
        <button
          onClick={onClose} // ✅ goes back to Home.jsx by calling onClose()
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-lg"
        >
          ✕
        </button>

        <h2 className="text-2xl font-semibold text-center mb-2">Register</h2>
        <p className="text-gray-500 text-center mb-6">
          Create your account to get started.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            console.log("Registering...");
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              placeholder="john.doe@example.com"
              className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{" "}
          <button onClick={onBack} className="text-blue-600 hover:underline">
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;
