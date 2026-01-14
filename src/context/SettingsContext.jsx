import { createContext, useContext, useState, useEffect } from "react";

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("darkMode") === "true"
  );
  const [themeColor, setThemeColor] = useState(
    () => localStorage.getItem("themeColor") || "blue"
  );
  const [fontFamily, setFontFamily] = useState(
    () => localStorage.getItem("fontFamily") || "sans"
  );

  // 🌙 Dark Mode
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // 🎨 Theme Color Accent
  useEffect(() => {
    const root = document.documentElement;
    if (themeColor === "none") {
      root.style.setProperty("--accent-color", "#3b82f6"); // default blue accent
    } else {
      root.style.setProperty("--accent-color", themeColor);
    }
    localStorage.setItem("themeColor", themeColor);
  }, [themeColor]);

  // 🅰️ Font Style
  useEffect(() => {
    let font;
    switch (fontFamily) {
      case "serif":
        font = "serif";
        break;
      case "mono":
        font = "monospace";
        break;
      case "poppins":
        font = "'Poppins', sans-serif";
        break;
      case "roboto":
        font = "'Roboto', sans-serif";
        break;
      default:
        font = "Inter, sans-serif";
    }
    document.body.style.fontFamily = font;
    localStorage.setItem("fontFamily", fontFamily);
  }, [fontFamily]);

  return (
    <SettingsContext.Provider
      value={{
        darkMode,
        setDarkMode,
        themeColor,
        setThemeColor,
        fontFamily,
        setFontFamily,
      }}
    >
      <div
        className={`min-h-screen transition-all duration-300 ${
          darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
        }`}
        style={{
          color: darkMode ? "#ffffff" : "#111827",
          backgroundColor: darkMode ? "#0f172a" : "#ffffff",
        }}
      >
        {children}
      </div>
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
