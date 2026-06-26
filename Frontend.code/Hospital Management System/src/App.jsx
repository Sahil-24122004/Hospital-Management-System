import React from "react";
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './Navbar'
import Dashboard from './Dashborad'
import { Routes, Route } from 'react-router-dom'
import PatientRegistration from './PatientRegistration'
import Appointment from './Appointment'
import AddApointment from './AddApointment'
import Addpatient from './Addpatient'
import DNav from './DNav'
import AdminNav from './AdminNav'
import ViewMedicine from './ViewMedicine'
import Addmedicine from './Addmedicine'
import Adminviewpatient from './Adminviewpatient'
import Auth from './Auth'
import Roleprotectedroute from './Roleprotectedroute'
import Dnavviewapointment from './Danvviewapointment'
import ReApointment from './ReApointment'
import PaymentSucess from './PaymentSucess'
import ChatBot from './ChatBot'




function App() {


  return (
    <div>

      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route path="/PatientRegistration" element={<Roleprotectedroute role="DOCTOR"><PatientRegistration /></Roleprotectedroute>} />

        <Route path="/Appointment" element={<Roleprotectedroute role="PATIENT"><Appointment /></Roleprotectedroute>} />
        <Route path="/AddApointment" element={<AddApointment />} />
        <Route path="/Addpatient" element={<Roleprotectedroute role="DOCTOR"><Addpatient /></Roleprotectedroute>} />
        <Route path="/viewMedicine" element={<Roleprotectedroute role="DOCTOR"><ViewMedicine /></Roleprotectedroute>} />
        <Route path="/addmedicine" element={<Roleprotectedroute role="DOCTOR"><Addmedicine /></Roleprotectedroute>} />
        <Route path="/doctor" element={<Roleprotectedroute role="DOCTOR"> <DNav /></Roleprotectedroute>} />
        <Route path="/admin" element={<Roleprotectedroute role="PATIENT"><AdminNav /> </Roleprotectedroute>} />
        <Route path="/Adminviewpatient" element={<Roleprotectedroute role="PATIENT"><Adminviewpatient /></Roleprotectedroute>} />
        <Route path="/Dnavviewapointment" element={<Roleprotectedroute role="DOCTOR"><Dnavviewapointment /></Roleprotectedroute>} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/ReApointment" element={<Roleprotectedroute role="PATIENT"><ReApointment /></Roleprotectedroute>} />
        <Route path="/paymentsuccess" element={<Roleprotectedroute role="PATIENT"><PaymentSucess /></Roleprotectedroute>} />
      </Routes>
      <ChatBot />
    </div>
  )
}

export default App
