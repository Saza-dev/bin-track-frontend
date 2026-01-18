"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, Leaf, BarChart2, Zap } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 overflow-hidden bg-[#F8F9F8]">
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-emerald-100 rounded-full blur-3xl opacity-30 animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30" />

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-stone-100 shadow-sm mb-8 animate-fade-in">
          <ShieldCheck className="text-emerald-500" size={16} />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
            Official SLTC Resource
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 tracking-tight leading-[0.95] mb-8">
          Smart Waste <br />
          <span className="text-emerald-600 relative">
            Management
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 358 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 9C118.957 4.47226 238.497 3.35974 355 9"
                stroke="#10B981"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        {/* Subtext */}
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-500 font-medium leading-relaxed mb-12">
          Sri Lanka Technological Campus leverages data-driven solutions to
          track, analyze, and optimize waste processes across all campus
          facilities for a{" "}
          <span className="text-slate-900 font-bold">
            carbon-neutral future.
          </span>
        </p>

        {/* CTA Section */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/sign-in"
            className="group relative flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-4xl font-bold text-lg transition-all hover:bg-slate-800 hover:scale-105 shadow-xl shadow-slate-200 active:scale-95"
          >
            Access Portal
            <ArrowRight
              className="group-hover:translate-x-1 transition-transform"
              size={20}
            />
          </Link>

          <div className="flex items-center gap-6 px-6 py-4">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-white bg-stone-200"
                />
              ))}
            </div>
            <p className="text-left text-[11px] font-bold text-stone-400 uppercase tracking-tighter leading-none">
              Trusted by <br /> Campus Admin
            </p>
          </div>
        </div>
      </div>

      {/* Feature Pills (Floated) */}
      <div className="absolute bottom-10 left-10 hidden xl:flex flex-col gap-3">
        <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-white p-3 rounded-2xl shadow-sm">
          <Leaf className="text-emerald-500" size={18} />
          <span className="text-xs font-bold text-slate-700">
            Eco-Friendly Tracking
          </span>
        </div>
        <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-white p-3 rounded-2xl shadow-sm ml-6">
          <BarChart2 className="text-blue-500" size={18} />
          <span className="text-xs font-bold text-slate-700">
            Live Analytics
          </span>
        </div>
        <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-white p-3 rounded-2xl shadow-sm">
          <Zap className="text-amber-500" size={18} />
          <span className="text-xs font-bold text-slate-700">
            Instant Reports
          </span>
        </div>
      </div>

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern
            id="hero-grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>
    </div>
  );
}
