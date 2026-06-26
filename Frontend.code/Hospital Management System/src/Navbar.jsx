import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">

        {/* ── Logo / Brand ── */}
        <Link to="/" className="flex items-center gap-2 no-underline">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
            <img
              src="src/assets/logo.png"   // 👈 apna image path
              alt="logo"
              className="w-9 h-9 rounded-xl object-cover shadow-sm"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-blue-600 font-bold text-sm tracking-wide">
              SIDDHIVINAYAK
            </span>
            <span className="text-slate-400 text-[10px] tracking-widest uppercase">
              Hospital
            </span>
          </div>
        </Link>

        {/* ── Center Title (hidden on small screens) ── */}
        {/* <div className="hidden md:flex flex-col items-center">
          <h1 className="text-slate-800 font-semibold text-base tracking-tight">
            Welcome to Siddhivinayak Hospital
          </h1>
          <p className="text-slate-400 text-xs">Compassionate care, every day</p>
        </div> */}

        {/* ── Right Actions ── */}
        <div className="flex items-center gap-3">
          {/* <Link
            to="/"
            className="hidden sm:block text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors no-underline"
          >
            Dashboard
          </Link> */}

          <Link to="/auth">
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-xl transition-colors shadow-sm">
              Registration
            </button>
          </Link>

          {/* Mobile menu toggle */}
          {/* <button
            className="sm:hidden flex flex-col gap-1 p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-slate-600 transition-all ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
            <span className={`block w-5 h-0.5 bg-slate-600 transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-slate-600 transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </button> */}
        </div>
      </div>

      {/* ── Mobile Dropdown ── */}
      {/* {menuOpen && (
        <div className="sm:hidden border-t border-slate-100 bg-white px-4 py-3 flex flex-col gap-3">
          <p className="text-slate-700 font-semibold text-sm text-center">
            Welcome to Siddhivinayak Hospital
          </p>
          <Link
            to="/"
            className="text-slate-600 text-sm font-medium py-2 border-b border-slate-100 no-underline"
            onClick={() => setMenuOpen(false)}
          >
            Dashboard
          </Link>
          <Link to="/auth" onClick={() => setMenuOpen(false)}>
            <button className="w-full bg-blue-600 text-white text-sm font-semibold py-2 rounded-xl">
              Registration
            </button>
          </Link>
        </div>
      )} */}
    </nav>
  );
}