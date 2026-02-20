"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";
import {
  Activity,
  User,
  Hash,
  Calendar,
  Weight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  TrendingUp,
  Star,
} from "lucide-react";

interface CompostProcess {
  binNumber: string;
  workerName: string;
  startDate: string;
  initialWeight: number;
  endDate: string;
  finalWeight: number;
  quality: "excellent" | "good" | "fair" | "poor" | "not ready";
}

const CompostProcessForm = () => {
  const [formData, setFormData] = useState<CompostProcess>({
    binNumber: "",
    workerName: "",
    startDate: new Date().toISOString().split("T")[0],
    initialWeight: 0,
    endDate: "",
    finalWeight: 0,
    quality: "not ready",
  });

  const [status, setStatus] = useState({ message: "", type: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const qualities = ["excellent", "good", "fair", "poor", "not ready"];

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:3001/api/compost-process/add",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setStatus({ message: "Processing cycle updated!", type: "success" });
    } catch (error) {
      setStatus({ message: "Failed to save process data.", type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] flex flex-col justify-center items-center p-6">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-[10px] font-black uppercase tracking-widest mb-4">
            <Activity size={14} />
            <span>Process Monitoring</span>
          </div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">
            Compost <span className="text-amber-600">Processing</span>
          </h2>
        </div>

        <div className="bg-white rounded-[2.5rem] border border-stone-100 shadow-xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Worker & Bin Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
                  <Hash size={12} className="text-amber-500" /> Bin Number
                </label>
                <input
                  type="text"
                  name="binNumber"
                  placeholder="e.g. BIN-042"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-3 text-sm font-bold outline-none focus:ring-4 focus:ring-amber-500/10"
                  value={formData.binNumber}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
                  <User size={12} className="text-amber-500" /> Assigned Worker
                </label>
                <input
                  type="text"
                  name="workerName"
                  placeholder="Enter name"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-3 text-sm font-bold outline-none focus:ring-4 focus:ring-amber-500/10"
                  value={formData.workerName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <hr className="border-stone-100" />

            {/* Cycle Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Start Phase */}
              <div className="p-6 bg-stone-50/50 rounded-3xl space-y-6 border border-stone-100">
                <h4 className="text-[10px] font-black text-amber-600 uppercase tracking-widest">
                  Initialization Phase
                </h4>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-stone-400 uppercase">
                      Start Date
                    </label>
                    <input
                      type="date"
                      name="startDate"
                      className="w-full bg-white rounded-xl px-4 py-2 text-sm border border-stone-100 font-bold"
                      value={formData.startDate}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-stone-400 uppercase">
                      Initial Waste (KG)
                    </label>
                    <input
                      type="number"
                      name="initialWeight"
                      className="w-full bg-white rounded-xl px-4 py-2 text-lg border border-stone-100 font-black text-slate-700"
                      value={formData.initialWeight || ""}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* End Phase */}
              <div className="p-6 bg-emerald-50/20 rounded-3xl space-y-6 border border-emerald-100/50">
                <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                  Harvest Phase
                </h4>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-stone-400 uppercase">
                      End Date (Optional)
                    </label>
                    <input
                      type="date"
                      name="endDate"
                      className="w-full bg-white rounded-xl px-4 py-2 text-sm border border-stone-100 font-bold"
                      value={formData.endDate}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-stone-400 uppercase">
                      Final Compost (KG)
                    </label>
                    <input
                      type="number"
                      name="finalWeight"
                      className="w-full bg-white rounded-xl px-4 py-2 text-lg border border-stone-100 font-black text-emerald-700"
                      value={formData.finalWeight || ""}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Quality Selection */}
            <div className="space-y-4">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
                <Star size={12} className="text-amber-500" /> Resulting Quality
              </label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {qualities.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, quality: q as any }))
                    }
                    className={`py-3 px-2 rounded-xl text-[10px] font-black uppercase tracking-tighter transition-all border ${
                      formData.quality === q
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-stone-50 text-stone-400 border-stone-100 hover:border-amber-200"
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-amber-600 hover:bg-slate-900 text-white font-bold py-5 rounded-3xl transition-all flex items-center justify-center gap-3 shadow-xl"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  Log Process Record <TrendingUp size={20} />
                </>
              )}
            </button>
          </form>

          {status.message && (
            <div
              className={`mt-8 p-4 rounded-2xl flex items-center gap-3 ${status.type === "success" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-rose-50 text-rose-700 border border-rose-100"}`}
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

export default CompostProcessForm;
