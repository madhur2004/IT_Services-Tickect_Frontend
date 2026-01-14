import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/user/userSlice";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/users/login`,
        { email, password }
      );

      // ✅ Store user + token
      localStorage.setItem("user", JSON.stringify(res.data));
      localStorage.setItem("token", res.data.token);

      // ✅ Update Redux store
      dispatch(loginSuccess(res.data));

      alert("Login successful!");
      window.location.href = "/user"; // redirect to user page
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full bg-gray-100 dark:bg-[#0B1221] transition-colors duration-300">
      <form
        onSubmit={handleLogin}
        className="bg-white dark:bg-[#1A2335] p-8 rounded-2xl shadow-2xl w-[90%] sm:w-[400px] md:w-[420px] border border-gray-200 dark:border-gray-700 text-center"
      >
        <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
          🔐 Login to Your Account
        </h2>

        <div className="space-y-4 text-left">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full mt-6 bg-blue-300 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-all duration-300 shadow-md"
        >
          Login
        </button>

        <p className="text-center text-gray-700 dark:text-gray-300 mt-4 text-sm">
          Don’t have an account?{" "}
          <a
            href="/signup"
            className="text-blue-400 dark:text-blue-400 hover:underline"
          >
            Sign up
          </a>
        </p>
      </form>
    </div>
  );
}
