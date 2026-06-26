import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminNav from "./AdminNav";

export default function Adminviewpatient() {
  const [patient, setPatient] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("id");

  useEffect(() => {
    fetchpatient();
  }, []);

  const fetchpatient = () => {
    axios
      .get("http://localhost:8085/findallpationt")
      .then((res) => setPatient(res.data))
      .catch((err) => console.log(err));
  };

  const UrgencyBadge = ({ urgency }) => {
    const val = urgency?.toLowerCase();
    if (val === "yes")
      return (
        <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full">
          ● YES
        </span>
      );
    return (
      <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
        ● NO
      </span>
    );
  };

  const filtered = patient
    .filter((a) => {
      const q = search.toLowerCase();
      return (
        !q ||
        a.name?.toLowerCase().includes(q) ||
        a.blood?.toLowerCase().includes(q) ||
        a.prescription?.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.name?.localeCompare(b.name);
      if (sortBy === "urgency") return a.urgency?.localeCompare(b.urgency);
      return a.id - b.id;
    });

  const counts = {
    total: patient.length,
    urgent: patient.filter((a) => a.urgency?.toLowerCase() === "yes").length,
    notUrgent: patient.filter((a) => a.urgency?.toLowerCase() === "no").length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNav />

      <div className="p-6 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Current Patient List
        </h2>

        {/* Stats Bar */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Total</p>
            <p className="text-2xl font-semibold text-gray-800">{counts.total}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Urgent</p>
            <p className="text-2xl font-semibold text-red-600">{counts.urgent}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Not Urgent</p>
            <p className="text-2xl font-semibold text-green-700">{counts.notUrgent}</p>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap gap-3 mb-4">
          <input
            type="text"
            placeholder="Search by name, blood group, prescription…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-[200px] border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="id">Sort by ID</option>
            <option value="name">Sort by Name</option>
            <option value="urgency">Sort by Urgency</option>
          </select>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto relative z-0">
            <div className="overflow-y-auto max-h-[480px]">
              <table className="w-full text-sm">
                <thead className="sticky top-0 z-[5]">
                  <tr className="bg-[#1a2233] text-[#9ba8bb] text-xs uppercase tracking-wider">
                    <th className="px-4 py-3 text-left font-medium">ID</th>
                    <th className="px-4 py-3 text-left font-medium">Name</th>
                    <th className="px-4 py-3 text-left font-medium">Age</th>
                    <th className="px-4 py-3 text-left font-medium">Blood</th>
                    <th className="px-4 py-3 text-left font-medium">Prescription</th>
                    <th className="px-4 py-3 text-left font-medium">Dose</th>
                    <th className="px-4 py-3 text-left font-medium">Urgency</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-10 text-gray-400">
                        No patients found.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((a) => (
                      <tr
                        key={a.id}
                        className="border-t border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-4 py-3 text-gray-400 text-xs">{a.id}</td>
                        <td className="px-4 py-3 font-semibold text-gray-800">{a.name}</td>
                        <td className="px-4 py-3 text-gray-600">{a.age}</td>
                        <td className="px-4 py-3 text-gray-600">{a.blood}</td>
                        <td className="px-4 py-3 text-gray-600">{a.prescription}</td>
                        <td className="px-4 py-3 text-gray-600">{a.dose}</td>
                        <td className="px-4 py-3">
                          <UrgencyBadge urgency={a.urgency} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t border-gray-200 text-xs text-gray-500">
            <span>Showing {filtered.length} patient{filtered.length !== 1 ? "s" : ""}</span>
            <button
              onClick={fetchpatient}
              className="px-4 py-1.5 border border-gray-300 rounded-lg text-xs hover:bg-white transition-colors"
            >
              ↺ Refresh
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

