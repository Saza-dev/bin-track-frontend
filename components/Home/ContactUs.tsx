"use client";

import {
  Phone,
  MapPin,
  Globe,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";

export default function ContactUs() {
  return (
    <div className="min-h-screen bg-[#F8F9F8] text-slate-900 font-sans selection:bg-emerald-100">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-32">
        <div className=" gap-16 items-start">
          {/* Left Side: Text & Info */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-emerald-600 font-bold uppercase tracking-[0.2em] text-xs mb-4">
              <MessageSquare size={16} />
              <span>Get In Touch</span>
            </div>

            <h1 className="text-5xl font-black text-slate-800 tracking-tight mb-6">
              Contact <span className="text-emerald-600">Us</span>
            </h1>

            <p className="text-lg text-slate-500 leading-relaxed mb-10 font-medium">
              Have questions or feedback regarding the SLTC Waste Management
              Evidence Database? Your input helps us strengthen sustainable
              practices across the campus.
            </p>

            {/* Contact Detail Cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-stone-100 shadow-sm group">
                <div className="p-3 bg-stone-50 rounded-xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest">
                    Campus Location
                  </p>
                  <p className="text-sm font-bold text-slate-700">
                    Padukka, Sri Lanka
                  </p>
                </div>
              </div>

              <a
                href="tel:07756756554"
                className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-stone-100 shadow-sm group hover:border-emerald-200 transition-all"
              >
                <div className="p-3 bg-stone-50 rounded-xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Phone size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest">
                    Phone Line
                  </p>
                  <p className="text-sm font-bold text-slate-700">
                    077 567 56554
                  </p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-stone-300 group-hover:text-emerald-500 transition-colors"
                />
              </a>

              <a
                href="https://www.sltc.ac.lk"
                target="_blank"
                className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-stone-100 shadow-sm group hover:border-emerald-200 transition-all"
              >
                <div className="p-3 bg-stone-50 rounded-xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Globe size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest">
                    Official Website
                  </p>
                  <p className="text-sm font-bold text-slate-700">
                    www.sltc.ac.lk
                  </p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-stone-300 group-hover:text-emerald-500 transition-colors"
                />
              </a>
            </div>
          </div>

          
        </div>

        {/* Footer Accent */}
        <div className="mt-20 flex justify-center opacity-20">
          <div className="flex gap-10">
            <div className="h-1 w-20 bg-stone-300 rounded-full" />
            <div className="h-1 w-20 bg-emerald-500 rounded-full" />
            <div className="h-1 w-20 bg-stone-300 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
