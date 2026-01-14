import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { jsPDF } from "jspdf";

function AiReportGenerator() {
  const [prompt, setPrompt] = useState("");
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim())
      return alert("Please enter a topic to generate report.");

    setLoading(true);
    setReport("");

    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const email = user?.email || "admin@example.com";

      const response = await fetch("http://localhost:5000/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: prompt, email }),
      });

      const data = await response.json();
      if (response.ok) {
        setReport(data.aiResponse);
      } else {
        alert(data.message || "Failed to generate report");
      }
    } catch (error) {
      console.error(error);
      alert("Server error while generating report.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!report) return;

    const doc = new jsPDF({
      orientation: "p",
      unit: "pt",
      format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 40;
    const maxLineWidth = pageWidth - margin * 2;
    const lineHeight = 18;
    const fontSize = 12;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(fontSize);

    // ✅ Proper line wrapping
    const lines = doc.splitTextToSize(report, maxLineWidth);
    let y = margin;

    lines.forEach((line) => {
      if (y + lineHeight > pageHeight - margin) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin, y);
      y += lineHeight;
    });

    doc.save(`AI_Report_${Date.now()}.pdf`);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 transition-colors duration-300">
      <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
        🧠 AI Report Generator
      </h2>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter a topic (e.g., Website Performance, Monthly Sales)..."
        className="w-full border rounded-lg p-3 h-28 mb-4 bg-gray-50 text-gray-900 dark:bg-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
      />

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-60 transition-all"
      >
        {loading ? "Generating..." : "Generate Report"}
      </button>

      {report && (
        <div className="mt-6 p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
          <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-200">
            📄 Generated Report:
          </h3>

          {/* Markdown content styled manually (not just prose) */}
          <div className="text-gray-800 dark:text-gray-100 leading-relaxed space-y-3">
            <ReactMarkdown>{report}</ReactMarkdown>
          </div>

          <button
            onClick={handleDownload}
            className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all"
          >
            ⬇️ Download PDF
          </button>
        </div>
      )}
    </div>
  );
}

export default AiReportGenerator;
