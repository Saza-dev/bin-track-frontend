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
  Clock,
  Navigation2,
  UserCheck, // Added new icon
} from "lucide-react";

interface CategoryData {
  weight: number;
  destination: "recycling" | "composte" | "landfilling";
}

interface WasteFormData {
  date: string;
  location: string;
  collectionTime: string;
  collectorName: string; // Added field
  weights: {
    food: CategoryData;
    papper: CategoryData;
    polyethene: CategoryData;
    eWaste: CategoryData;
    medicalWaste: CategoryData;
  };
}

const WasteForm = () => {
  const initialCategory = (
    dest: "recycling" | "composte" | "landfilling",
  ): CategoryData => ({
    weight: 0,
    destination: dest,
  });

  const [formData, setFormData] = useState<WasteFormData>({
    date: new Date().toISOString().split("T")[0],
    location: "Main Cafeteria",
    collectionTime: "10:00",
    collectorName: "", // Initialize
    weights: {
      food: initialCategory("composte"),
      papper: initialCategory("recycling"),
      polyethene: initialCategory("landfilling"),
      eWaste: initialCategory("recycling"),
      medicalWaste: initialCategory("landfilling"),
    },
  });

  const [status, setStatus] = useState({ message: "", type: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const destinations = [
    "recycling",
    "composte",
    "landfilling",
    "incineration",
    "food waste processing",
  ];

  const wasteCategories = [
    { id: "food", label: "Food Waste", icon: <Trash2 size={18} /> },
    { id: "papper", label: "Paper", icon: <FileText size={18} /> },
    { id: "polyethene", label: "Polyethene", icon: <Boxes size={18} /> },
    { id: "eWaste", label: "E-Waste", icon: <Zap size={18} /> },
  ] as const;

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNestedChange = (
    catId: keyof WasteFormData["weights"],
    field: keyof CategoryData,
    value: string | number,
  ) => {
    setFormData((prev) => ({
      ...prev,
      weights: {
        ...prev.weights,
        [catId]: { ...prev.weights[catId], [field]: value },
      },
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const token = localStorage.getItem("token");
    try {
      await axios.post("http://localhost:3001/api/waste/add-waste", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStatus({
        message: "Collection log submitted successfully!",
        type: "success",
      });
    } catch (error) {
      setStatus({ message: "Server sync failed.", type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] flex flex-col justify-center items-center p-6">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest mb-4">
            <Truck size={14} />
            <span>Campus Logistics</span>
          </div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">
            Waste <span className="text-emerald-600">Collection</span>
          </h2>
        </div>

        <div className="bg-white rounded-[2.5rem] border border-stone-100 shadow-xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Context Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Row 1: Date & Time */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
                  <Calendar size={12} className="text-emerald-500" /> Date
                </label>
                <input
                  type="date"
                  name="date"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-3 text-sm font-semibold outline-none focus:ring-4 focus:ring-emerald-500/10"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
                  <Clock size={12} className="text-emerald-500" /> Collection
                  Time
                </label>
                <input
                  type="time"
                  name="collectionTime"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-3 text-sm font-semibold outline-none focus:ring-4 focus:ring-emerald-500/10"
                  value={formData.collectionTime}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Row 2: Location & Collector Name */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
                  <MapPin size={12} className="text-emerald-500" /> Source
                  Location
                </label>
                <select
                  name="location"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-3 text-sm font-semibold outline-none appearance-none"
                  value={formData.location}
                  onChange={handleInputChange}
                >
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
                  <UserCheck size={12} className="text-emerald-500" /> Collector
                  Name
                </label>
                <input
                  type="text"
                  name="collectorName"
                  placeholder="Enter name"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-3 text-sm font-semibold outline-none focus:ring-4 focus:ring-emerald-500/10"
                  value={formData.collectorName}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            {/* Weights Grid (Remains the same as before) */}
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
                    className="p-5 rounded-3xl border border-stone-50 bg-stone-50/40 hover:bg-white hover:border-stone-200 transition-all duration-300"
                  >
                    <label className="text-[10px] font-black text-stone-400 uppercase mb-4 flex items-center gap-2">
                      {cat.icon} {cat.label}
                    </label>
                    <div className="space-y-4">
                      <div className="relative border-b border-stone-100 pb-2">
                        <input
                          type="number"
                          step="0.1"
                          className="w-full bg-transparent text-2xl font-black text-slate-800 outline-none"
                          value={formData.weights[cat.id].weight || ""}
                          onChange={(e) =>
                            handleNestedChange(
                              cat.id,
                              "weight",
                              parseFloat(e.target.value) || 0,
                            )
                          }
                          placeholder="0.0"
                        />
                        <span className="absolute right-0 bottom-2 text-[10px] font-bold text-stone-300">
                          KG
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Navigation2 size={12} className="text-emerald-500" />
                        <select
                          className="bg-transparent text-[11px] font-bold text-slate-500 uppercase tracking-wider outline-none cursor-pointer"
                          value={formData.weights[cat.id].destination}
                          onChange={(e) =>
                            handleNestedChange(
                              cat.id,
                              "destination",
                              e.target.value,
                            )
                          }
                        >
                          {destinations.map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Medical Waste */}
                <div className="sm:col-span-2 p-6 rounded-3xl border border-rose-50 bg-rose-50/20 hover:bg-white hover:border-rose-200 transition-all">
                  <label className="text-[10px] font-black text-rose-400 uppercase mb-4 flex items-center gap-2">
                    <FlaskConical size={18} /> Medical / Hazardous Waste
                  </label>
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <div className="flex-1 relative border-b border-rose-100 pb-2">
                      <input
                        type="number"
                        step="0.1"
                        className="w-full bg-transparent text-3xl font-black text-rose-600 outline-none"
                        value={formData.weights.medicalWaste.weight || ""}
                        onChange={(e) =>
                          handleNestedChange(
                            "medicalWaste",
                            "weight",
                            parseFloat(e.target.value) || 0,
                          )
                        }
                        placeholder="0.0"
                      />
                      <span className="absolute right-0 bottom-2 text-xs font-bold text-rose-300">
                        KILOGRAMS
                      </span>
                    </div>
                    <div className="flex items-center gap-3 bg-rose-100/30 px-4 py-2 rounded-xl">
                      <Navigation2 size={14} className="text-rose-400" />
                      <select
                        className="bg-transparent text-xs font-black text-rose-500 uppercase outline-none"
                        value={formData.weights.medicalWaste.destination}
                        onChange={(e) =>
                          handleNestedChange(
                            "medicalWaste",
                            "destination",
                            e.target.value,
                          )
                        }
                      >
                        {destinations.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-slate-900 hover:bg-emerald-600 text-white font-bold py-5 rounded-3xl transition-all flex items-center justify-center gap-3 disabled:opacity-70 group shadow-xl"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  Submit Collection Log{" "}
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </>
              )}
            </button>
          </form>

          {status.message && (
            <div
              className={`mt-8 p-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 ${status.type === "success" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-rose-50 text-rose-700 border border-rose-100"}`}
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
      </div>
    </div>
  );
};

export default WasteForm;
