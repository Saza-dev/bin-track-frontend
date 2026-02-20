"use client";
import { useState } from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import NavBar from "@/components/NavBar";
import ProtectedRoute from "@/components/ProtectedRoute";

const AnalyticsPage = () => {
  const [filter, setFilter] = useState({
    type: "all",
    startDate: "",
    endDate: "",
    location: "all",
  });

  const locations = [
    "Entrance / Guard Room",
    "Research Building",
    "Academic Complex",
    "Medical Center",
    "Hub 1",
    "Hub 2",
    "Student Center",
    "Tissue Culture Lab",
    "Music Department",
    "Main Cafeteria",
    "Main Building",
  ];

  // PDF Export Logic
  const handleDownload = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Session expired. Please login.");

      const response = await axios.get(
        "http://localhost:3001/api/analytics/download",
        {
          params: filter,
          headers: { Authorization: `Bearer ${token}` },
          responseType: "blob", // CRITICAL for PDF files
        },
      );

      // Create a temporary link to trigger download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `Waste_Report_${new Date().toISOString().split("T")[0]}.pdf`,
      );
      document.body.appendChild(link);
      link.click();

      // Cleanup
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download error:", error);
      alert("Failed to generate PDF. Please check server connection.");
    }
  };

  const { data: chartData, isLoading } = useQuery({
    queryKey: ["wasteSummary", filter],
    queryFn: async () => {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `http://localhost:3001/api/analytics/summary`,
        {
          params: filter,
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      const mapping: Record<string, string> = {
        food: "FOOD",
        gardenWaste: "GARDEN",
        paper: "PAPER",
        polyethene: "POLYETHENE",
        eWaste: "E WASTE",
        medical: "MEDICAL",
        harvestedCompost: "HARVESTED",
        totalIncome: "TOTAL INCOME",
      };

      return Object.entries(res.data.totals).map(([key, value]) => ({
        name: mapping[key] || key.toUpperCase(),
        value: Number(value),
        key: key,
      }));
    },
  });

  const COLORS = [
    "#10b981",
    "#3b82f6",
    "#f59e0b",
    "#8b5cf6",
    "#ef4444",
    "#ec4899",
    "#6366f1",
    "#0f172a",
  ];

  if (isLoading)
    return (
      <div className="h-screen flex items-center justify-center font-bold text-slate-400">
        LOADING...
      </div>
    );

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50">
        <NavBar />
        <div className="p-8 max-w-7xl mx-auto">
          <div className="bg-white p-6 rounded-[2rem] shadow-xl border border-slate-100 flex flex-wrap gap-4 items-end mb-10">
            <div className="flex-1 min-w-[140px]">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Type
              </label>
              <select
                className="w-full mt-1 border border-slate-100 p-3 rounded-xl bg-slate-50 text-sm font-bold outline-none"
                value={filter.type}
                onChange={(e) => setFilter({ ...filter, type: e.target.value })}
              >
                <option value="all">All Data</option>
                <option value="waste">Waste Only</option>
                <option value="composte">Compost Only</option>
                <option value="sales">Sales Only</option>
              </select>
            </div>

            <div className="flex-1 min-w-[200px]">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Location
              </label>
              <select
                className="w-full mt-1 border border-slate-100 p-3 rounded-xl bg-slate-50 text-sm font-bold outline-none"
                value={filter.location}
                onChange={(e) =>
                  setFilter({ ...filter, location: e.target.value })
                }
              >
                <option value="all">All Campus Locations</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              <input
                type="date"
                value={filter.startDate}
                className="border border-slate-100 p-3 rounded-xl bg-slate-50 text-sm font-bold outline-none"
                onChange={(e) =>
                  setFilter({ ...filter, startDate: e.target.value })
                }
              />
              <input
                type="date"
                value={filter.endDate}
                className="border border-slate-100 p-3 rounded-xl bg-slate-50 text-sm font-bold outline-none"
                onChange={(e) =>
                  setFilter({ ...filter, endDate: e.target.value })
                }
              />
            </div>

            <button
              onClick={handleDownload}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-lg active:scale-95"
            >
              Export PDF
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 h-[500px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#f1f5f9"
                  />
                  <XAxis
                    dataKey="name"
                    fontSize={10}
                    tick={{ fontWeight: 700 }}
                    axisLine={false}
                    tickLine={false}
                    dy={10}
                  />
                  <YAxis
                    fontSize={10}
                    tick={{ fontWeight: 700 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip cursor={{ fill: "#f8fafc" }} />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={40}>
                    {chartData?.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {chartData?.map((item) => (
                <div
                  key={item.name}
                  className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm"
                >
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">
                    {item.name}
                  </p>
                  <p className="text-2xl font-black text-slate-800">
                    {item.key === "totalIncome" ? "LKR " : ""}
                    {item.value.toLocaleString()}
                    {item.key !== "totalIncome" ? " kg" : ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default AnalyticsPage;
