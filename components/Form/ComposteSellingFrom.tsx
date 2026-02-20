"use client";

import React, { useState, ChangeEvent, FormEvent, useEffect } from "react";
import axios from "axios";
import {
  DollarSign,
  Calendar,
  Clock,
  UserCheck,
  Truck,
  Weight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  Receipt,
} from "lucide-react";

interface CompostSale {
  date: string;
  time: string;
  releasedPerson: string;
  weight: number;
  vehicleNumber: string;
  pricePerKg: number;
  actualIncome: number;
}

const CompostSellingForm = () => {
  const [formData, setFormData] = useState<CompostSale>({
    date: new Date().toISOString().split("T")[0],
    time: "14:00",
    releasedPerson: "",
    weight: 0,
    vehicleNumber: "",
    pricePerKg: 0,
    actualIncome: 0,
  });

  const [status, setStatus] = useState({ message: "", type: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Automatically calculate income when weight or price changes
  useEffect(() => {
    const income = formData.weight * formData.pricePerKg;
    setFormData((prev) => ({ ...prev, actualIncome: income }));
  }, [formData.weight, formData.pricePerKg]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const val =
      name === "weight" || name === "pricePerKg"
        ? parseFloat(value) || 0
        : value;
    setFormData((prev) => ({ ...prev, [name]: val }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:3001/api/compost-sales/add",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setStatus({ message: "Sale transaction recorded!", type: "success" });
      setFormData((prev) => ({
        ...prev,
        weight: 0,
        vehicleNumber: "",
        pricePerKg: 0,
      }));
    } catch (error) {
      setStatus({ message: "Failed to log sale.", type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] flex flex-col justify-center items-center p-6">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-black uppercase tracking-widest mb-4">
            <Receipt size={14} />
            <span>Sales & Revenue</span>
          </div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">
            Compost <span className="text-blue-600">Selling</span>
          </h2>
        </div>

        <div className="bg-white rounded-[2.5rem] border border-stone-100 shadow-xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Context: Date, Time, Person */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
                  <Calendar size={12} className="text-blue-500" /> Date
                </label>
                <input
                  type="date"
                  name="date"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-3 text-sm font-bold outline-none"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
                  <Clock size={12} className="text-blue-500" /> Time
                </label>
                <input
                  type="time"
                  name="time"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-3 text-sm font-bold outline-none"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
                  <UserCheck size={12} className="text-blue-500" /> Released By
                </label>
                <input
                  type="text"
                  name="releasedPerson"
                  placeholder="Name"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-3 text-sm font-bold outline-none"
                  value={formData.releasedPerson}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Logistics: Vehicle & Weight */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
                  <Truck size={12} className="text-blue-500" /> Vehicle Number
                </label>
                <input
                  type="text"
                  name="vehicleNumber"
                  placeholder="e.g. WP-CP-1234"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-3 text-sm font-bold outline-none"
                  value={formData.vehicleNumber}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
                  <Weight size={12} className="text-blue-500" /> Sold Weight
                  (KG)
                </label>
                <input
                  type="number"
                  name="weight"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-3 text-sm font-bold outline-none"
                  value={formData.weight || ""}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Financials */}
            <div className="bg-blue-50/30 p-8 rounded-[2rem] border border-blue-100/50 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest flex items-center gap-2">
                    <DollarSign size={12} /> Price Per KG (LKR)
                  </label>
                  <input
                    type="number"
                    name="pricePerKg"
                    className="w-full bg-white border border-blue-100 rounded-xl px-5 py-3 text-lg font-black text-slate-700 outline-none"
                    value={formData.pricePerKg || ""}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest">
                    Calculated Actual Income
                  </label>
                  <div className="w-full bg-blue-600 border border-blue-700 rounded-xl px-5 py-3 text-xl font-black text-white flex justify-between items-center">
                    <span className="text-xs opacity-60 font-bold tracking-normal">
                      LKR
                    </span>
                    {formData.actualIncome.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-slate-900 hover:bg-blue-600 text-white font-bold py-5 rounded-3xl transition-all flex items-center justify-center gap-3 shadow-xl"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  Finalize Transaction <ArrowRight size={20} />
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

export default CompostSellingForm;
