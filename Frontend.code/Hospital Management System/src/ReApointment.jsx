import React, { useState } from "react";
import axios from "axios";
import AdminNav from "./AdminNav";

export default function ReApointment() {

  const [data, setData] = useState({
    name: "",
    age: "",
    symptoms: "",
    number: "",
    email: "",
    date: "",
    time: "",
    status: "PENDING",
    paymentStatus: "UNPAID"
  });

  const [fetched, setFetched] = useState(false);

  const fetchData = () => {
    if (!data.number) {
      alert("Enter Mobile Number");
      return;
    }
    axios
      .get(`http://localhost:8085/getbymobilenum/${data.number}`)
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : [res.data];
        if (!list || list.length === 0) {
          alert("No record found");
          return;
        }
        const record = list.find(
          (item) => item?.status?.toUpperCase() === "REJECTED"
        );
        if (!record) {
          alert("Only REJECTED Appointment can Re-Appointment ❌");
          return;
        }
        setData({
          name: record.name || "",
          age: record.age || "",
          symptoms: record.symptoms || "",
          number: record.number || "",
          email: record.email || "",
          date: "",
          time: "",
          status: "PENDING",
          paymentStatus: "UNPAID"
        });
        setFetched(true);
      })
      .catch((err) => {
        console.log(err);
        alert("Server Error");
      });
  };

  const handleSubmit = () => {
    if (!data.number || !data.date || !data.time) {
      alert("Please fill all fields");
      return;
    }
    axios
      .post("http://localhost:8085/insertAppoiement", data)
      .then(() => alert("Re-Appointment Booked ✅"));
  };

  const inputClass = `
    w-full px-4 py-2.5 text-sm text-gray-800 bg-gray-50 border border-gray-200
    rounded-lg outline-none transition-all duration-200
    focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100
    placeholder:text-gray-400
  `;

  const disabledClass = `
    w-full px-4 py-2.5 text-sm text-gray-500 bg-gray-100 border border-gray-200
    rounded-lg outline-none cursor-not-allowed
  `;

  const labelClass = "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-slate-100">
      <AdminNav />

      <div className="flex justify-center items-start py-10 px-4">
        <div className="w-full max-w-lg">

          {/* Header Card */}
          <div className="bg-[#0f2027] rounded-2xl px-8 py-6 mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-teal-500 opacity-10 rounded-full -translate-y-10 translate-x-10" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-teal-400 opacity-10 rounded-full translate-y-8 -translate-x-6" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-1">
                <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center text-white text-lg font-bold">
                  <img
                    src="src/assets/logo.png"
                    alt="logo"
                    className="w-full h- rounded-md object-cover"
                  />
                </div>
                <span className="text-teal-400 text-xs font-semibold uppercase tracking-widest">SiddhiVinayak Hospital</span>
              </div>
              <h1 className="text-white text-2xl font-bold mt-2">Re-Appointment</h1>
              <p className="text-slate-400 text-sm mt-1">Reschedule your rejected appointment</p>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">

            {/* Section: Fetch by Mobile */}
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-teal-500 inline-block rounded" />
              Find Rejected Appointment
            </p>

            <div className="flex gap-3 mb-6">
              <div className="flex-1">
                <label className={labelClass}>Mobile Number</label>
                <input
                  className={inputClass}
                  placeholder="Enter 10-digit number"
                  value={data.number}
                  onChange={(e) => setData({ ...data, number: e.target.value })}
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={fetchData}
                  className="px-5 py-2.5 bg-[#0f2027] text-white text-sm font-semibold rounded-lg hover:bg-teal-700 active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
                >
                  Fetch Details
                </button>
              </div>
            </div>

            {/* Section: Auto-filled Patient Info */}
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-teal-500 inline-block rounded" />
              Patient Information
              {fetched && (
                <span className="ml-auto inline-flex items-center gap-1 bg-green-50 text-green-700 border border-green-200 text-xs font-semibold px-2.5 py-1 rounded-full">
                  ✓ Record Found
                </span>
              )}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="col-span-2">
                <label className={labelClass}>Full Name</label>
                <input className={disabledClass} value={data.name || "Auto-filled after fetch"} disabled />
              </div>
              <div>
                <label className={labelClass}>Age</label>
                <input className={disabledClass} value={data.age || "—"} disabled />
              </div>
              <div>
                <label className={labelClass}>Symptoms</label>
                <input className={disabledClass} value={data.symptoms || "—"} disabled />
              </div>
              <div className="col-span-2">
                <label className={labelClass}>Email</label>
                <input className={disabledClass} value={data.email || "—"} disabled />
              </div>
            </div>

            {/* Section: New Schedule */}
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-teal-500 inline-block rounded" />
              New Schedule
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className={labelClass}>New Date</label>
                <input
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  className={inputClass}
                  onChange={(e) => setData({ ...data, date: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>New Time</label>
                <input
                  type="time"
                  className={inputClass}
                  onChange={(e) => setData({ ...data, time: e.target.value })}
                />
              </div>
            </div>

            {/* Status Pills */}
            <div className="flex gap-3 mb-6">
              <span className="inline-flex items-center gap-1.5 bg-yellow-50 text-yellow-700 border border-yellow-200 text-xs font-semibold px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full inline-block" />
                Status: Pending
              </span>
              <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-600 border border-red-200 text-xs font-semibold px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full inline-block" />
                Payment: Unpaid
              </span>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={!data.number || !data.date || !data.time}
              className={`w-full py-3 rounded-xl text-white text-sm font-semibold tracking-wide transition-all duration-200 active:scale-[0.98]
                ${!data.number || !data.date || !data.time
                  ? "bg-gray-300 cursor-not-allowed text-gray-400"
                  : "bg-[#0f2027] hover:bg-teal-700"
                }`}
            >
              ✓ Book Re-Appointment
            </button>

          </div>

          {/* Footer note */}
          <p className="text-center text-xs text-gray-400 mt-4">
            Only rejected appointments are eligible for re-scheduling &nbsp;·&nbsp; SiddhiVinayak Hospital
          </p>

        </div>
      </div>
    </div>
  );
}