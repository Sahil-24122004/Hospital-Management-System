import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminNav from "./AdminNav";

export default function Appointment() {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortBy, setSortBy] = useState("id");

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = () => {
    axios
      .get("http://localhost:8085/findallappoiement")
      .then((res) => setAppointments(res.data))
      .catch((err) => console.log(err));
  };

  const filtered = appointments
    .filter((a) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        a.name?.toLowerCase().includes(q) ||
        a.email?.toLowerCase().includes(q) ||
        a.symptoms?.toLowerCase().includes(q);
      const matchStatus = !statusFilter || a.status === statusFilter;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.name?.localeCompare(b.name);
      if (sortBy === "date") return a.date?.localeCompare(b.date);
      return a.id - b.id;
    });

  const counts = {
    total: appointments.length,
    approved: appointments.filter((a) => a.status === "Approved").length,
    rejected: appointments.filter((a) => a.status === "Rejected").length,
    pending: appointments.filter((a) => a.status === "PENDING").length,
  };

  const StatusBadge = ({ status }) => {
    if (status === "Approved")
      return (
        <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
          ✓ APPROVED
        </span>
      );
    if (status === "Rejected")
      return (
        <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full">
          ✗ REJECTED
        </span>
      );
    return (
      <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full">
        ● PENDING
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNav />

      <div className="p-6 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Appointment List
        </h2>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Total</p>
            <p className="text-2xl font-semibold text-gray-800">{counts.total}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Approved</p>
            <p className="text-2xl font-semibold text-green-700">{counts.approved}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Rejected</p>
            <p className="text-2xl font-semibold text-red-600">{counts.rejected}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Pending</p>
            <p className="text-2xl font-semibold text-yellow-600">{counts.pending}</p>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap gap-3 mb-4">
          <input
            type="text"
            placeholder="Search by name, email, symptoms…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-[200px] border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="">All statuses</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
            <option value="PENDING">Pending</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="id">Sort by ID</option>
            <option value="name">Sort by Name</option>
            <option value="date">Sort by Date</option>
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
                    <th className="px-4 py-3 text-left font-medium">Patient Name</th>
                    <th className="px-4 py-3 text-left font-medium">Age</th>
                    <th className="px-4 py-3 text-left font-medium">Symptoms</th>
                    <th className="px-4 py-3 text-left font-medium">Phone</th>
                    <th className="px-4 py-3 text-left font-medium">Email</th>
                    <th className="px-4 py-3 text-left font-medium">Date</th>
                    <th className="px-4 py-3 text-left font-medium">Time</th>
                    <th className="px-4 py-3 text-left font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="text-center py-10 text-gray-400">
                        No appointments found.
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
                        <td className="px-4 py-3 text-gray-600">{a.symptoms}</td>
                        <td className="px-4 py-3 text-gray-600">{a.number}</td>
                        <td className="px-4 py-3 text-blue-600 text-xs truncate max-w-[160px]">
                          {a.email}
                        </td>
                        <td className="px-4 py-3 text-gray-600">{a.date}</td>
                        <td className="px-4 py-3 text-gray-600">{a.time}</td>
                        <td className="px-4 py-3">
                          <StatusBadge status={a.status} />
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
            <span>Showing {filtered.length} appointment{filtered.length !== 1 ? "s" : ""}</span>
            <button
              onClick={fetchAppointments}
              className="px-4 py-1.5 border border-gray-300 rounded-lg text-xs hover:bg-white transition-colors"
            >
              ↺ Refresh
            </button>
          </div>
        </div>
      </div>
    </div >
  );
}