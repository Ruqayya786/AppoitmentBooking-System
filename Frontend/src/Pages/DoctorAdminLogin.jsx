import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function DoctorAdminLogin() {
  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Dummy credentials
  const dummyCredentials = {
    admin: { email: "admin@test.com", password: "admin123" },
    doctor: { email: "doctor@test.com", password: "doctor123" },
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (email && password) {
      const { email: dummyEmail, password: dummyPassword } = dummyCredentials[role];

      if (email === dummyEmail && password === dummyPassword) {
        if (role === "admin") {
          navigate("/dashboard/admin-dashboard");
        } else {
          navigate("/dashboard/doctor-dashboard");
        }
      } else {
        alert("Invalid email or password");
      }
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
        
        {/* Header */}
        <div className="p-6 text-center bg-gradient-to-r from-blue-700 via-cyan-600 to-cyan-400 text-white">
          <h2 className="text-2xl font-bold">Welcome Back</h2>
          <p className="text-sm mt-1">Login as Admin or Doctor</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="p-6">
          
          {/* Role Selector */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Select Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="admin">Admin</option>
              <option value="doctor">Doctor</option>
            </select>
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-700 via-cyan-600 to-cyan-400 hover:opacity-90 text-white font-semibold py-2 rounded-lg transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default DoctorAdminLogin;
