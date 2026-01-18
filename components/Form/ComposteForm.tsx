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
} from "lucide-react";
import { ComposteEntry } from "../../types/composte-form";

const ComposteForm = () => {
  const [formData, setFormData] = useState<ComposteEntry>({
    date: new Date().toISOString().split("T")[0],
    location: "Main Canteen",
    wasteType: "Food",
    weight: 0,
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
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setStatus({
        message: "Compost data logged successfully!",
        type: "success",
      });
      setFormData((prev) => ({ ...prev, weight: 0 }));
    } catch (error) {
      setStatus({
        message: "Submission failed. Please check your connection.",
        type: "error",
      });
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] flex flex-col justify-center items-center p-6 selection:bg-emerald-100">
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500" />

      <div className="w-full max-w-xl">
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest mb-4">
            <PlusCircle size={14} />
            <span>New Record Entry</span>
          </div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">
            Food <span className="text-emerald-600">Compost</span>
          </h2>
          <p className="text-slate-500 font-medium mt-2">
            SLTC Waste Management Evidence Database
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-[2.5rem] border border-stone-100 shadow-xl shadow-slate-200/50 p-8 md:p-12 relative overflow-hidden">
          {/* Subtle icon background */}
          <Leaf
            className="absolute -bottom-10 -right-10 text-stone-50 opacity-50 pointer-events-none"
            size={240}
          />

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            {/* Date Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                <Calendar size={12} className="text-emerald-500" />
                Collection Date
              </label>
              <input
                type="date"
                name="date"
                className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-4 text-sm font-semibold focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Location Selector */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <MapPin size={12} className="text-emerald-500" />
                  Source Location
                </label>
                <div className="relative">
                  <select
                    name="location"
                    className="w-full appearance-none bg-stone-50 border border-stone-100 rounded-2xl px-5 py-4 text-sm font-semibold focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all cursor-pointer"
                    value={formData.location}
                    onChange={handleChange}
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

              {/* Locked Waste Category */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <Leaf size={12} className="text-emerald-500" />
                  Waste Category
                </label>
                <div className="w-full bg-emerald-50/50 border border-emerald-100 text-emerald-700 rounded-2xl px-5 py-4 text-sm font-bold flex items-center justify-between">
                  Organic Food
                  <span className="bg-emerald-500 text-white text-[8px] px-1.5 py-0.5 rounded-full uppercase">
                    Locked
                  </span>
                </div>
              </div>
            </div>

            {/* Weight Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                <Scale size={12} className="text-emerald-500" />
                Net Weight
              </label>
              <div className="relative group">
                <input
                  type="number"
                  step="0.1"
                  name="weight"
                  placeholder="0.0"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-6 text-2xl font-black text-slate-800 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all placeholder:text-stone-200"
                  value={formData.weight || ""}
                  onChange={handleWeightChange}
                  required
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-lg font-bold text-stone-400">
                  kg
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-slate-900 hover:bg-emerald-600 text-white font-bold py-5 rounded-3xl transition-all duration-300 flex items-center justify-center gap-3 shadow-xl shadow-slate-200 group disabled:opacity-70 disabled:cursor-not-allowed active:scale-95"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  Submit Evidence
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </>
              )}
            </button>
          </form>

          {/* Inline Feedback Messages */}
          {status.message && (
            <div
              className={`mt-8 p-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300 ${
                status.type === "success"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                  : "bg-rose-50 text-rose-700 border border-rose-100"
              }`}
            >
              {status.type === "success" ? (
                <CheckCircle2 size={20} />
              ) : (
                <AlertCircle size={20} />
              )}
              <p className="text-xs font-bold leading-tight">
                {status.message}
              </p>
            </div>
          )}
        </div>

        {/* Footer Note */}
        <p className="text-center mt-8 text-[11px] text-stone-400 font-bold uppercase tracking-widest leading-relaxed px-10">
          Ensure all weights are measured before submission. <br /> Records are
          permanent once verified by site admin.
        </p>
      </div>
    </div>
  );
};

export default ComposteForm;
