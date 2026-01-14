import React from "react";
import { useSettings } from "../context/SettingsContext";

const SettingsPage = () => {
  const {
    darkMode,
    setDarkMode,
    themeColor,
    setThemeColor,
    fontFamily,
    setFontFamily,
  } = useSettings();

  const colors = [
    "none",
    "blue",
    "green",
    "purple",
    "red",
    "orange",
    "teal",
    "pink",
  ];

  // 🅰️ Added More Font Styles
  const fonts = [
    { label: "Sans (Default)", value: "sans", style: "font-sans" },
    { label: "Serif", value: "serif", style: "font-serif" },
    { label: "Mono", value: "mono", style: "font-mono" },
    { label: "Poppins", value: "poppins", style: "font-[Poppins]" },
    { label: "Roboto", value: "roboto", style: "font-[Roboto]" },
  ];

  return (
    <div className="p-6 max-w-lg mx-auto bg-card shadow-lg rounded-2xl">
      <h2 className="text-2xl font-semibold mb-4">⚙️ UI Settings</h2>

      {/* 🌙 Dark Mode Toggle */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-lg font-medium">Dark Mode</span>
        <label className="inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-500 relative">
            <div className="absolute top-0.5 left-0.5 bg-white w-5 h-5 rounded-full transition-all peer-checked:translate-x-5"></div>
          </div>
        </label>
      </div>

      {/* 🎨 Theme Color Picker */}
      <div className="mb-6">
        <span className="text-lg font-medium">Theme Color</span>
        <div className="flex flex-wrap gap-3 mt-3">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => setThemeColor(color)}
              className={`relative w-9 h-9 rounded-full border-2 flex items-center justify-center transition-transform ${
                themeColor === color
                  ? "border-black scale-110"
                  : "border-gray-300 hover:scale-105"
              }`}
              style={{
                backgroundColor: color === "none" ? "transparent" : color,
              }}
            >
              {color === "none" && (
                <span className="text-xs text-gray-500">None</span>
              )}
              {themeColor === color && (
                <span className="absolute text-white text-lg font-bold">✔</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 🅰️ Font Family Picker */}
      <div className="mb-6">
        <span className="text-lg font-medium">Font Style</span>
        <div className="flex flex-wrap gap-3 mt-3">
          {fonts.map((f) => (
            <button
              key={f.value}
              onClick={() => setFontFamily(f.value)}
              className={`relative px-4 py-2 rounded-lg border transition-all ${
                f.style
              } ${
                fontFamily === f.value
                  ? "bg-gray-800 text-white border-gray-800"
                  : "border-gray-300 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {f.label}
              {fontFamily === f.value && (
                <span className="absolute top-0 right-1 text-white text-sm">
                  ✔
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-4">
        Your preferences are saved automatically.
      </p>
    </div>
  );
};

export default SettingsPage;
