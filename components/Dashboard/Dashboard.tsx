"use client";

import Link from "next/link";
import {
  PlusCircle,
  Sprout,
  BarChart3,
  ArrowRight,
  Leaf,
  Trash2,
  Activity,
  Receipt,
} from "lucide-react";

export default function Dashboard() {
  const actions = [
    {
      title: "Log Waste",
      description: "Record daily waste collection and disposal data.",
      href: "/add-waste",
      icon: <Trash2 className="text-rose-500" size={28} />,
      color: "hover:border-rose-200",
      bgColor: "bg-rose-50",
    },
    {
      title: "Add Compost",
      description: "Track organic waste turning into nutrient-rich compost.",
      href: "/add-composte", // Keeping your route name as is
      icon: <Sprout className="text-emerald-500" size={28} />,
      color: "hover:border-emerald-200",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Process Compost",
      description:
        "Monitor bin tracking, worker logs, and harvest quality metrics.",
      href: "/process-composte",
      icon: <Activity className="text-amber-600" size={24} />, // Changed to Activity to match the form icon
      color: "hover:border-amber-200 hover:shadow-xl hover:shadow-amber-100/50",
      bgColor: "bg-amber-50/50",
      // Applying the specific typography style from your forms
      customStyle: "border-stone-100 transition-all duration-300 group",
      labelTag: (
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[8px] font-black uppercase tracking-tighter mb-3">
          <div className="w-1 h-1 rounded-full bg-amber-500 animate-pulse" />
          Real-time Tracking
        </div>
      ),
    },
    {
      title: "Compost Selling",
      description:
        "Track sales transactions, vehicle logistics, and revenue generation.",
      href: "/sell-composte",
      icon: <Receipt className="text-blue-600" size={24} />,
      color: "hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50",
      bgColor: "bg-blue-50/50",
      customStyle: "border-stone-100 transition-all duration-300 group",
      labelTag: (
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[8px] font-black uppercase tracking-tighter mb-3">
          <div className="w-1 h-1 rounded-full bg-blue-500" />
          Revenue Management
        </div>
      ),
    },
    {
      title: "Analytics",
      description: "View real-time trends and download PDF reports.",
      href: "/reports",
      icon: <BarChart3 className="text-blue-500" size={28} />,
      color: "hover:border-blue-200",
      bgColor: "bg-blue-50",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9F8] text-slate-900 font-sans">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-24">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-4">
            <Leaf size={14} />
            <span>Sustainability Portal</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-800 tracking-tight mb-4">
            Comprehensive{" "}
            <span className="text-emerald-600">Waste Tracking</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
            Manage your facility`s environmental footprint with real-time
            logging and advanced data visualization.
          </p>
        </div>

        {/* Action Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className={`group relative bg-white border border-stone-100 p-8 rounded-[2.5rem] shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${action.color}`}
            >
              <div
                className={`w-14 h-14 ${action.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {action.icon}
              </div>

              <h3 className="text-2xl font-bold text-slate-800 mb-2">
                {action.title}
              </h3>

              <p className="text-slate-500 text-sm leading-relaxed mb-8">
                {action.description}
              </p>

              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 group-hover:gap-4 transition-all italic">
                Get Started
                <ArrowRight size={16} className="text-emerald-500" />
              </div>

              {/* Decorative Corner Element */}
              <div className="absolute top-6 right-8 opacity-0 group-hover:opacity-10 transition-opacity">
                <PlusCircle size={40} />
              </div>
            </Link>
          ))}
        </div>

        {/* Footer Quick Info */}
        <div className="mt-20 border-t border-stone-200 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-stone-400">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-tighter">
                System Status
              </span>
              <span className="text-xs font-bold text-emerald-500 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                Live & Operational
              </span>
            </div>
          </div>
          <p className="text-xs font-medium">
            © 2026 WasteTrack AI • Efficiency through insights.
          </p>
        </div>
      </div>
    </div>
  );
}
