"use client";
import { useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { useSettings } from "../context/SettingsContext"; // ✅ import for theme & dark mode

export default function AiAgent() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((state) => state.user);
  const { darkMode, themeColor } = useSettings(); // ✅ use settings context

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/ai/generate",
        { query: input, email: user?.email },
        {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
        }
      );

      setResult(response.data.ai);
    } catch (error) {
      console.error("AI Error:", error);
      alert("Failed to fetch AI response");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`p-6 min-h-screen transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      <h1
        className="text-3xl font-bold mb-6 flex items-center gap-2"
        style={{ color: themeColor }}
      >
        🤖 AI Agent — Ticket Analyzer
      </h1>

      {/* 🧠 Input Form */}
      <form
        onSubmit={handleSubmit}
        className={`space-y-4 max-w-2xl ${
          darkMode ? "bg-gray-800" : "bg-white"
        } p-6 rounded-2xl shadow-md border border-border`}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your issue or ticket here..."
          rows={5}
          className={`w-full p-3 rounded-lg border border-border text-sm focus:outline-none focus:ring-2`}
          style={{
            backgroundColor: darkMode ? "#1f2937" : "#f9fafb",
            color: darkMode ? "#f3f4f6" : "#111827",
            borderColor: darkMode ? "#374151" : "#d1d5db",
            outlineColor: themeColor,
          }}
        />
        <button
          type="submit"
          disabled={loading}
          className={`px-5 py-2 rounded-lg font-semibold transition-all duration-200
              bg-blue-600 text-white hover:bg-blue-700 shadow-md
              dark:bg-blue-200 dark:text-blue-900 dark:hover:bg-blue-300
              disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {loading ? "Analyzing..." : "Generate AI Analysis"}
        </button>
      </form>

      {/* 🤖 AI Result Box */}
      {result && (
        <div
          className={`mt-6 p-6 rounded-2xl shadow-md border max-w-2xl transition-all duration-300 ${
            darkMode
              ? "bg-gray-800 border-gray-700"
              : "bg-white border-gray-200"
          }`}
        >
          <h2
            className="text-xl font-semibold mb-4"
            style={{ color: themeColor }}
          >
            AI Analysis Result
          </h2>

          <div className="space-y-2 text-sm">
            <p>
              <strong>Summary:</strong> {result.summary}
            </p>
            <p>
              <strong>Sentiment:</strong> {result.sentiment}
            </p>
            <p>
              <strong>Urgency:</strong> {result.urgency}
            </p>
            <p>
              <strong>Recommendation:</strong> {result.recommendation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
