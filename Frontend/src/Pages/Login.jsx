import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        alert(error.message);
      } else {
        console.log("Login successful:", data);
        navigate("/dashboard", { replace: true });
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-[400px] bg-white p-8 rounded-2xl shadow-md border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-800 mb-1">
          Patient Login
        </h2>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label className="text-sm text-gray-700">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 mt-1"
            />
          </div>

          <div>
            <label className="text-sm text-gray-700">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 mt-1"
            />
          </div>

          <div className="text-right">
            <Link
              to="/forgot-password"
              className="text-cyan-600 hover:underline text-sm"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg font-medium transition disabled:opacity-50 focus:outline-none 
              p-3 bg-gradient-to-r from-blue-700 via-cyan-600 to-cyan-200 text-white text-lg hover:opacity-90"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

       
        </form>
      </div>
    </div>
  );
}

export default Login;
