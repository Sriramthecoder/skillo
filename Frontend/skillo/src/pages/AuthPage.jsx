import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 Add this

export default function AuthPage() {
  const navigate = useNavigate(); // 👈 Initialize navigate
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🚀 Navigate directly to dashboard — no validation
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-purple-400 via-purple-300 to-blue-300 flex items-center justify-center p-6">
      <div className="w-full max-w-md p-8 bg-white/20 backdrop-blur-lg rounded-3xl border border-white/30 shadow-2xl">

        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-5">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
            S
          </div>
          <span className="text-2xl font-bold text-gray-900">Skillo</span>
        </div>

        {/* Header */}
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-2">
          {isLogin ? "Welcome Back" : "Create an Account"}
        </h2>
        <p className="text-center text-gray-700 text-sm mb-6">
          {isLogin
            ? "Log in to access your dashboard."
            : "Sign up and get started today."}
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block mb-1 font-semibold text-gray-900">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full rounded-lg bg-white/70 border px-4 py-3 focus:ring-2 focus:ring-purple-600 outline-none"
              />
            </div>
          )}

          <div>
            <label className="block mb-1 font-semibold text-gray-900">
              Email Address
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full rounded-lg bg-white/70 border px-4 py-3 focus:ring-2 focus:ring-purple-600 outline-none"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold text-gray-900">
              Password
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="w-full rounded-lg bg-white/70 border px-4 py-3 focus:ring-2 focus:ring-purple-600 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-lg hover:scale-105 transition"
          >
            {isLogin ? "Log In" : "Sign Up"}
          </button>
        </form>

        {/* Toggle */}
        <div className="mt-6 text-center text-sm text-gray-800">
          {isLogin ? (
            <>
              Don’t have an account?{" "}
              <span
                onClick={() => setIsLogin(false)}
                className="text-blue-800 font-bold hover:underline cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setIsLogin(false);
                  }
                }}
              >
                Sign up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setIsLogin(true)}
                className="text-blue-800 font-bold hover:underline cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setIsLogin(true);
                  }
                }}
              >
                Login
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}