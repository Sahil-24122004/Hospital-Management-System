import React, { useState } from 'react'
import axios from 'axios'
import DNav from './DNav'

export default function Addmedicine() {

  const [medicine, setmedicine] = useState({
    drugname: "",
    stock: ""
  })

  const handleChange = (e) => {
    setmedicine({
      ...medicine,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post("http://localhost:8085/insertmedicine", medicine)
      alert("Medicine Added Successfully ✅")
      setmedicine({ drugname: "", stock: "" })
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <DNav />

      <div className="flex justify-center items-center mt-12 px-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white rounded-2xl shadow-md border border-slate-100 p-8 space-y-5"
        >

          {/* Header */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-800">
              Add Medicine
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Enter medicine details below
            </p>
          </div>

          {/* Drug Name */}
          <div>
            <label className="text-sm font-medium text-slate-600">
              Drug Name
            </label>
            <input
              required
              name="drugname"
              placeholder="e.g. Paracetamol"
              value={medicine.drugname}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {/* Stock */}
          <div>
            <label className="text-sm font-medium text-slate-600">
              Stock Quantity
            </label>
            <input
              required
              type="number"
              name="stock"
              placeholder="Enter quantity"
              value={medicine.stock}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl transition duration-200 shadow-sm"
          >
            + Add Medicine
          </button>

        </form>
      </div>
    </div>
  )
}