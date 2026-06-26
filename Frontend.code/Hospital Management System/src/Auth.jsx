import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "./Navbar";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const [user, setUser] = useState({
    firstname: "",
    lastname: "",
    age: "",
    mobile: "",
    username: "",
    password: "",
    role: "",
  });

  const [rePassword, setRePassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
    setError("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    if (user.password !== rePassword) {
      setError("Passwords do not match.");
      return;
    }
    try {
      setLoading(true);
      await axios.post("http://localhost:8085/register", user);
      alert("Registration Successful");
      setIsLogin(true);
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:8085/login", user);
      if (!res.data) {
        setError("Invalid credentials. Please try again.");
        return;
      }
      const role = res.data.role;
      localStorage.setItem("token", "true");
      localStorage.setItem("role", role);
      if (role === "DOCTOR") navigate("/doctor");
      else if (role === "PATIENT") navigate("/admin");
    } catch {
      setError("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* ── Back Button ── */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors no-underline mb-8"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </Link>

        {/* ── Auth Card ── */}
        <div className="flex items-start justify-center">
          <div className="bg-white border border-slate-100 shadow-sm rounded-3xl w-full max-w-md p-8">

            {/* Header */}
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-sm">
                <img
                  src="src/assets/logo.png"
                  alt="logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-2xl font-bold text-slate-800">
                {isLogin ? "Welcome back" : "Create account"}
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                {isLogin
                  ? "Sign in to your hospital account"
                  : "Register as a doctor or patient"}
              </p>
            </div>

            {/* Toggle Tabs */}
            <div className="flex bg-slate-100 rounded-xl p-1 mb-6">
              <button
                onClick={() => { setIsLogin(true); setError(""); }}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${isLogin
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                  }`}
              >
                Login
              </button>
              <button
                onClick={() => { setIsLogin(false); setError(""); }}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${!isLogin
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                  }`}
              >
                Register
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-rose-50 border border-rose-100 text-rose-600 text-sm rounded-xl px-4 py-3 mb-4">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={isLogin ? handleLogin : handleRegister} className="space-y-3">

              {!isLogin && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-slate-500 mb-1 block">First Name</label>
                      <input
                        required
                        name="firstname"
                        placeholder="John"
                        onChange={handleChange}
                        className="w-full border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none px-3 py-2.5 rounded-xl text-sm text-slate-800 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-500 mb-1 block">Last Name</label>
                      <input
                        required
                        name="lastname"
                        placeholder="Doe"
                        onChange={handleChange}
                        className="w-full border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none px-3 py-2.5 rounded-xl text-sm text-slate-800 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-slate-500 mb-1 block">Age</label>
                      <input
                        required
                        type="number"
                        name="age"
                        placeholder="25"
                        onChange={handleChange}
                        className="w-full border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none px-3 py-2.5 rounded-xl text-sm text-slate-800 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-500 mb-1 block">Mobile</label>
                      <input
                        required
                        name="mobile"
                        placeholder="9876543210"
                        onChange={handleChange}
                        className="w-full border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none px-3 py-2.5 rounded-xl text-sm text-slate-800 transition-colors"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Username</label>
                <input
                  required
                  name="username"
                  placeholder="Enter username"
                  onChange={handleChange}
                  className="w-full border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none px-3 py-2.5 rounded-xl text-sm text-slate-800 transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Password</label>
                <input
                  required
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  onChange={handleChange}
                  className="w-full border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none px-3 py-2.5 rounded-xl text-sm text-slate-800 transition-colors"
                />
              </div>

              {!isLogin && (
                <>
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">Re-enter Password</label>
                    <input
                      required
                      type="password"
                      placeholder="Confirm password"
                      onChange={(e) => setRePassword(e.target.value)}
                      className="w-full border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none px-3 py-2.5 rounded-xl text-sm text-slate-800 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">Role</label>
                    <select
                      required
                      name="role"
                      onChange={handleChange}
                      className="w-full border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none px-3 py-2.5 rounded-xl text-sm text-slate-700 transition-colors"
                    >
                      <option value="">Select Role</option>
                      <option value="DOCTOR">Doctor</option>
                      <option value="PATIENT">Patient</option>
                    </select>
                  </div>
                </>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 rounded-xl text-white font-semibold text-sm mt-2 transition-all ${loading
                    ? "opacity-60 cursor-not-allowed"
                    : isLogin
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-emerald-600 hover:bg-emerald-700"
                  }`}
              >
                {loading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
              </button>

            </form>

            {/* Footer switch */}
            <p className="text-center text-slate-400 text-xs mt-5">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                onClick={() => { setIsLogin(!isLogin); setError(""); }}
                className="text-blue-600 font-medium hover:underline"
              >
                {isLogin ? "Register here" : "Login here"}
              </button>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}