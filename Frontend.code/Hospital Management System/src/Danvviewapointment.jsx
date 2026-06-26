import React, { useEffect, useState } from "react";
import axios from "axios";
import DNav from "./DNav";

export default function Dnavviewapointment() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = () => {
    setLoading(true);
    axios
      .get("http://localhost:8085/findallappoiement")
      .then((res) => {
        setAppointments(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  const deleteapointment = (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    axios
      .delete(`http://localhost:8085/deleteappoiementrecord/${id}`)
      .then(() => fetchAppointments())
      .catch((err) => console.log(err));
  };

  const handleApprove = async (id) => {
    try {
      await axios.put(`http://localhost:8085/approve/${id}`);
      fetchAppointments();
    } catch (error) {
      console.log(error);
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.put(`http://localhost:8085/rejected/${id}`);
      fetchAppointments();
    } catch (error) {
      console.log(error);
    }
  };

  const pending = appointments.filter((a) => a.status === "PENDING").length;
  const approved = appointments.filter((a) => a.status === "Approved").length;
  const rejected = appointments.filter((a) => a.status === "Rejected").length;

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", background: "#f0f4f8" }}>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@500&display=swap"
        rel="stylesheet"
      />

      <DNav />

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "32px 24px" }}>

        {/* Page Header */}
        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: 700, color: "#0f172a", margin: 0, letterSpacing: "-0.5px" }}>
            Appointment Management
          </h1>
          <p style={{ color: "#64748b", marginTop: "4px", fontSize: "14px", margin: "4px 0 0" }}>
            Review, approve, or reject patient appointment requests
          </p>
        </div>

        {/* Stats Bar */}
        <div style={{ display: "flex", gap: "16px", marginBottom: "24px", flexWrap: "wrap" }}>
          {[
            { label: "Total", value: appointments.length, color: "#3b82f6", bg: "#eff6ff", border: "#bfdbfe" },
            { label: "Pending", value: pending, color: "#d97706", bg: "#fffbeb", border: "#fde68a" },
            { label: "Approved", value: approved, color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0" },
            { label: "Rejected", value: rejected, color: "#dc2626", bg: "#fef2f2", border: "#fecaca" },
          ].map((s) => (
            <div
              key={s.label}
              style={{
                background: s.bg,
                border: `1px solid ${s.border}`,
                borderRadius: "10px",
                padding: "14px 22px",
                minWidth: "110px",
              }}
            >
              <div style={{ fontSize: "22px", fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: "11px", fontWeight: 600, color: s.color, opacity: 0.8, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Table Card */}
        <div
          style={{
            background: "#ffffff",
            borderRadius: "14px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 4px 24px rgba(0,0,0,0.06)",
            overflow: "hidden",
            border: "1px solid #e2e8f0",
          }}
        >
          {/* Scrollable Table Wrapper — horizontal + vertical scroll */}
          <div
            style={{
              overflowX: "auto",
              overflowY: "auto",
              maxHeight: "520px",
              /* Custom scrollbar styling */
              scrollbarWidth: "thin",
              scrollbarColor: "#cbd5e1 #f8fafc",
            }}
          >
            <style>{`
              .appt-scroll::-webkit-scrollbar { width: 7px; height: 7px; }
              .appt-scroll::-webkit-scrollbar-track { background: #f8fafc; }
              .appt-scroll::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 99px; }
              .appt-scroll::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
            `}</style>

            <table
              className="appt-scroll"
              style={{ width: "100%", borderCollapse: "collapse", minWidth: "980px" }}
            >
              {/* Sticky Header */}
              <thead>
                <tr style={{ background: "#1e293b" }}>
                  {["ID", "Patient Name", "Age", "Symptoms", "Phone", "Email", "Date", "Time", "Status", "Actions"].map((h) => (
                    <th
                      key={h}
                      style={{
                        position: "sticky",
                        top: 0,
                        background: "#1e293b",
                        zIndex: 5,
                        padding: "13px 16px",
                        textAlign: "left",
                        fontSize: "11px",
                        fontWeight: 600,
                        color: "#94a3b8",
                        textTransform: "uppercase",
                        letterSpacing: "0.6px",
                        whiteSpace: "nowrap",
                        borderBottom: "2px solid #334155",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={10} style={{ textAlign: "center", padding: "60px", color: "#94a3b8", fontSize: "15px" }}>
                      Loading appointments…
                    </td>
                  </tr>
                ) : appointments.length === 0 ? (
                  <tr>
                    <td colSpan={10} style={{ textAlign: "center", padding: "60px", color: "#94a3b8", fontSize: "15px" }}>
                      No appointments found.
                    </td>
                  </tr>
                ) : (
                  appointments.map((a, idx) => (
                    <tr
                      key={a.id}
                      style={{
                        background: idx % 2 === 0 ? "#ffffff" : "#f8fafc",
                        borderBottom: "1px solid #f1f5f9",
                        transition: "background 0.15s",
                        cursor: "default",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f9ff")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = idx % 2 === 0 ? "#ffffff" : "#f8fafc")}
                    >
                      <td style={{ padding: "12px 16px", fontSize: "12px", color: "#94a3b8", fontFamily: "'DM Mono', monospace" }}>
                        {a.id}
                      </td>
                      <td style={{ padding: "12px 16px", fontSize: "14px", fontWeight: 600, color: "#0f172a", whiteSpace: "nowrap" }}>
                        {a.name}
                      </td>
                      <td style={{ padding: "12px 16px", fontSize: "14px", color: "#475569", textAlign: "center" }}>
                        {a.age}
                      </td>
                      <td style={{ padding: "12px 16px", fontSize: "13px", color: "#475569", maxWidth: "160px" }}>
                        <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={a.symptoms}>
                          {a.symptoms}
                        </div>
                      </td>
                      <td style={{ padding: "12px 16px", fontSize: "13px", color: "#475569", whiteSpace: "nowrap" }}>
                        {a.number}
                      </td>
                      <td style={{ padding: "12px 16px", fontSize: "13px", color: "#3b82f6", maxWidth: "180px" }}>
                        <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={a.email}>
                          {a.email}
                        </div>
                      </td>
                      <td style={{ padding: "12px 16px", fontSize: "13px", color: "#475569", whiteSpace: "nowrap" }}>
                        {a.date}
                      </td>
                      <td style={{ padding: "12px 16px", fontSize: "13px", color: "#475569", whiteSpace: "nowrap" }}>
                        {a.time}
                      </td>

                      {/* Status Badge */}
                      <td style={{ padding: "12px 16px" }}>
                        {a.status === "PENDING" && (
                          <span style={{
                            background: "#fef3c7", color: "#92400e", border: "1px solid #fde68a",
                            padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 700,
                            letterSpacing: "0.4px", textTransform: "uppercase", whiteSpace: "nowrap", display: "inline-block"
                          }}>⏳ Pending</span>
                        )}
                        {a.status === "Approved" && (
                          <span style={{
                            background: "#dcfce7", color: "#14532d", border: "1px solid #bbf7d0",
                            padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 700,
                            letterSpacing: "0.4px", textTransform: "uppercase", whiteSpace: "nowrap", display: "inline-block"
                          }}>✓ Approved</span>
                        )}
                        {a.status === "Rejected" && (
                          <span style={{
                            background: "#fee2e2", color: "#7f1d1d", border: "1px solid #fecaca",
                            padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 700,
                            letterSpacing: "0.4px", textTransform: "uppercase", whiteSpace: "nowrap", display: "inline-block"
                          }}>✕ Rejected</span>
                        )}
                      </td>

                      {/* Actions */}
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                          {a.status === "PENDING" && (
                            <>
                              <button
                                onClick={() => handleApprove(a.id)}
                                style={{
                                  background: "#16a34a", color: "#fff", border: "none",
                                  padding: "5px 12px", borderRadius: "6px", fontSize: "12px",
                                  fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.background = "#15803d")}
                                onMouseLeave={(e) => (e.currentTarget.style.background = "#16a34a")}
                              >
                                ✓ Approve
                              </button>
                              <button
                                onClick={() => handleReject(a.id)}
                                style={{
                                  background: "#ef4444", color: "#fff", border: "none",
                                  padding: "5px 12px", borderRadius: "6px", fontSize: "12px",
                                  fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.background = "#dc2626")}
                                onMouseLeave={(e) => (e.currentTarget.style.background = "#ef4444")}
                              >
                                ✕ Reject
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => deleteapointment(a.id)}
                            style={{
                              background: "transparent", color: "#94a3b8", border: "1px solid #e2e8f0",
                              padding: "5px 10px", borderRadius: "6px", fontSize: "12px",
                              fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
                              transition: "all 0.15s",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = "#fee2e2";
                              e.currentTarget.style.color = "#dc2626";
                              e.currentTarget.style.borderColor = "#fecaca";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "transparent";
                              e.currentTarget.style.color = "#94a3b8";
                              e.currentTarget.style.borderColor = "#e2e8f0";
                            }}
                          >
                            🗑 Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          {appointments.length > 0 && (
            <div style={{
              padding: "12px 20px", borderTop: "1px solid #f1f5f9",
              display: "flex", justifyContent: "space-between", alignItems: "center",
              background: "#f8fafc",
            }}>
              <span style={{ fontSize: "13px", color: "#64748b" }}>
                Showing <strong>{appointments.length}</strong> appointment{appointments.length !== 1 ? "s" : ""}
              </span>
              <button
                onClick={fetchAppointments}
                style={{
                  background: "transparent", border: "1px solid #cbd5e1", color: "#475569",
                  padding: "6px 14px", borderRadius: "7px", fontSize: "12px",
                  fontWeight: 600, cursor: "pointer",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#f1f5f9")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                ↻ Refresh
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}