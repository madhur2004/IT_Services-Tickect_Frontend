"use client";

import { Search, Bell, Menu, LogOut } from "lucide-react";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/user/userSlice";
import { Link } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";
//import { setSearchQuery } from "../features/tickets/ticketsSlice";

export default function Navbar({ onMenuClick }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const { darkMode, setDarkMode, themeColor } = useSettings();

  const handleLogout = () => {
    dispatch(logout());
    window.location.href = "/";
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    alert(`Searching for: ${searchQuery}`);
    setSearchQuery("");
  };

  return (
    <nav
      className={`sticky top-0 h-16 flex items-center justify-between px-6 z-30 transition-colors duration-300 
      ${
        darkMode
          ? `bg-gray-900 text-white border-${themeColor}-500`
          : `bg-white text-black border-${themeColor}-500`
      } 
      border-b-4 shadow-md`}
    >
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          <Menu size={20} className="text-foreground" />
        </button>

        {/* ✅ Search Bar */}
        <form
          onSubmit={handleSearch}
          className={`hidden md:flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors 
            ${
              darkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-gray-100 border-gray-300"
            }
            w-72 focus-within:ring-2 focus-within:ring-${themeColor}-500`}
        >
          <Search
            size={18}
            className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tickets..."
            className={`bg-transparent outline-none text-sm w-full ${
              darkMode ? "text-white placeholder-gray-400" : "text-black"
            }`}
          />
        </form>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* 🌙 Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-2 rounded-lg border border-${themeColor}-500 transition-colors ${
            darkMode ? "bg-gray-700 text-white" : "bg-gray-200 text-black"
          }`}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        {!user ? (
          <>
            <Link
              to="/login"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Sign Up
            </Link>
          </>
        ) : (
          <>
            <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors relative">
              <Bell size={20} className="text-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-linear-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="hidden sm:inline text-sm font-medium">
                  {user.name}
                </span>
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg py-2 z-50">
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </nav>
  );
}
