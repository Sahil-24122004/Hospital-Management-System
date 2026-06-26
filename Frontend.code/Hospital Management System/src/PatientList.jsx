// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import jsPDF from "jspdf";

// export default function PatientList() {

//   const [patients, setPatients] = useState([]);

//   // 🔹 Fetch patients from backend
//   const fetchPatients = async () => {
//     try {
//       const res = await axios.get("http://localhost:8085/insertpationt");

//       // agar backend me paymentStatus nahi hai to default set karo
//       const data = res.data.map(p => ({
//         ...p,
//         paymentStatus: p.paymentStatus || "PENDING"
//       }));

//       setPatients(data);

//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     fetchPatients();
//   }, []);

//   // 🧾 Receipt Function (same reuse)
//   const generateReceipt = (patient) => {
//     const doc = new jsPDF();

//     const receiptId = "REC" + Date.now();

//     doc.setFontSize(18);
//     doc.text("ABC Hospital", 70, 15);

//     doc.setFontSize(14);
//     doc.text("Patient Receipt", 65, 25);

//     doc.line(20, 30, 190, 30);

//     doc.setFontSize(12);
//     doc.text(`Receipt ID: ${receiptId}`, 20, 45);
//     doc.text(`Name: ${patient.name}`, 20, 55);
//     doc.text(`Fees: ₹${patient.fees}`, 20, 65);
//     doc.text(`Status: ${patient.paymentStatus}`, 20, 75);
//     doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 85);

//     doc.save(`${patient.name}_receipt.pdf`);
//   };

//   // 💳 Fake Payment Function
//   const handlePayment = (index) => {
//     const updatedPatients = [...patients];

//     updatedPatients[index].paymentStatus = "PAID";

//     setPatients(updatedPatients);

//     // 🔥 New receipt after payment
//     generateReceipt(updatedPatients[index]);

//     alert("Payment Successful & Receipt Downloaded ✅");
//   };

//   return (
//     <div className="p-6">

//       <h2 className="text-2xl font-bold mb-4 text-center">
//         Patient List
//       </h2>

//       <table className="w-full border border-gray-300 text-center">

//         <thead className="bg-gray-200">
//           <tr>
//             <th className="border p-2">Name</th>
//             <th className="border p-2">Age</th>
//             <th className="border p-2">Fees</th>
//             <th className="border p-2">Status</th>
//             <th className="border p-2">Action</th>
//           </tr>
//         </thead>

//         <tbody>
//           {patients.map((p, index) => (
//             <tr key={index}>

//               <td className="border p-2">{p.name}</td>
//               <td className="border p-2">{p.age}</td>
//               <td className="border p-2">₹{p.fees}</td>

//               <td className="border p-2">
//                 {p.paymentStatus === "PAID" ? (
//                   <span className="text-green-600 font-bold">Paid</span>
//                 ) : (
//                   <span className="text-red-600 font-bold">Pending</span>
//                 )}
//               </td>

//               <td className="border p-2">
//                 {p.paymentStatus === "PENDING" && (
//                   <button
//                     className="bg-green-600 text-white px-3 py-1 rounded"
//                     onClick={() => handlePayment(index)}
//                   >
//                     Pay
//                   </button>
//                 )}

//                 <button
//                   className="bg-blue-600 text-white px-3 py-1 rounded ml-2"
//                   onClick={() => generateReceipt(p)}
//                 >
//                   Receipt
//                 </button>
//               </td>

//             </tr>
//           ))}
//         </tbody>

//       </table>

//     </div>
//   );
// }