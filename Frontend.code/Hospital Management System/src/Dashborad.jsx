import React, { useState, useEffect, useRef } from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";

const stats = [
  {
    value: "10,000+",
    label: "Healing Hands",
    desc: "Dedicated professionals",
    color: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-100",
    dot: "bg-rose-400",
  },
  {
    value: "50+",
    label: "Advanced Treatments",
    desc: "Cutting-edge procedures",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
    dot: "bg-blue-400",
  },
  {
    value: "98%",
    label: "Success Rate",
    desc: "Best clinical outcomes",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    dot: "bg-emerald-400",
  },
];

const facilities = [
  {
    icon: "🚨",
    title: "24/7 Emergency Service",
    desc: "Rapid response critical care around the clock",
    tag: "Always Open",
    tagColor: "bg-rose-100 text-rose-700",
    bar: "#f43f5e",
    pct: 100,
  },
  {
    icon: "🔬",
    title: "Modern Operation Theater",
    desc: "Advanced surgical suites for complex procedures",
    tag: "World-class",
    tagColor: "bg-violet-100 text-violet-700",
    bar: "#7c3aed",
    pct: 90,
  },
  {
    icon: "🧪",
    title: "Advanced Diagnostic Lab",
    desc: "High-precision imaging and pathology services",
    tag: "Fast Results",
    tagColor: "bg-cyan-100 text-cyan-700",
    bar: "#0891b2",
    pct: 85,
  },
  {
    icon: "💊",
    title: "In-House Pharmacy",
    desc: "Full-service pharmacy available 24 hours a day",
    tag: "24 hrs",
    tagColor: "bg-amber-100 text-amber-700",
    bar: "#d97706",
    pct: 95,
  },
  {
    icon: "🚑",
    title: "Ambulance Service",
    desc: "GPS-tracked fleet staffed with paramedic teams",
    tag: "GPS Tracked",
    tagColor: "bg-emerald-100 text-emerald-700",
    bar: "#059669",
    pct: 80,
  },
  {
    icon: "👨‍⚕️",
    title: "Experienced Specialists",
    desc: "100+ top-rated consultants across all departments",
    tag: "100+ Doctors",
    tagColor: "bg-blue-100 text-blue-700",
    bar: "#2563eb",
    pct: 98,
  },
];

const animStyles = `
  @keyframes riseIn {
    from { opacity: 0; transform: translateY(28px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes fadeSlideLeft {
    from { opacity: 0; transform: translateX(-18px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes iconSpin {
    0%   { transform: rotate(0deg) scale(1); }
    30%  { transform: rotate(-12deg) scale(1.25); }
    65%  { transform: rotate(8deg) scale(1.15); }
    100% { transform: rotate(0deg) scale(1); }
  }
  @keyframes tagSlide {
    from { opacity: 0; transform: translateX(-8px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes barGrow {
    from { width: 0; }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.3; }
  }
  @keyframes heroBadge {
    from { opacity: 0; transform: translateY(-10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes heroText {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes statCard {
    from { opacity: 0; transform: translateY(20px) scale(0.96); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes ctaPop {
    from { opacity: 0; transform: scale(0.97) translateY(12px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }

  .hero-badge    { animation: heroBadge 0.5s ease 0.2s both; }
  .hero-text     { animation: heroText 0.6s ease 0.4s both; }
  .stat-card-0   { animation: statCard 0.5s cubic-bezier(.34,1.4,.64,1) 0.55s both; }
  .stat-card-1   { animation: statCard 0.5s cubic-bezier(.34,1.4,.64,1) 0.68s both; }
  .stat-card-2   { animation: statCard 0.5s cubic-bezier(.34,1.4,.64,1) 0.81s both; }
  .section-head  { animation: fadeSlideLeft 0.5s ease 0.3s both; }
  .cta-banner    { animation: ctaPop 0.55s cubic-bezier(.34,1.4,.64,1) 0.2s both; }

  .fac-card {
    background: #ffffff;
    border: 1px solid #f1f5f9;
    border-radius: 16px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    cursor: default;
    opacity: 0;
    animation: riseIn 0.5s cubic-bezier(.34,1.4,.64,1) forwards;
    transition: border-color 0.2s, transform 0.22s cubic-bezier(.34,1.4,.64,1), box-shadow 0.22s;
    position: relative;
  }
  .fac-card:hover {
    border-color: #bfdbfe;
    transform: translateY(-5px) scale(1.015);
    box-shadow: 0 10px 28px rgba(59,130,246,0.1);
    z-index: 2;
  }
  .fac-card:hover .fac-icon  { animation: iconSpin 0.55s cubic-bezier(.34,1.4,.64,1); }
  .fac-card:hover .fac-tag   { animation: tagSlide 0.25s ease forwards; }
  .fac-card:hover .fac-bar   { animation: barGrow 0.55s cubic-bezier(.22,.68,0,1.2) forwards; }
  .fac-card:hover .fac-dot   { animation: pulse 1.2s ease infinite; }

  .fac-icon  { font-size: 26px; line-height: 1; }
  .fac-title { font-size: 15px; font-weight: 600; color: #1e293b; line-height: 1.35; }
  .fac-desc  { font-size: 13px; color: #94a3b8; line-height: 1.6; flex: 1; }
  .fac-bar-track {
    height: 3px; border-radius: 99px;
    background: #f1f5f9; overflow: hidden;
  }
  .fac-bar {
    height: 100%; border-radius: 99px;
    animation: barGrow 0.9s cubic-bezier(.22,.68,0,1.2) forwards;
  }
  .fac-footer {
    display: flex; align-items: center;
    justify-content: space-between; margin-top: 2px;
  }
  .fac-tag {
    font-size: 11px; font-weight: 500;
    padding: 3px 10px; border-radius: 99px;
  }
  .fac-dot {
    width: 7px; height: 7px;
    border-radius: 50%; opacity: 0.4;
  }
`;

export default function Dashboard() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <style>{animStyles}</style>
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-10">

        {/* ── Hero ── */}
        <div className="relative w-full rounded-3xl overflow-hidden">
          <img
            src="/hospital.img/img9.png"
            alt="hospital"
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent" />

          <div className="absolute top-6 left-6 hero-badge">
            <span className="inline-flex items-center gap-2 bg-white/90 border border-slate-200 text-slate-600 text-xs font-medium px-4 py-2 rounded-full shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Now Accepting Patients
            </span>
          </div>

          <div className="absolute bottom-0 left-0 right-0 px-8 pb-8 hero-text">
            <p className="text-xs tracking-widest text-slate-400 uppercase mb-2 font-medium">
              Excellence in Healthcare
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 leading-tight mb-3">
              Healing with <span className="text-blue-600">Heart</span> &amp; Science
            </h1>
            <p className="text-slate-500 text-base max-w-md">
              World-class medical care delivered with compassion and an unwavering commitment to your wellbeing.
            </p>
          </div>
        </div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((s, i) => (
            <div
              key={i}
              className={`stat-card-${i} ${s.bg} ${s.border} border rounded-2xl p-6 flex flex-col gap-2`}
            >
              <div className={`w-2 h-2 rounded-full ${s.dot}`} />
              <div className={`text-3xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-slate-700 font-semibold text-sm">{s.label}</div>
              <div className="text-slate-400 text-xs">{s.desc}</div>
            </div>
          ))}
        </div>

        {/* ── Facilities ── */}
        <div>
          <div className="section-head flex items-center gap-4 mb-6">
            <div>
              <p className="text-xs tracking-widest text-slate-400 uppercase font-medium mb-1">
                What We Offer
              </p>
              <h2 className="text-2xl font-bold text-slate-800">Hospital Facilities</h2>
            </div>
            <div className="flex-1 h-px bg-slate-200 ml-2" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {facilities.map((f, i) => (
              <div
                key={i}
                className="fac-card"
                style={{ animationDelay: `${i * 75}ms` }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span className="fac-icon">{f.icon}</span>
                  <span className="fac-dot" style={{ background: f.bar }} />
                </div>
                <div className="fac-title">{f.title}</div>
                <div className="fac-desc">{f.desc}</div>
                <div className="fac-bar-track">
                  <div
                    className="fac-bar"
                    style={{
                      width: `${f.pct}%`,
                      background: f.bar,
                      animationDelay: `${i * 75 + 300}ms`,
                    }}
                  />
                </div>
                <div className="fac-footer">
                  <span className={`fac-tag ${f.tagColor}`}>{f.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="cta-banner bg-blue-600 rounded-2xl px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white text-xl font-bold mb-1">
              Ready to book a consultation?
            </h3>
            <p className="text-blue-200 text-sm">
              No referral needed — speak to our care team today.
            </p>
          </div>
          <Link
            to="/auth"
            className="bg-white text-blue-600 font-semibold text-sm px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors whitespace-nowrap shadow-sm inline-block"
          >
            Book Appointment →
          </Link>
        </div>

      </div>
    </div>
  );
}