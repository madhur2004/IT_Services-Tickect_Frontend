import { useState } from "react";
import axios from "axios";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/users/register`, form);
      alert("Signup successful! Please login.");
      window.location.href = "/login";
    } catch (err) {
      console.log("Signup Error:", err.response?.data);
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full bg-gray-100 dark:bg-[#0B1221] transition-colors duration-300">
      <form
        onSubmit={handleSignup}
        className="bg-white dark:bg-[#1A2335] p-8 rounded-2xl shadow-2xl w-[90%] sm:w-[400px] md:w-[420px] border border-gray-200 dark:border-gray-700 text-center"
      >
        <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
          ✨ Create an Account
        </h2>

        <div className="space-y-4 text-left">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* ✅ Fixed dropdown for dark mode */}
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
              user
            </option>
            <option className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
              admin
            </option>
            <option className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
              agent
            </option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full mt-6 bg-blue-300 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-all duration-300 shadow-md"
        >
          Sign Up
        </button>

        <p className="text-center text-gray-700 dark:text-gray-300 mt-4 text-sm">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Log in
          </a>
        </p>
      </form>
    </div>
  );
}
