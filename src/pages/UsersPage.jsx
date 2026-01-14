import React, { useEffect, useState } from "react";
import { useSettings } from "../context/SettingsContext"; // ✅ darkMode aur themeColor access ke liye

const UserPage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { darkMode, themeColor } = useSettings(); // ✅ context se darkMode aur themeColor le liya

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("Please login first");
          setLoading(false);
          return;
        }

        const res = await fetch("http://localhost:5000/api/users/profile", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        if (!res.ok)
          throw new Error(data.message || "Failed to fetch user data");

        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading)
    return (
      <p
        className={`text-center mt-10 ${
          darkMode ? "text-gray-300" : "text-gray-700"
        }`}
      >
        Loading user info...
      </p>
    );

  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;

  return (
    <div
      className={`max-w-md mx-auto mt-10 p-6 rounded-2xl shadow-lg transition-all duration-300 
      ${
        darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-800"
      } border-t-4`}
      style={{ borderColor: themeColor }} // ✅ accent color
    >
      <h2
        className={`text-2xl font-semibold mb-4`}
        style={{ color: themeColor }}
      >
        👤 User Profile
      </h2>

      <div className="space-y-2">
        <p>
          <strong>Name:</strong> {user.name}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Role:</strong> {user.role}
        </p>
        <p>
          <strong>Joined:</strong> {new Date(user.createdAt).toLocaleString()}
        </p>
      </div>
    </div>
  );
};

export default UserPage;
