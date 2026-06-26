import React, { useState } from 'react';
import axios from 'axios';
import AdminNav from './AdminNav';
import { useNavigate, Link } from 'react-router-dom';

export default function AddApointment() {
  const navigate = useNavigate();

  const [Addapointment, setAddapointment] = useState({
    name: "",
    age: "",
    bloodGroup: "",
    symptoms: "",
    number: "",
    email: "",
    date: "",
    time: "",
    status: "PENDING",
    paymentStatus: "UNPAID"
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setAddapointment({ ...Addapointment, [e.target.name]: e.target.value });
  };

  const handlePayment = async () => {
    if (!Addapointment.name || !Addapointment.age || !Addapointment.number || !Addapointment.date || !Addapointment.time) {
      alert("Please fill all fields");
      return;
    }
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:8085/create-order");
      const order = res.data;
      const options = {
        key: "rzp_test_SYaRTTG9NRtosQ",
        amount: order.amount,
        currency: "INR",
        name: "SiddhiVinayak Hospital",
        description: "Appointment Payment",
        handler: async function (response) {
          const finalData = { ...Addapointment, status: "PENDING", paymentStatus: "PAID" };
          await axios.post("http://localhost:8085/insertAppoiement", finalData);
          alert("✅ Payment Successful & Appointment Booked");
          navigate("/paymentsuccess", { state: finalData });
          setAddapointment({
            name: "", age: "", bloodGroup: "", symptoms: "",
            number: "", email: "", date: "", time: "",
            status: "PENDING", paymentStatus: "UNPAID"
          });
          setLoading(false);
        },
        prefill: { name: Addapointment.name, email: Addapointment.email, contact: Addapointment.number },
        theme: { color: "#0f6e56" }
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.log(error);
      alert("Payment Failed ❌");
      setLoading(false);
    }
  };

  const inputClass = `
    w-full px-4 py-2.5 text-sm text-gray-800 bg-gray-50 border border-gray-200
    rounded-lg outline-none transition-all duration-200
    focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100
    placeholder:text-gray-400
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
                <div className="w-9 h-9 rounded-md bg-teal-500 flex items-center justify-center text-white text-lg font-bold">
                  <img
                    src="src/assets/logo.png"
                    alt="logo"
                    className="w-full h- rounded-md object-cover"
                  />
                </div>
                <span className="text-teal-400 text-xs font-semibold uppercase tracking-widest">SiddhiVinayak Hospital</span>
              </div>
              <h1 className="text-white text-2xl font-bold mt-2">Book an Appointment</h1>
              <p className="text-slate-400 text-sm mt-1">Fill in the details below to schedule your visit</p>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">

            {/* Section: Patient Info */}
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-teal-500 inline-block rounded" />
              Patient Information
            </p>

            <div className="grid grid-cols-2 gap-4 mb-4">

              {/* Full Name - full width */}
              <div className="col-span-2">
                <label className={labelClass}>Full Name</label>
                <input
                  name="name"
                  placeholder="e.g. Rahul Sharma"
                  value={Addapointment.name}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* Age */}
              <div>
                <label className={labelClass}>Age</label>
                <input
                  type="number"
                  name="age"
                  placeholder="Years"
                  value={Addapointment.age}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* Blood Group - dropdown */}
              <div>
                <label className={labelClass}>Blood Group</label>
                <select
                  name="bloodGroup"
                  value={Addapointment.bloodGroup}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select Blood Group</option>
                  {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>

              {/* Symptoms - full width */}
              <div className="col-span-2">
                <label className={labelClass}>Symptoms</label>
                <input
                  name="symptoms"
                  placeholder="e.g. Fever, Headache, Cough"
                  value={Addapointment.symptoms}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

            </div>

            {/* Section: Contact */}
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-4 mt-6 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-teal-500 inline-block rounded" />
              Contact Details
            </p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelClass}>Mobile Number</label>
                <input
                  type="number"
                  name="number"
                  placeholder="10-digit number"
                  value={Addapointment.number}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Email Address</label>
                <input
                  name="email"
                  placeholder="patient@email.com"
                  value={Addapointment.email}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Section: Schedule */}
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-4 mt-6 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-teal-500 inline-block rounded" />
              Schedule
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className={labelClass}>Appointment Date</label>
                <input
                  type="date"
                  name="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={Addapointment.date}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Appointment Time</label>
                <input
                  type="time"
                  name="time"
                  value={Addapointment.time}
                  onChange={handleChange}
                  className={inputClass}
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

            {/* Buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={handlePayment}
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[#0f2027] text-white text-sm font-semibold tracking-wide hover:bg-teal-700 active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Processing Payment...
                  </>
                ) : (
                  <> ₹ Pay &amp; Book Appointment </>
                )}
              </button>

              <Link to="/ReApointment" className="w-full">
                <button className="w-full py-3 rounded-xl border border-teal-500 text-teal-700 text-sm font-semibold hover:bg-teal-50 active:scale-[0.98] transition-all duration-200">
                  ↻ Update / Re-Appointment
                </button>
              </Link>
            </div>

          </div>

          {/* Footer note */}
          <p className="text-center text-xs text-gray-400 mt-4">
            Secured payment powered by Razorpay &nbsp;·&nbsp; SiddhiVinayak Hospital
          </p>

        </div>
      </div>
    </div>
  );
}