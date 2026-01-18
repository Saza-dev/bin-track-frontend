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

interface ChartDataItem {
  name: string;
  value: number;
}

const AnalyticsPage = () => {
  const [filter, setFilter] = useState({
    type: "all",
    startDate: "",
    endDate: "",
    location: "all",
  });

  const {
    data: chartData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["wasteSummary", filter],
    queryFn: async () => {
      const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;

      const res = await axios.get(
        `http://localhost:3001/api/analytics/summary`,
        {
          params: {
            startDate: filter.startDate,
            endDate: filter.endDate,
            type: filter.type,
            location: filter.location,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!res.data.success) throw new Error("Fetch failed");

      return Object.keys(res.data.totals).map((key) => ({
        name: key.toUpperCase(),
        value: res.data.totals[key],
      })) as ChartDataItem[];
    },
  });

  const handleDownload = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in to download reports.");
      return;
    }

    // Include location and token in the download URL
    const params = new URLSearchParams({
      ...filter,
      token: token,
    }).toString();

    const url = `http://localhost:3001/api/analytics/download?${params}`;
    window.open(url, "_blank");
  };

  const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#ef4444"];

  if (isLoading)
    return (
      <div className="p-8 text-center text-slate-500 font-medium">
        Updating Analytics...
      </div>
    );
  if (isError)
    return (
      <div className="p-8 text-center text-red-500 font-medium">
        Server connection error. Please sign in again.
      </div>
    );

  return (
    <ProtectedRoute>
    <div>
      <NavBar />

      <div className="min-h-screen bg-slate-50 p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header and Filter Controls */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                Analytics & Reports
              </h1>
              <p className="text-slate-500">
                Real-time waste collection insights
              </p>
            </div>

            <div className="flex flex-wrap gap-4 items-end bg-white p-4 rounded-xl shadow-sm border border-slate-100">
              {/* Source Filter */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
                  Source
                </label>
                <select
                  className="border border-slate-200 p-2 rounded-lg bg-slate-50 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={filter.type}
                  onChange={(e) =>
                    setFilter({ ...filter, type: e.target.value })
                  }
                >
                  <option value="all">All Sources</option>
                  <option value="waste">Waste Logs</option>
                  <option value="composte">Compost Logs</option>
                </select>
              </div>

              {/* Location Filter */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
                  Location
                </label>
                <select
                  className="border border-slate-200 p-2 rounded-lg bg-slate-50 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={filter.location}
                  onChange={(e) =>
                    setFilter({ ...filter, location: e.target.value })
                  }
                >
                  <option value="all">All Locations</option>
                  <option value="Main Canteen">Main Canteen</option>
                  <option value="Caffe">Caffe</option>
                  <option value="Staff Room">Staff Room</option>
                  <option value="Research Building">Research Building</option>
                  <option value="Hub 1">Hub 1</option>
                  <option value="Hub 2">Hub 2</option>
                  <option value="Medical Center">Medical Center</option>
                </select>
              </div>

              {/* Date Inputs */}
              <div className="p-2">
                <label className="block text-[10px]  font-bold text-slate-400 mb-1 uppercase">
                  From
                </label>
                <input
                  type="date"
                  className="..."
                  value={filter.startDate}
                  onChange={(e) =>
                    setFilter({ ...filter, startDate: e.target.value })
                  }
                />
              </div>
              <div className="p-2">
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
                  To
                </label>
                <input
                  type="date"
                  className="..."
                  value={filter.endDate}
                  onChange={(e) =>
                    setFilter({ ...filter, endDate: e.target.value })
                  }
                />
              </div>

              <button
                onClick={handleDownload}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-bold transition-all shadow-md"
              >
                Export PDF
              </button>
            </div>
          </div>

          {/* Analytics Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold mb-6 text-slate-700">
                Weight Distribution (kg)
              </h3>
              <div className="h-100">
                {" "}
                {/* Fixed height for Recharts container */}
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData || []}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#f1f5f9"
                    />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#94a3b8", fontSize: 11 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#94a3b8", fontSize: 11 }}
                    />
                    <Tooltip
                      cursor={{ fill: "#f8fafc" }}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "none",
                        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                      }}
                    />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={45}>
                      {chartData?.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Stat Cards */}
            <div className="space-y-4">
              {chartData?.map((item, idx) => (
                <div
                  key={item.name}
                  className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm"
                >
                  <p className="text-xs text-slate-400 font-bold uppercase">
                    {item.name}
                  </p>
                  <p className="text-2xl font-black text-slate-800">
                    {item.value.toFixed(1)}{" "}
                    <span className="text-xs font-normal text-slate-400">
                      kg
                    </span>
                  </p>
                  <div className="w-full bg-slate-100 h-2 mt-4 rounded-full overflow-hidden">
                    <div
                      className="h-full transition-all duration-700"
                      style={{
                        width: `${Math.min(100, (item.value / 100) * 100)}%`,
                        backgroundColor: COLORS[idx % COLORS.length],
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
    </ProtectedRoute>
  );
};

export default AnalyticsPage;
