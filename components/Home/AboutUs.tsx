"use client";

import {
  Database,
  BarChart3,
  Recycle,
  Globe2,
  CheckCircle2,
  Leaf,
} from "lucide-react";

export default function AboutUs() {
  const pillars = [
    {
      icon: <Database className="text-emerald-600" size={24} />,
      title: "Record",
      text: "Daily logging of campus waste and organic collection points.",
    },
    {
      icon: <BarChart3 className="text-blue-600" size={24} />,
      title: "Analyze",
      text: "Advanced data processing to identify generation patterns.",
    },
    {
      icon: <Recycle className="text-amber-600" size={24} />,
      title: "Visualize",
      text: "Transparent reporting on composting and sustainability metrics.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9F8] text-slate-900 font-sans selection:bg-emerald-100">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-32">
        {/* Header Section */}
        <div className="mb-16">
          <div className="flex items-center gap-2 text-emerald-600 font-bold uppercase tracking-[0.2em] text-xs mb-4">
            <Globe2 size={16} />
            <span>Our Mission</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-800 tracking-tight leading-tight mb-8">
            Empowering SLTC with <br />
            <span className="text-emerald-600 italic">Data-Driven</span>{" "}
            Sustainability.
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Description */}
          <div className="lg:col-span-7">
            <p className="text-xl md:text-2xl text-slate-500 leading-relaxed font-medium mb-8">
              The{" "}
              <span className="text-slate-900 font-bold underline decoration-emerald-500/30 underline-offset-4">
                SLTC Waste Management Evidence Database
              </span>{" "}
              is a specialized digital platform developed to bridge the gap
              between waste generation and environmental accountability.
            </p>

            <div className="space-y-6">
              <p className="text-slate-600 leading-relaxed">
                As Sri Lanka Technology Campus grows, so does our responsibility
                toward the environment. This platform serves as the central
                nervous system for our green initiatives, supporting
                transparent, evidence-based management of daily campus waste
                logs.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                {["Transparency", "Sustainability", "Innovation"].map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center gap-1.5 px-4 py-2 bg-white border border-stone-100 rounded-full text-sm font-bold text-slate-700 shadow-sm"
                  >
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Pillars/Features Sidebar */}
          <div className="lg:col-span-5 space-y-4">
            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="flex gap-5 items-start">
                  <div className="p-3 bg-stone-50 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    {pillar.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Quote Card */}
            <div className="bg-emerald-600 p-8 rounded-[2.5rem] text-white relative overflow-hidden mt-8 shadow-xl shadow-emerald-100">
              <Leaf
                className="absolute -bottom-4 -right-4 text-emerald-500 opacity-50"
                size={100}
              />
              <p className="relative z-10 text-emerald-50 font-medium italic mb-4">
                `Transforming campus waste into actionable insights for a
                greener tomorrow.`
              </p>
              <div className="relative z-10 flex items-center gap-3">
                <div className="h-px w-8 bg-emerald-400"></div>
                <span className="text-[10px] font-black uppercase tracking-widest">
                  SLTC Environmental Unit
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Location Indicator */}
        <div className="mt-24 text-center">
          <p className="text-[10px] font-black text-stone-300 uppercase tracking-[0.3em] mb-4">
            Operating At
          </p>
          <p className="text-slate-400 font-bold tracking-tight">
            Sri Lanka Technology Campus • Padukka, Sri Lanka
          </p>
        </div>
      </div>
    </div>
  );
}
