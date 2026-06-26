import React from 'react'
import { Navigate } from 'react-router-dom'

export default function Roleprotectedroute({children,role}) {

     const token = localStorage.getItem("token");
     const userRole= localStorage.getItem("role");

       if (!token) {
       return <Navigate to="/auth" replace />;
  }

       if (userRole !== role) {
       return <Navigate to="/auth" replace />;
  }
    

  return children;
   
  
}

