"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";
import {
  Leaf,
  Calendar,
  MapPin,
  Scale,
  PlusCircle,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  Clock,
  User,
  Tags,
} from "lucide-react";

interface ComposteEntry {
  date: string;
  time: string;
  location: string;
  collectingPerson: string;
  wasteType:
    | "Food Waste"
    | "Gardening Waste"
    | "Residual Waste"
    | "Mixed Waste";
  weight: number;
}

const ComposteForm = () => {
  const [formData, setFormData] = useState<ComposteEntry>({
    date: new Date().toISOString().split("T")[0],
    time: "08:00",
    location: "Main Cafeteria",
    collectingPerson: "",
    wasteType: "Food Waste",
    weight: 0,
  });

  const [status, setStatus] = useState({ message: "", type: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Synced with WasteForm locations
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

  const wasteCategories = [
    "Food Waste",
    "Gardening Waste",
    "Residual Waste",
    "Mixed Waste",
  ];

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWeightChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      weight: parseFloat(e.target.value) || 0,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ message: "", type: "" });

    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:3001/api/composte/add-composte",
        formData,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setStatus({
        message: "Compost log submitted successfully!",
        type: "success",
      });
      setFormData((prev) => ({ ...prev, weight: 0, collectingPerson: "" }));
    } catch (error) {
      setStatus({
        message: "Submission failed. Check connection.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] flex flex-col justify-center items-center p-6 selection:bg-emerald-100">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest mb-4">
            <PlusCircle size={14} />
            <span>Organic Management</span>
          </div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">
            Compost <span className="text-emerald-600">Entry</span>
          </h2>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-[2.5rem] border border-stone-100 shadow-xl p-8 md:p-12 relative overflow-hidden">
          <Leaf
            className="absolute -bottom-10 -right-10 text-stone-50 opacity-50 pointer-events-none"
            size={240}
          />

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            {/* Row 1: Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <Calendar size={12} className="text-emerald-500" /> Date
                </label>
                <input
                  type="date"
                  name="date"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-4 text-sm font-semibold outline-none focus:ring-4 focus:ring-emerald-500/10"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <Clock size={12} className="text-emerald-500" /> Time
                </label>
                <input
                  type="time"
                  name="time"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-4 text-sm font-semibold outline-none focus:ring-4 focus:ring-emerald-500/10"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Row 2: Location & Collecting Person */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <MapPin size={12} className="text-emerald-500" /> Source
                  Location
                </label>
                <select
                  name="location"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-4 text-sm font-semibold outline-none appearance-none"
                  value={formData.location}
                  onChange={handleChange}
                >
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <User size={12} className="text-emerald-500" /> Collecting
                  Person
                </label>
                <input
                  type="text"
                  name="collectingPerson"
                  placeholder="Enter name"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-4 text-sm font-semibold outline-none focus:ring-4 focus:ring-emerald-500/10"
                  value={formData.collectingPerson}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Waste Type Dropdown */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                <Tags size={12} className="text-emerald-500" /> Waste Category
              </label>
              <select
                name="wasteType"
                className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-4 text-sm font-semibold outline-none appearance-none"
                value={formData.wasteType}
                onChange={handleChange}
              >
                {wasteCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Weight Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                <Scale size={12} className="text-emerald-500" /> Net Weight
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.1"
                  name="weight"
                  placeholder="0.0"
                  className="w-full bg-emerald-50/30 border border-emerald-100 rounded-2xl px-5 py-6 text-3xl font-black text-slate-800 outline-none"
                  value={formData.weight || ""}
                  onChange={handleWeightChange}
                  required
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-lg font-black text-emerald-600/40">
                  kg
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-slate-900 hover:bg-emerald-600 text-white font-bold py-5 rounded-3xl transition-all flex items-center justify-center gap-3 shadow-xl disabled:opacity-70"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  Submit Record <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          {status.message && (
            <div
              className={`mt-8 p-4 rounded-2xl flex items-center gap-3 ${status.type === "success" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-rose-50 text-rose-700 border border-rose-100"}`}
            >
              {status.type === "success" ? (
                <CheckCircle2 size={20} />
              ) : (
                <AlertCircle size={20} />
              )}
              <p className="text-xs font-bold">{status.message}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComposteForm;
