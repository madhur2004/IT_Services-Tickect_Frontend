import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useSettings } from "../context/SettingsContext"; // ✅ for darkMode & themeColor

export default function Reports() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const { darkMode, themeColor } = useSettings(); // ✅ get dark mode & color

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const userData = JSON.parse(localStorage.getItem("user"));
        const token = userData?.token;

        if (!token) {
          console.error("⚠️ No token found in localStorage");
          setLoading(false);
          return;
        }

        const res = await axios.get("http://localhost:5000/api/tickets", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setTickets(res.data);
      } catch (err) {
        console.error("❌ Error fetching tickets:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  if (loading)
    return (
      <p
        className={`p-6 text-lg ${
          darkMode ? "text-gray-300" : "text-gray-700"
        }`}
      >
        Loading reports...
      </p>
    );

  // ✅ Stats
  const totalTickets = tickets.length;
  const resolvedTickets = tickets.filter((t) => t.status === "Resolved").length;
  const pendingTickets = totalTickets - resolvedTickets;

  // ✅ Monthly Chart Data
  const monthlyStats = {};
  tickets.forEach((t) => {
    const month = new Date(t.createdAt).toLocaleString("default", {
      month: "short",
    });

    if (!monthlyStats[month]) {
      monthlyStats[month] = { month, total: 0, resolved: 0, pending: 0 };
    }

    monthlyStats[month].total += 1;
    if (t.status === "Resolved") monthlyStats[month].resolved += 1;
    else monthlyStats[month].pending += 1;
  });

  const chartData = Object.values(monthlyStats);

  return (
    <div
      className={`p-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-800"
      } min-h-screen`}
    >
      <h1 className="text-3xl font-bold mb-6" style={{ color: themeColor }}>
        Reports Dashboard
      </h1>

      {/* ✅ Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div
          className={`p-6 rounded-2xl shadow border-t-4`}
          style={{
            borderColor: themeColor,
            background: darkMode ? "#1f2937" : "#dbeafe",
          }}
        >
          <h2 className="text-lg font-semibold">Total Tickets</h2>
          <p className="text-3xl font-bold" style={{ color: themeColor }}>
            {totalTickets}
          </p>
        </div>

        <div
          className={`p-6 rounded-2xl shadow border-t-4`}
          style={{
            borderColor: "#10b981",
            background: darkMode ? "#1f2937" : "#d1fae5",
          }}
        >
          <h2 className="text-lg font-semibold">Resolved</h2>
          <p className="text-3xl font-bold text-green-500">{resolvedTickets}</p>
        </div>

        <div
          className={`p-6 rounded-2xl shadow border-t-4`}
          style={{
            borderColor: "#facc15",
            background: darkMode ? "#1f2937" : "#fef9c3",
          }}
        >
          <h2 className="text-lg font-semibold">Pending</h2>
          <p className="text-3xl font-bold text-yellow-500">{pendingTickets}</p>
        </div>
      </div>

      {/* ✅ Chart Section */}
      <div
        className={`p-6 rounded-2xl shadow-lg transition-all duration-300 ${
          darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-800"
        }`}
      >
        <h2 className="text-xl font-semibold mb-4">
          Tickets Overview (Monthly)
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={darkMode ? "#555" : "#ccc"}
            />
            <XAxis dataKey="month" stroke={darkMode ? "#ddd" : "#333"} />
            <YAxis stroke={darkMode ? "#ddd" : "#333"} />
            <Tooltip
              contentStyle={{
                backgroundColor: darkMode ? "#1f2937" : "#fff",
                borderColor: themeColor,
                color: darkMode ? "#fff" : "#000",
              }}
            />
            <Legend />

            {/* 🟦 Total Tickets */}
            <Line
              type="monotone"
              dataKey="total"
              stroke={themeColor}
              strokeWidth={2}
              activeDot={{ r: 6 }}
              name="Total"
            />

            {/* 🟢 Resolved */}
            <Line
              type="monotone"
              dataKey="resolved"
              stroke="#10b981"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              name="Resolved"
            />

            {/* 🟡 Pending */}
            <Line
              type="monotone"
              dataKey="pending"
              stroke="#facc15"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              name="Pending"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
