"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";
import {
  Truck,
  Calendar,
  MapPin,
  Trash2,
  FileText,
  Zap,
  FlaskConical,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  Boxes,
} from "lucide-react";
import { WasteFormData } from "../../types/waste-form";

type WasteKey = keyof WasteFormData["weights"];

interface CategoryConfig {
  id: WasteKey;
  label: string;
  icon: React.ReactNode;
  color: string;
}

const WasteForm = () => {
  const [formData, setFormData] = useState<WasteFormData>({
    date: new Date().toISOString().split("T")[0],
    location: "Main Canteen",
    weights: {
      food: 0,
      papper: 0, 
      polyethene: 0,
      eWaste: 0,
      medicalWaste: 0,
    },
  });

  const [status, setStatus] = useState({ message: "", type: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const locations = [
    "Main Canteen",
    "Caffe",
    "Staff Room",
    "Research Building",
    "Hub 1",
    "Hub 2",
    "Medical Center",
  ];

  // Properly typed metadata for category mapping
  const wasteCategories: CategoryConfig[] = [
    {
      id: "food",
      label: "Food Waste",
      icon: <Trash2 size={18} />,
      color: "emerald",
    },
    {
      id: "papper",
      label: "Paper",
      icon: <FileText size={18} />,
      color: "blue",
    },
    {
      id: "polyethene",
      label: "Polyethene",
      icon: <Boxes size={18} />,
      color: "amber",
    },
    {
      id: "eWaste",
      label: "E-Waste",
      icon: <Zap size={18} />,
      color: "indigo",
    },
  ];

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWeightChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      weights: { ...prev.weights, [name]: parseFloat(value) || 0 },
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ message: "", type: "" });

    const token = localStorage.getItem("token");
    try {
      await axios.post("http://localhost:3001/api/waste/add-waste", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStatus({
        message: "Daily waste log submitted successfully!",
        type: "success",
      });
      // Optional: Reset weights on success
      setFormData((prev) => ({
        ...prev,
        weights: {
          food: 0,
          papper: 0,
          polyethene: 0,
          eWaste: 0,
          medicalWaste: 0,
        },
      }));
    } catch (error) {
      setStatus({
        message: "Failed to sync with server. Check connection.",
        type: "error",
      });
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] flex flex-col justify-center items-center p-6 selection:bg-emerald-100">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest mb-4">
            <Truck size={14} />
            <span>Campus Logistics</span>
          </div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">
            Waste <span className="text-emerald-600">Collection</span>
          </h2>
          <p className="text-slate-500 font-medium mt-2">
            Daily Evidence & Weight Log
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-[2.5rem] border border-stone-100 shadow-xl shadow-slate-200/50 p-8 md:p-12 relative overflow-hidden">
          <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
            {/* Section 1: Context */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <Calendar size={12} className="text-emerald-500" /> Collection
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-4 text-sm font-semibold focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <MapPin size={12} className="text-emerald-500" /> Source
                  Location
                </label>
                <div className="relative">
                  <select
                    name="location"
                    className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-4 text-sm font-semibold focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all cursor-pointer appearance-none"
                    value={formData.location}
                    onChange={handleInputChange}
                  >
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Weights Grid */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                  Weight Breakdown
                </h3>
                <div className="h-px flex-1 bg-stone-100"></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {wasteCategories.map((cat) => (
                  <div
                    key={cat.id}
                    className="p-5 rounded-4xl border border-stone-50 bg-stone-50/40 group hover:bg-white hover:border-stone-200 hover:shadow-sm transition-all duration-300"
                  >
                    <label className="text-[10px] font-black text-stone-400 uppercase mb-3 flex items-center gap-2 group-hover:text-emerald-600 transition-colors">
                      {cat.icon} {cat.label}
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        step="0.1"
                        name={cat.id}
                        className="w-full bg-transparent text-xl font-black text-slate-800 outline-none"
                        value={formData.weights[cat.id] || ""}
                        onChange={handleWeightChange}
                        placeholder="0.0"
                      />
                      <span className="absolute right-0 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-300">
                        KG
                      </span>
                    </div>
                  </div>
                ))}

                {/* Medical Waste - High Contrast Style */}
                <div className="sm:col-span-2 p-6 rounded-4xl border border-rose-50 bg-rose-50/20 group hover:bg-white hover:border-rose-200 transition-all duration-300">
                  <label className="text-[10px] font-black text-rose-400 uppercase mb-3 flex items-center gap-2">
                    <FlaskConical size={18} /> Medical / Hazardous Waste
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="number"
                      step="0.1"
                      name="medicalWaste"
                      className="w-full bg-transparent text-3xl font-black text-rose-600 outline-none placeholder:text-rose-100"
                      value={formData.weights.medicalWaste || ""}
                      onChange={handleWeightChange}
                      placeholder="0.0"
                    />
                    <span className="text-sm font-bold text-rose-300">
                      KILOGRAMS
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-slate-900 hover:bg-emerald-600 text-white font-bold py-5 rounded-3xl transition-all duration-300 flex items-center justify-center gap-3 shadow-xl shadow-slate-200 disabled:opacity-70 group active:scale-95"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  Submit Collection Log
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </>
              )}
            </button>
          </form>

          {/* Status Feedback */}
          {status.message && (
            <div
              className={`mt-8 p-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 ${
                status.type === "success"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                  : "bg-rose-50 text-rose-700 border border-rose-100"
              }`}
            >
              {status.type === "success" ? (
                <CheckCircle2 size={18} />
              ) : (
                <AlertCircle size={18} />
              )}
              <p className="text-xs font-bold">{status.message}</p>
            </div>
          )}
        </div>

        <p className="text-center mt-8 text-[10px] text-stone-400 font-bold uppercase tracking-widest">
          Sri Lanka Technological Campus • Environmental Services Division
        </p>
      </div>
    </div>
  );
};

export default WasteForm;
