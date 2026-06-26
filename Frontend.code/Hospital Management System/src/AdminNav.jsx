import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function AdminNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handlelogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <nav className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* ── Left Brand ── */}
        <div className="flex items-center gap-3">
          <Link to="/admin" className="no-underline">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm overflow-hidden">
              <img
                src="src/assets/logo.png"
                alt="logo"
                className="w-full h-full object-cover"
              />
            </div>
          </Link>
          <Link to="/admin" className="no-underline">
            <div className="leading-tight">
              <h1 className="text-blue-600 font-bold text-sm tracking-wide">ADMIN PANEL</h1>
              <p className="text-slate-400 text-[10px] uppercase tracking-widest">Hospital Dashboard</p>
            </div>
          </Link>
        </div>

        {/* ── Desktop Menu ── */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/AddApointment" className="text-slate-600 hover:text-blue-600 text-sm font-medium transition no-underline">
            Add Appointment
          </Link>
          <Link to="/Appointment" className="text-slate-600 hover:text-blue-600 text-sm font-medium transition no-underline">
            View Appointments
          </Link>
          <Link to="/Adminviewpatient" className="text-slate-600 hover:text-blue-600 text-sm font-medium transition no-underline">
            View Patients
          </Link>
          <button
            onClick={handlelogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition active:scale-95"
          >
            Logout
          </button>
        </div>

        {/* ── Hamburger (mobile only) ── */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-lg hover:bg-slate-100 transition gap-[5px]"
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-slate-600 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`block w-5 h-0.5 bg-slate-600 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-slate-600 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
        </button>
      </div>

      {/* ── Mobile Dropdown ── */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-64 border-t border-slate-100" : "max-h-0"}`}>
        <div className="flex flex-col px-4 py-3 gap-1 bg-white">
          <Link
            to="/AddApointment"
            onClick={() => setMenuOpen(false)}
            className="text-slate-600 hover:text-blue-600 hover:bg-blue-50 text-sm font-medium px-3 py-2.5 rounded-lg transition no-underline"
          >
            Add Appointment
          </Link>
          <Link
            to="/Appointment"
            onClick={() => setMenuOpen(false)}
            className="text-slate-600 hover:text-blue-600 hover:bg-blue-50 text-sm font-medium px-3 py-2.5 rounded-lg transition no-underline"
          >
            View Appointments
          </Link>
          <Link
            to="/Adminviewpatient"
            onClick={() => setMenuOpen(false)}
            className="text-slate-600 hover:text-blue-600 hover:bg-blue-50 text-sm font-medium px-3 py-2.5 rounded-lg transition no-underline"
          >
            View Patients
          </Link>
          <div className="pt-1 pb-1">
            <button
              onClick={handlelogout}
              className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition active:scale-95"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}