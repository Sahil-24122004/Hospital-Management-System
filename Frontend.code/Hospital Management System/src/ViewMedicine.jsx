import React, { useEffect, useState } from 'react'
import axios from 'axios'
import DNav from './DNav'

export default function ViewMedicine() {

  const [medicine, setmedicine] = useState([])
  const [Medicine, seteditmedicine] = useState(null)

  useEffect(() => { 
    fetchmedicine()
  }, [])  

  const fetchmedicine = () => {
    axios.get("http://localhost:8085/findallmedicine")
      .then(res => 
      setmedicine(res.data))
      .catch(err => 
        console.log(err))
  }

  const handleEdit = (p) => {
    seteditmedicine({ ...p })
  }

  const handleChange = (e) => {
    seteditmedicine({
      ...Medicine,
      [e.target.name]: e.target.value
    })
  }

  const updatemedicine = () => {
    axios.put("http://localhost:8085/updatemedicine", Medicine)
      .then(() => {
        alert("Medicine Updated Successfully ✅")
        seteditmedicine(null)
        fetchmedicine()
      })
      .catch(err => console.log(err))
  }

  const deletemedicine = (id) => {
    axios.delete(`http://localhost:8085/deletebymid/${id}`)
      .then(() => {
        alert("Medicine Deleted Successfully 🗑")
        fetchmedicine()
      })
      .catch(err => console.log(err))
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <DNav />

      <div className="max-w-5xl mx-auto p-6">

        {/* Header */}
        <h2 className="text-2xl font-bold mb-6 text-slate-800">
          Medicine List
        </h2>

        {/* Table */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">

              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="p-3 text-left">ID</th>
                  <th className="p-3 text-left">Drug Name</th>
                  <th className="p-3 text-left">Stock</th>
                  <th className="p-3 text-left">Actions</th>
                </tr>
              </thead>

              <tbody>
                {medicine.map((m) => (
                  <tr key={m.id} className="border-t hover:bg-slate-50 transition">
                    <td className="p-3">{m.id}</td>
                    <td className="p-3 font-medium text-slate-800">{m.drugname}</td>
                    <td className="p-3">{m.stock}</td>

                    <td className="p-3 flex gap-2">
                      <button
                        onClick={() => handleEdit(m)}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1 rounded-lg text-xs"
                      >
                        Update
                      </button>

                      <button
                        onClick={() => deletemedicine(m.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>

        {/* Update Form */}
        {Medicine && (
          <div className="mt-8 bg-white border border-slate-200 rounded-xl shadow p-6 max-w-md">

            <h2 className="text-lg font-semibold mb-4 text-slate-700">
              Update Medicine
            </h2>

            <input
              name="drugname"
              value={Medicine.drugname}
              onChange={handleChange}
              placeholder="Drug Name"
              className="w-full mb-3 px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              name="stock"
              value={Medicine.stock}
              onChange={handleChange}
              placeholder="Stock"
              type="number"
              className="w-full mb-4 px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <div className="flex gap-3">
              <button
                onClick={updatemedicine}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm"
              >
                Save
              </button>

              <button
                onClick={() => seteditmedicine(null)}
                className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm"
              >
                Cancel
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  )
}