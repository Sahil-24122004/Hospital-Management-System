import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import axios from 'axios'

const navLinks = [
  { to: "/Addpatient", label: "Add Patient", icon: "➕", color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" },
  { to: "/PatientRegistration", label: "View Patients", icon: "👥", color: "text-violet-600", bg: "bg-violet-50", border: "border-violet-100" },
  { to: "/Dnavviewapointment", label: "Appointments", icon: "📅", color: "text-cyan-600", bg: "bg-cyan-50", border: "border-cyan-100" },
  { to: "/Addmedicine", label: "Add Medicine", icon: "💊", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
  { to: "/viewmedicine", label: "View Medicine", icon: "🧪", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100" },
]

const BASE = "http://localhost:8085"
const BAR_COLORS = ['#6366f1', '#06b6d4', '#10b981']

// ── Pie Chart ─────────────────────────────────────────────────────────────────
function PieChart({ slices }) {
  const [hovered, setHovered] = useState(null)
  const cx = 100, cy = 100, r = 80
  const total = slices.reduce((a, b) => a + b.value, 0)
  let cum = -Math.PI / 2

  const paths = slices.map((s, i) => {
    const pct = total > 0 ? s.value / total : 1 / slices.length
    const angle = pct * 2 * Math.PI - 0.018
    const x1 = cx + r * Math.cos(cum)
    const y1 = cy + r * Math.sin(cum)
    const end = cum + angle
    const x2 = cx + r * Math.cos(end)
    const y2 = cy + r * Math.sin(end)
    const mid = cum + angle / 2
    const lx = cx + r * 0.62 * Math.cos(mid)
    const ly = cy + r * 0.62 * Math.sin(mid)
    const d = `M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 ${angle > Math.PI ? 1 : 0} 1 ${x2} ${y2}Z`
    cum = end + 0.018
    return { ...s, d, lx, ly, pct: Math.round(pct * 100), i }
  })

  return (
    <svg viewBox="0 0 200 200" width="155" height="155" style={{ flexShrink: 0 }}>
      {paths.map(p => (
        <g key={p.i}
          onMouseEnter={() => setHovered(p.i)}
          onMouseLeave={() => setHovered(null)}
          style={{ cursor: 'pointer' }}
        >
          <path
            d={p.d}
            fill={p.color}
            stroke="white"
            strokeWidth="2.5"
            style={{
              opacity: hovered !== null && hovered !== p.i ? 0.4 : 1,
              transition: 'opacity 0.18s',
            }}
          />
          {p.pct >= 8 && (
            <text
              x={p.lx} y={p.ly}
              textAnchor="middle" dominantBaseline="middle"
              fontSize="11" fontWeight="700" fill="white"
              style={{ pointerEvents: 'none' }}
            >
              {p.pct}%
            </text>
          )}
        </g>
      ))}
    </svg>
  )
}

// ── Bar Chart ─────────────────────────────────────────────────────────────────
function BarChart({ statCards, loading }) {
  const [animated, setAnimated] = useState(false)
  const [hovered, setHovered] = useState(null)

  const maxVal = Math.max(...statCards.map(s => s.value), 1)
  const niceMax = Math.ceil(maxVal / 5) * 5 || 10
  const tickStep = Math.ceil(niceMax / 4)
  const ticks = Array.from({ length: Math.floor(niceMax / tickStep) + 1 }, (_, i) => i * tickStep)

  // Fixed SVG canvas — viewBox handles scaling
  const W = 380, H = 240
  const pL = 34, pR = 12, pT = 14, pB = 44
  const chartW = W - pL - pR
  const chartH = H - pT - pB
  const barW = Math.min((chartW / statCards.length) * 0.42, 56)

  useEffect(() => {
    if (!loading) {
      const t = setTimeout(() => setAnimated(true), 100)
      return () => clearTimeout(t)
    }
  }, [loading])

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      {/* Gridlines */}
      {ticks.map((tick, ti) => {
        const y = pT + chartH - (tick / niceMax) * chartH
        return (
          <g key={ti}>
            <line x1={pL} x2={W - pR} y1={y} y2={y} stroke="#e2e8f0" strokeWidth="1" />
            <text x={pL - 4} y={y} textAnchor="end" dominantBaseline="middle" fontSize="9.5" fill="#94a3b8">
              {tick}
            </text>
          </g>
        )
      })}

      {/* X axis */}
      <line x1={pL} x2={W - pR} y1={pT + chartH} y2={pT + chartH} stroke="#e2e8f0" strokeWidth="1" />

      {/* Bars */}
      {statCards.map((s, i) => {
        const slot = chartW / statCards.length
        const cx2 = pL + i * slot + slot / 2
        const bh = animated ? Math.max((s.value / niceMax) * chartH, s.value > 0 ? 5 : 0) : 0
        const bx = cx2 - barW / 2
        const by = pT + chartH - bh

        return (
          <g key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{ cursor: 'pointer' }}
          >
            {/* Hover bg */}
            <rect
              x={bx - 8} y={pT} width={barW + 16} height={chartH}
              rx="8" fill={hovered === i ? '#f8fafc' : 'transparent'}
              style={{ transition: 'fill 0.15s' }}
            />

            {/* Bar */}
            <rect
              x={bx} y={by} width={barW} height={bh} rx="7"
              fill={BAR_COLORS[i]}
              style={{
                transition: 'height 0.8s cubic-bezier(0.34,1.3,0.64,1), y 0.8s cubic-bezier(0.34,1.3,0.64,1)',
                filter: hovered === i ? 'brightness(1.1)' : 'none',
              }}
            />

            {/* Tooltip bubble */}
            {hovered === i && bh > 0 && (
              <g>
                <rect x={cx2 - 20} y={by - 26} width={40} height={20} rx="5" fill={BAR_COLORS[i]} />
                <text x={cx2} y={by - 15} textAnchor="middle" dominantBaseline="middle"
                  fontSize="10" fontWeight="700" fill="white" style={{ pointerEvents: 'none' }}>
                  {s.value.toLocaleString()}
                </text>
              </g>
            )}

            {/* X label */}
            <text x={cx2} y={pT + chartH + 16} textAnchor="middle" fontSize="10.5" fill="#64748b" fontWeight="500">
              {s.label.replace('Total ', '')}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function DNav() {
  const location = useLocation()
  const [stats, setStats] = useState({ totalPatients: 0, totalAppointments: 0, totalDoctors: 0 })
  const [loading, setLoading] = useState(true)

  const handleLogout = () => {
    localStorage.clear()
    window.location.href = "/"
  }

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const pRes = await axios.get(`${BASE}/findallpationt`)
        const totalPatients = Array.isArray(pRes.data) ? pRes.data.length : 0

        let totalAppointments = 0
        try {
          const aRes = await axios.get(`${BASE}/findallappoiement`)
          totalAppointments = Array.isArray(aRes.data) ? aRes.data.length : 0
        } catch { totalAppointments = 0 }

        let totalDoctors = 0
        try {
          const dRes = await axios.get(`${BASE}/findalldoctor`)
          totalDoctors = Array.isArray(dRes.data) ? dRes.data.length : 0
        } catch { totalDoctors = 4 }

        setStats({ totalPatients, totalAppointments, totalDoctors })
      } catch (err) {
        console.log("Stats fetch error:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
    const interval = setInterval(fetchStats, 30000)
    return () => clearInterval(interval)
  }, [])

  const statCards = [
    { label: "Total Patients",     value: stats.totalPatients,     icon: "👥",   color: "text-indigo-600",  bg: "bg-indigo-50",  border: "border-indigo-100"  },
    { label: "Total Appointments", value: stats.totalAppointments, icon: "📅",   color: "text-cyan-600",    bg: "bg-cyan-50",    border: "border-cyan-100"    },
    { label: "Total Doctors",      value: stats.totalDoctors,      icon: "👨‍⚕️", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
  ]

  const pieSlices = [
    { label: "Patients",     value: stats.totalPatients,     color: BAR_COLORS[0] },
    { label: "Appointments", value: stats.totalAppointments, color: BAR_COLORS[1] },
    { label: "Doctors",      value: stats.totalDoctors,      color: BAR_COLORS[2] },
  ]
  const totalRecords = pieSlices.reduce((a, b) => a + b.value, 0)

  return (
    <>
      {/* ── Navbar ── */}
      <nav className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <img src="src/assets/logo.png" alt="logo" className="w-9 h-9 rounded-xl object-cover shadow-sm" />
            <div className="leading-tight">
              <p className="text-blue-600 font-bold text-sm tracking-wide">SIDDHIVINAYAK</p>
              <p className="text-slate-400 text-[10px] tracking-widest uppercase">Doctor Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/doctor">
              <div className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
                <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center text-sm">👨‍⚕️</div>
                <div className="leading-tight">
                  <p className="text-slate-700 text-xs font-semibold">Doctor</p>
                  <p className="text-slate-400 text-[10px]">Dashboard</p>
                </div>
              </div>
            </Link>
            <button onClick={handleLogout}
              className="flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-600 text-sm font-semibold px-4 py-2 rounded-xl transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* ── Quick Access ── */}
      <div className="bg-slate-50 border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-medium mb-3">Quick Access</p>
          <div className="flex flex-wrap gap-3">
            {navLinks.map((link) => {
              const active = location.pathname === link.to
              return (
                <Link key={link.to} to={link.to} className="no-underline group">
                  <div className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border transition-all duration-150 ${
                    active ? `${link.bg} ${link.border} shadow-sm` : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm"
                  }`}>
                    <span className="text-lg">{link.icon}</span>
                    <span className={`text-sm font-semibold ${active ? link.color : "text-slate-600 group-hover:text-slate-800"}`}>
                      {link.label}
                    </span>
                    {active && <span className={`w-1.5 h-1.5 rounded-full ${link.color.replace("text-", "bg-")} ml-1`} />}
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      {/* ── Dashboard ── */}
      {location.pathname === "/doctor" && (
        <div className="max-w-7xl mx-auto px-6 py-8">

          <div className="flex items-center gap-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <p className="text-xs text-slate-400 font-medium">Live · refreshes every 30s</p>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {statCards.map((s, i) => (
              <div key={i} className={`${s.bg} ${s.border} border rounded-2xl p-6 flex flex-col gap-2`}>
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{s.icon}</span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.bg} ${s.color} border ${s.border}`}>Live</span>
                </div>
                <div className={`text-4xl font-bold ${s.color} mt-1`}>
                  {loading ? <span className="text-slate-300 text-2xl animate-pulse">—</span> : s.value.toLocaleString()}
                </div>
                <div className="text-slate-500 text-sm font-medium">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Chart Card */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-slate-800 font-bold text-base">Overview Chart</h2>
                <p className="text-slate-400 text-xs mt-0.5">Patients · Appointments · Doctors</p>
              </div>
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-emerald-500 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Real-time
              </span>
            </div>

            {loading ? (
              <div className="flex items-center justify-center h-48 text-slate-300 text-sm animate-pulse">Loading…</div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

                {/* Bar */}
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold mb-2">Count by category</p>
                  <BarChart statCards={statCards} loading={loading} />
                  <div className="flex gap-5 mt-2 justify-center">
                    {statCards.map((s, i) => (
                      <span key={i} className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: BAR_COLORS[i] }} />
                        {s.label.replace('Total ', '')}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Pie */}
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold mb-4">Distribution</p>
                  <div className="flex items-center gap-5">
                    <PieChart slices={pieSlices} />
                    <div className="flex flex-col gap-3 flex-1 min-w-0">
                      {pieSlices.map((s, i) => {
                        const pct = totalRecords > 0 ? Math.round((s.value / totalRecords) * 100) : 0
                        return (
                          <div key={i} className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
                            <span className="text-xs text-slate-600 w-24 truncate">{s.label}</span>
                            <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div className="h-full rounded-full" style={{ width: `${pct}%`, background: s.color, transition: 'width 0.8s ease' }} />
                            </div>
                            <span className="text-xs font-semibold text-slate-700 w-8 text-right flex-shrink-0">{pct}%</span>
                          </div>
                        )
                      })}
                      <div className="mt-2 pt-2 border-t border-slate-100">
                        <p className="text-[11px] text-slate-400">
                          Total records: <span className="font-semibold text-slate-700">{totalRecords.toLocaleString()}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}