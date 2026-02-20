"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import {
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

export default function SignIn() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [status, setStatus] = useState({ message: "", type: "" });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ message: "", type: "" });

    try {
      const res = await axios.post(
        "http://localhost:3001/api/users/sign-in",
        formData,
      );

      console.log(res);

      if (res.status === 200 || res.status === 201) {
        setStatus({ message: "Welcome back! Redirecting...", type: "success" });
        localStorage.setItem("token", res.data.token);
        setTimeout(() => router.push("/dashboard"), 1000);
      }
    } catch (err: unknown) {
      // Changed from 'any' to 'unknown'
      let errorMessage = "Could not connect to the backend";

      if (axios.isAxiosError(err)) {
        errorMessage = err.response?.data?.message || "Invalid credentials";
      }

      setStatus({ message: errorMessage, type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen w-full bg-[#F8F9F8] flex flex-col justify-center items-center px-6 selection:bg-emerald-100">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500" />

      <Link
        href="/"
        className="absolute top-10 left-10 flex items-center gap-2 text-stone-400 hover:text-slate-900 font-bold text-sm transition-colors group"
      >
        <ChevronLeft
          size={18}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Back to Home
      </Link>

      <div className="w-full max-w-110">
        {/* Branding & Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest mb-4">
            <ShieldCheck size={14} />
            <span>Secure Access Portal</span>
          </div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight mb-2">
            Campus Waste{" "}
            <span className="text-emerald-600 font-black">Portal</span>
          </h1>
          <p className="text-slate-400 font-medium">
            Please enter your SLTC credentials
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-stone-100 shadow-xl shadow-slate-200/50 relative overflow-hidden">
          <form onSubmit={handleSignIn} className="space-y-5 relative z-10">
            {/* Email Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">
                Email Address
              </label>
              <div className="relative group">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-emerald-500 transition-colors"
                  size={18}
                />
                <input
                  type="email"
                  placeholder="name@sltc.ac.lk"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl pl-12 pr-5 py-4 text-sm focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all"
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest">
                  Password
                </label>

              </div>
              <div className="relative group">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-emerald-500 transition-colors"
                  size={18}
                />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl pl-12 pr-5 py-4 text-sm focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all"
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-slate-900 hover:bg-emerald-600 text-white font-bold py-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-slate-200 group active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  Sign In
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </>
              )}
            </button>
          </form>

          {/* Alert Messages */}
          {status.message && (
            <div
              className={`mt-6 p-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300 ${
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

        {/* Footer Info */}
        <div className="mt-8 text-center">
          <p className="text-xs text-stone-400 font-medium tracking-tight">
            By signing in, you agree to the <br />
            <span className="text-slate-900 font-bold underline cursor-pointer">
              Security & Privacy Policy
            </span>{" "}
            of SLTC
          </p>
        </div>
      </div>
    </div>
  );
}
