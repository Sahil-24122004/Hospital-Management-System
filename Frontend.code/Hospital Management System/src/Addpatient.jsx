import React, { useState } from 'react'
import axios from 'axios'
import DNav from './DNav'
import jsPDF from "jspdf"

export default function Addpatient() {

  const [patient, setpatient] = useState({
    name: "",
    age: "",
    blood: "",
    prescription: "",
    dose: "",
    fees: "",
    urgency: ""
  });

  const handleChange = (e) => {
    setpatient({
      ...patient,
      [e.target.name]: e.target.value
    });
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8085/insertpationt", patient);
      // generateReceipt(patient);
      alert("Patient Registered ✅");

      setpatient({
        name: "",
        age: "",
        blood: "",
        prescription: "",
        dose: "",
       // fees: "",
        urgency: ""
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F8F7F4" }}>
      <DNav />

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Header */}
        <div style={{ marginBottom: "1.5rem" }}>
          <h1 style={{ fontSize: 26, fontWeight: 600, margin: 0 }}>
            Add Patient
          </h1>
          <p style={{ color: "#888780", fontSize: 14 }}>
            Fill patient details to generate receipt
          </p>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          style={{
            background: "white",
            borderRadius: 14,
            border: "1px solid #E5E4DC",
            padding: "1.5rem"
          }}
        >

          {/* Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,1fr)",
              gap: 14
            }}
          >

            <input name="name" placeholder="Patient Name"
              value={patient.name}
              onChange={handleChange}
              required
              style={inputStyle}
            />

            <input name="age" placeholder="Age"
              value={patient.age}
              onChange={handleChange}
              style={inputStyle}
            />

            <input name="blood" placeholder="Blood Group"
              value={patient.blood}
              onChange={handleChange}
              style={inputStyle}
            />

            {/* <input name="fees" type="number" placeholder="Fees"
              value={patient.fees}
              onChange={handleChange}
              style={inputStyle}
            /> */}

            <input name="dose" placeholder="Dose"
              value={patient.dose}
              onChange={handleChange}
              style={inputStyle}
            />

            <input name="urgency" placeholder="Urgency"
              value={patient.urgency}
              onChange={handleChange}
              style={inputStyle}
            />

            <input name="prescription" placeholder="Prescription"
              value={patient.prescription}
              onChange={handleChange}
              style={inputStyle}
            />

          </div>

          {/* Button */}
          <div style={{ marginTop: 20 }}>
            <button
              style={{
                background: "#378ADD",
                color: "white",
                border: "none",
                padding: "10px",
                width: "100%",
                borderRadius: 10,
                fontWeight: 500,
                cursor: "pointer"
              }}
            >
              Register Patient
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

// 🔥 Shared input style
const inputStyle = {
  padding: "10px 12px",
  borderRadius: 10,
  border: "1.5px solid #E5E4DC",
  fontSize: 14,
  outline: "none",
  background: "white"
};