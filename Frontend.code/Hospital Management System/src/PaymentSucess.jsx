import React from 'react';
import { useLocation } from 'react-router-dom';
import jsPDF from "jspdf";
import AdminNav from './AdminNav';

export default function PaymentSuccess() {
  const { state } = useLocation();

  const drawHospitalLogo = (doc, x, y, size = 18) => {
    // Outer circle
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(255, 255, 255);
    doc.circle(x, y, size, 'F');

    // Red cross background circle
    doc.setFillColor(220, 38, 38);
    doc.circle(x, y, size - 1, 'F');

    // White cross - vertical bar
    doc.setFillColor(255, 255, 255);
    doc.rect(x - 3, y - 10, 6, 20, 'F');
    // White cross - horizontal bar
    doc.rect(x - 10, y - 3, 20, 6, 'F');

    // Small heart shape at center (drawn as two circles + triangle)
    doc.setFillColor(220, 38, 38);
    doc.circle(x - 1.5, y - 0.5, 2.2, 'F');
    doc.circle(x + 1.5, y - 0.5, 2.2, 'F');
    // Triangle bottom of heart
    doc.setFillColor(220, 38, 38);
    doc.triangle(x - 3.5, y + 0.8, x + 3.5, y + 0.8, x, y + 5, 'F');
  };

  const drawWatermark = (doc) => {
    doc.saveGraphicsState();
    doc.setFontSize(52);
    doc.setTextColor(230, 230, 230);
    doc.setFont("helvetica", "bold");
    // Rotate 45 degrees, draw diagonally
    const gState = doc.GState({ opacity: 0.12 });
    doc.setGState(gState);
    doc.text("PAID", 45, 160, { angle: 45 });
    doc.restoreGraphicsState();
  };

  const downloadReceipt = () => {
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const W = 210;
    const teal = [13, 148, 136];
    const darkTeal = [15, 32, 39];
    const lightTeal = [204, 251, 241];
    const red = [220, 38, 38];
    const gray = [107, 114, 128];
    const lightGray = [248, 250, 252];
    const white = [255, 255, 255];
    const green = [22, 163, 74];
    const yellow = [202, 138, 4];

    // ── HEADER BAND ────────────────────────────────────────
    doc.setFillColor(...darkTeal);
    doc.rect(0, 0, W, 52, 'F');

    // Decorative teal circle accent (top-right)
    doc.setFillColor(...teal);
    doc.setDrawColor(...teal);
    doc.circle(185, 8, 22, 'F');
    doc.setFillColor(15, 100, 90);
    doc.circle(195, 28, 14, 'F');

    // Decorative bottom-left accent
    doc.setFillColor(20, 60, 70);
    doc.circle(12, 48, 16, 'F');

    // Hospital Logo circle
    drawHospitalLogo(doc, 25, 24, 14);

    // Hospital Name
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(...white);
    doc.text("SiddhiVinayak Hospital", 46, 22);

    // Subtitle
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(148, 231, 220);
    doc.text("Excellence in Healthcare | Est. 2010", 46, 29);

    // Address & Phone row
    doc.setFontSize(7.5);
    doc.setTextColor(180, 220, 215);
    doc.text("📍 Pune, Maharashtra  •  📞 +91 7498672283  •  🌐 siddhivinayak.hospital", 46, 37);

    // RECEIPT label badge (right side)
    doc.setFillColor(...teal);
    doc.roundedRect(148, 38, 50, 10, 3, 3, 'F');
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...white);
    doc.text("APPOINTMENT RECEIPT", 151, 44.5);

    // ── RECEIPT META ROW ───────────────────────────────────
    doc.setFillColor(...lightTeal);
    doc.rect(0, 52, W, 12, 'F');

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...darkTeal);
    const receiptNo = `REC-${Date.now().toString().slice(-8)}`;
    const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
    doc.text(`Receipt No: ${receiptNo}`, 14, 59.5);
    doc.text(`Issue Date: ${today}`, 80, 59.5);
    doc.text(`Type: OPD Appointment`, 148, 59.5);

    // ── SUCCESS BADGE ──────────────────────────────────────
    // Green banner
    doc.setFillColor(240, 253, 244);
    doc.setDrawColor(134, 239, 172);
    doc.setLineWidth(0.5);
    doc.roundedRect(14, 68, W - 28, 14, 3, 3, 'FD');

    // Green checkmark circle
    doc.setFillColor(...green);
    doc.circle(24, 75, 5, 'F');
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...white);
    doc.text("✓", 21.5, 77.5);

    doc.setFontSize(10);
    doc.setTextColor(21, 128, 61);
    doc.setFont("helvetica", "bold");
    doc.text("Payment Successful  •  Booking Confirmed!", 33, 76);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.text("Your appointment has been booked. Please arrive 15 minutes before your scheduled time.", 33, 80);

    // ── SECTION: PATIENT DETAILS ───────────────────────────
    // Section header
    doc.setFillColor(...teal);
    doc.rect(14, 87, 4, 14, 'F');
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...darkTeal);
    doc.text("PATIENT INFORMATION", 22, 96);

    // Table background
    doc.setFillColor(...lightGray);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.roundedRect(14, 101, W - 28, 60, 2, 2, 'FD');

    // Table rows
    const patientRows = [
      ["Patient Name", state?.name || "—"],
      ["Age", state?.age ? `${state.age} years` : "—"],
      ["Mobile Number", state?.number || "—"],
      ["Email Address", state?.email || "—"],
      ["Symptoms / Reason", state?.symptoms || "—"],
      ["Appointment Date", state?.date || "—"],
      ["Appointment Time", state?.time || "—"],
    ];

    patientRows.forEach((row, i) => {
      const rowY = 101 + i * (60 / patientRows.length);
      const rowH = 60 / patientRows.length;

      // Alternating row color
      if (i % 2 === 0) {
        doc.setFillColor(241, 245, 249);
        doc.rect(14, rowY, W - 28, rowH, 'F');
      }

      // Divider line (not first)
      if (i > 0) {
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.2);
        doc.line(14, rowY, W - 14, rowY);
      }

      // Label
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(...gray);
      doc.text(row[0].toUpperCase(), 20, rowY + rowH * 0.62);

      // Value
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(30, 41, 59);
      doc.text(String(row[1]), 90, rowY + rowH * 0.62);
    });

    // ── SECTION: PAYMENT DETAILS ───────────────────────────
    doc.setFillColor(...teal);
    doc.rect(14, 166, 4, 14, 'F');
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...darkTeal);
    doc.text("PAYMENT DETAILS", 22, 175);

    // Payment box
    doc.setFillColor(...lightGray);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.roundedRect(14, 181, W - 28, 28, 2, 2, 'FD');

    // Amount paid
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...gray);
    doc.text("AMOUNT PAID", 20, 191);
    doc.setFontSize(13);
    doc.setTextColor(...darkTeal);
    doc.text("Rs. 500", 20, 199);

    // Vertical divider
    doc.setDrawColor(200, 210, 220);
    doc.setLineWidth(0.4);
    doc.line(90, 183, 90, 207);

    // Payment status
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...gray);
    doc.text("PAYMENT STATUS", 96, 191);
    // Green pill
    doc.setFillColor(220, 252, 231);
    doc.setDrawColor(134, 239, 172);
    doc.setLineWidth(0.4);
    doc.roundedRect(96, 193, 28, 8, 3, 3, 'FD');
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...green);
    doc.text("● PAID", 99, 198.5);

    // Vertical divider
    doc.setDrawColor(200, 210, 220);
    doc.line(152, 183, 152, 207);

    // Appointment status
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...gray);
    doc.text("APPT. STATUS", 158, 191);
    // Yellow pill
    doc.setFillColor(254, 252, 232);
    doc.setDrawColor(253, 224, 71);
    doc.roundedRect(158, 193, 33, 8, 3, 3, 'FD');
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...yellow);
    doc.text("● PENDING", 161, 198.5);

    // ── INSTRUCTIONS BOX ───────────────────────────────────
    doc.setFillColor(255, 251, 235);
    doc.setDrawColor(253, 211, 77);
    doc.setLineWidth(0.4);
    doc.roundedRect(14, 213, W - 28, 24, 2, 2, 'FD');

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(146, 64, 14);
    doc.text("IMPORTANT INSTRUCTIONS", 20, 221);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(120, 80, 20);
    const instructions = [
      "• Please carry this receipt and a valid photo ID on your appointment day.",
      "• Arrive 15 minutes before your scheduled appointment time.",
      "• For cancellations or rescheduling, contact us at least 24 hours in advance.",
    ];
    instructions.forEach((line, i) => {
      doc.text(line, 20, 228 + i * 4);
    });

    // ── WATERMARK ──────────────────────────────────────────
    drawWatermark(doc);

    // ── SIGNATURE & FOOTER ─────────────────────────────────
    doc.setDrawColor(...teal);
    doc.setLineWidth(0.5);
    doc.line(14, 242, 80, 242);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.5);
    doc.setTextColor(...gray);
    doc.text("Dr. Sa. Chaudhari", 14, 248);
    doc.text("Authorized Signatory", 14, 253);

    // QR placeholder (decorative box)
    doc.setFillColor(245, 245, 245);
    doc.setDrawColor(200, 200, 200);
    doc.rect(168, 238, 22, 22, 'FD');
    doc.setFontSize(5.5);
    doc.setTextColor(150, 150, 150);
    doc.text("SCAN FOR", 170, 249);
    doc.text("DETAILS", 171.5, 253);
    // Small QR-like grid
    for (let qx = 0; qx < 3; qx++) {
      for (let qy = 0; qy < 3; qy++) {
        if ((qx + qy) % 2 === 0) {
          doc.setFillColor(80, 80, 80);
          doc.rect(169 + qx * 3, 240 + qy * 3, 2.5, 2.5, 'F');
        }
      }
    }

    // ── FOOTER BAND ────────────────────────────────────────
    doc.setFillColor(...darkTeal);
    doc.rect(0, 263, W, 34, 'F');

    // Decorative accents
    doc.setFillColor(...teal);
    doc.circle(0, 263, 12, 'F');
    doc.setFillColor(20, 60, 70);
    doc.circle(210, 295, 18, 'F');

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...white);
    doc.text("Thank you for choosing SiddhiVinayak Hospital", W / 2, 273, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(148, 231, 220);
    doc.text("Pune, Maharashtra  •  +91 7498672283  •  www.siddhivinayak.hospital", W / 2, 280, { align: "center" });

    doc.setFontSize(6.5);
    doc.setTextColor(100, 180, 170);
    doc.text("This is a computer-generated receipt and does not require a physical signature.", W / 2, 288, { align: "center" });

    doc.setTextColor(80, 140, 130);
    doc.text(`Generated on: ${today}  •  Receipt No: ${receiptNo}`, W / 2, 293, { align: "center" });

    doc.save("SiddhiVinayak_Hospital_Receipt.pdf");
  };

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
                <div className="w-9 h-9 rounded-xl bg-red-600 flex items-center justify-center text-white text-lg font-bold">+</div>
                <span className="text-teal-400 text-xs font-semibold uppercase tracking-widest">SiddhiVinayak Hospital</span>
              </div>
              <h1 className="text-white text-2xl font-bold mt-2">Payment Successful</h1>
              <p className="text-slate-400 text-sm mt-1">Your appointment has been booked successfully</p>
            </div>
          </div>

          {/* Success Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">

            {/* Success Icon */}
            <div className="flex flex-col items-center mb-8">
              <div className="w-20 h-20 rounded-full bg-green-50 border-4 border-green-100 flex items-center justify-center mb-4">
                <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-800">Booking Confirmed!</h2>
              <p className="text-sm text-gray-400 mt-1">Receipt is ready to download</p>
            </div>

            {/* Patient Details */}
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-teal-500 inline-block rounded" />
              Appointment Summary
            </p>

            <div className="bg-gray-50 rounded-xl border border-gray-100 divide-y divide-gray-100 mb-6">
              {[
                { label: "Patient Name", value: state?.name },
                { label: "Age", value: state?.age ? `${state.age} years` : "—" },
                { label: "Mobile", value: state?.number },
                { label: "Email", value: state?.email },
                { label: "Symptoms", value: state?.symptoms },
                { label: "Appointment Date", value: state?.date },
                { label: "Appointment Time", value: state?.time },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between px-4 py-3">
                  <span className="text-xs text-gray-400 font-semibold uppercase tracking-wide">{row.label}</span>
                  <span className="text-sm text-gray-700 font-medium">{row.value || "—"}</span>
                </div>
              ))}
            </div>

            {/* Payment Info */}
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-teal-500 inline-block rounded" />
              Payment Details
            </p>

            <div className="bg-gray-50 rounded-xl border border-gray-100 divide-y divide-gray-100 mb-6">
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Amount Paid</span>
                <span className="text-sm font-bold text-gray-800">₹ 500</span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Payment Status</span>
                <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block" />
                  PAID
                </span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Appointment Status</span>
                <span className="inline-flex items-center gap-1.5 bg-yellow-50 text-yellow-700 border border-yellow-200 text-xs font-semibold px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full inline-block" />
                  PENDING
                </span>
              </div>
            </div>

            {/* Download Button */}
            <button
              onClick={downloadReceipt}
              className="w-full py-3 rounded-xl bg-[#0f2027] text-white text-sm font-semibold tracking-wide hover:bg-teal-700 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
              </svg>
              Download Receipt (PDF)
            </button>

          </div>

          {/* Footer */}
          <p className="text-center text-xs text-gray-400 mt-4">
            Thank you for choosing SiddhiVinayak Hospital &nbsp;·&nbsp; Pune, Maharashtra
          </p>

        </div>
      </div>
    </div>
  );
}