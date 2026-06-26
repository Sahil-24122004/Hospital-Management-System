import React, { useEffect, useState } from "react";
import axios from "axios";
import DNav from "./DNav";

export default function PatientRegistration() {
  const [patient, setPatient] = useState([]);
  const [editpatient, seteditpatient] = useState(null);
  const [viewPatient, setViewPatient] = useState(null);
  const [search, setSearch] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    fetchpatient();
  }, []);

  const fetchpatient = () => {
    axios
      .get("http://localhost:8085/findallpationt")
      .then((res) => setPatient(res.data))
      .catch((err) => console.log(err));
  };

  const deletepatient = (id) => {
    axios
      .delete(`http://localhost:8085/deletebyid/${id}`)
      .then(() => {
        setDeleteConfirm(null);
        fetchpatient();
      })
      .catch((err) => console.log(err));
  };

  const handleEdit = (p) => seteditpatient({ ...p });

  const handleChange = (e) =>
    seteditpatient({ ...editpatient, [e.target.name]: e.target.value });

  const updatePatient = () => {
    axios
      .put("http://localhost:8085/updatePatient", editpatient)
      .then(() => {
        seteditpatient(null);
        fetchpatient();
      })
      .catch((err) => console.log(err));
  };

  const handleView = (id) => {
    axios
      .get(`http://localhost:8085/findbyid/${id}`)
      .then((res) => setViewPatient(res.data))
      .catch((err) => console.log(err));
  };

  const urgencyColor = (u) => {
    const val = (u || "").toLowerCase();
    if (val === "high" || val === "critical") return { bg: "bg-red-50", text: "text-red-600", dot: "bg-red-500", border: "border-red-200" };
    if (val === "medium") return { bg: "bg-amber-50", text: "text-amber-600", dot: "bg-amber-500", border: "border-amber-200" };
    return { bg: "bg-emerald-50", text: "text-emerald-600", dot: "bg-emerald-500", border: "border-emerald-200" };
  };

  const bloodColor = (b) => {
    const colors = {
      "A+": "bg-rose-100 text-rose-700", "A-": "bg-rose-100 text-rose-700",
      "B+": "bg-orange-100 text-orange-700", "B-": "bg-orange-100 text-orange-700",
      "O+": "bg-blue-100 text-blue-700", "O-": "bg-blue-100 text-blue-700",
      "AB+": "bg-purple-100 text-purple-700", "AB-": "bg-purple-100 text-purple-700",
    };
    return colors[b] || "bg-slate-100 text-slate-600";
  };

  const filtered = patient.filter(
    (p) =>
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.blood?.toLowerCase().includes(search.toLowerCase()) ||
      String(p.id).includes(search)
  );

  const inputCls =
    "w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all";

  return (
    <div className="min-h-screen bg-slate-50">
      <DNav />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap');
        .page-font { font-family: 'DM Sans', sans-serif; }
        .display-font { font-family: 'Playfair Display', serif; }
        @keyframes slideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn  { from { opacity:0; } to { opacity:1; } }
        .slide-up { animation: slideUp 0.35s ease both; }
        .fade-in  { animation: fadeIn  0.25s ease both; }
        .row-hover:hover { background: #f8faff; transition: background 0.15s; }
      `}</style>

      <div className="page-font max-w-7xl mx-auto px-6 py-8">

        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 slide-up">
          <div>
            <h1 className="display-font text-3xl text-slate-800">Patient Records</h1>
            <p className="text-slate-400 text-sm mt-1">
              {patient.length} patient{patient.length !== 1 ? "s" : ""} registered
            </p>
          </div>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
            </svg>
            <input
              placeholder="Search name, blood, ID…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 w-64 transition-all"
            />
          </div>
        </div>

        {/* ── Table Card ── */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden slide-up">
          <div className="overflow-x-auto overflow-y-auto" style={{ maxHeight: "480px" }}>
            <table className="w-full text-sm">
              <thead className="sticky top-0 z-10">
                <tr className="bg-slate-50 border-b border-slate-100">
                  {["ID", "Name", "Age", "Blood", "Prescription", "Dose",  "Urgency", "Actions"].map((h) => (
                    <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="text-center py-16 text-slate-400">
                      <div className="text-4xl mb-2">🔍</div>
                      <p className="font-medium">No patients found</p>
                    </td>
                  </tr>
                ) : (
                  filtered.map((a, idx) => {
                    const uc = urgencyColor(a.urgency);
                    return (
                      <tr
                        key={a.id}
                        className="row-hover"
                        style={{ animationDelay: `${idx * 30}ms` }}
                      >
                        <td className="px-5 py-4">
                          <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 font-bold text-xs flex items-center justify-center">
                            {a.id}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold text-sm flex items-center justify-center flex-shrink-0">
                              {(a.name || "?")[0].toUpperCase()}
                            </div>
                            <span className="font-semibold text-slate-800">{a.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-slate-600">{a.age} <span className="text-slate-400 text-xs">yrs</span></td>
                        <td className="px-5 py-4">
                          <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${bloodColor(a.blood)}`}>
                            {a.blood}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-slate-600 max-w-[140px] truncate" title={a.prescription}>{a.prescription}</td>
                        <td className="px-5 py-4 text-slate-600">{a.dose}</td>
                       
                        <td className="px-5 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold ${uc.bg} ${uc.text} ${uc.border}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${uc.dot}`} />
                            {a.urgency}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleView(a.id)}
                              className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
                              title="View"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zm-3-9C7.03 3 2 12 2 12s5.03 9 10 9 10-9 10-9S16.97 3 12 3z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleEdit(a)}
                              className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition-colors"
                              title="Edit"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(a)}
                              className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 transition-colors"
                              title="Delete"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m-7 0a1 1 0 01-1-1V5h10v1a1 1 0 01-1 1H9z" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Edit Modal ── */}
        {editpatient && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg slide-up">
              <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
                <div>
                  <h2 className="display-font text-xl text-slate-800">Update Patient</h2>
                  <p className="text-slate-400 text-xs mt-0.5">Editing record for {editpatient.name}</p>
                </div>
                <button onClick={() => seteditpatient(null)} className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors">✕</button>
              </div>
              <div className="px-6 py-5 grid grid-cols-2 gap-3">
                {[
                  { name: "name", placeholder: "Full Name" },
                  { name: "age", placeholder: "Age" },
                  { name: "blood", placeholder: "Blood Group" },
                  { name: "prescription", placeholder: "Prescription" },
                  { name: "dose", placeholder: "Dose" },
               //   { name: "fees", placeholder: "Fees (₹)" },
                  { name: "urgency", placeholder: "Urgency" },
                ].map((f) => (
                  <div key={f.name} className={f.name === "prescription" ? "col-span-2" : ""}>
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">
                      {f.placeholder}
                    </label>
                    <input
                      name={f.name}
                      placeholder={f.placeholder}
                      value={editpatient[f.name] || ""}
                      onChange={handleChange}
                      className={inputCls}
                    />
                  </div>
                ))}
              </div>
              <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-2">
                <button onClick={() => seteditpatient(null)} className="px-5 py-2 rounded-xl text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors">
                  Cancel
                </button>
                <button onClick={updatePatient} className="px-5 py-2 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── View Modal ── */}
        {viewPatient && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm slide-up">
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                <h2 className="display-font text-xl text-slate-800">Patient Details</h2>
                <button onClick={() => setViewPatient(null)} className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors">✕</button>
              </div>
              <div className="px-6 py-5">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 font-bold text-2xl flex items-center justify-center">
                    {(viewPatient.name || "?")[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-lg leading-tight">{viewPatient.name}</p>
                    <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${bloodColor(viewPatient.blood)}`}>
                      {viewPatient.blood}
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Age", value: `${viewPatient.age} years` },
                    { label: "Prescription", value: viewPatient.prescription },
                    { label: "Dose", value: viewPatient.dose },
                   // { label: "Fees", value: `₹${viewPatient.fees}` },
                    { label: "Urgency", value: viewPatient.urgency },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-center py-2 border-b border-slate-50">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</span>
                      <span className="text-sm font-semibold text-slate-700">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="px-6 py-4 border-t border-slate-100">
                <button onClick={() => setViewPatient(null)} className="w-full py-2 rounded-xl text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors">
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Delete Confirm Modal ── */}
        {deleteConfirm && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm slide-up p-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center text-3xl mx-auto mb-4">🗑️</div>
              <h3 className="display-font text-xl text-slate-800 mb-1">Delete Patient?</h3>
              <p className="text-slate-500 text-sm mb-6">
                This will permanently remove <span className="font-semibold text-slate-700">{deleteConfirm.name}</span>'s record. This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2 rounded-xl text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors">
                  Cancel
                </button>
                <button onClick={() => deletepatient(deleteConfirm.id)} className="flex-1 py-2 rounded-xl text-sm font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors">
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

