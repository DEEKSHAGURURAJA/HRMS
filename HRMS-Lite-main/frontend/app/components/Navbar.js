'use client'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('darkMode')
    if (saved === 'true') {
      setDark(true)
      document.body.style.backgroundColor = '#0f172a'
      document.body.style.color = '#e2e8f0'
    }
  }, [])

  const toggleDark = () => {
    const newVal = !dark
    setDark(newVal)
    localStorage.setItem('darkMode', newVal)
    if (newVal) {
      document.body.style.backgroundColor = '#0f172a'
      document.body.style.color = '#e2e8f0'
    } else {
      document.body.style.backgroundColor = '#f8fafc'
      document.body.style.color = '#1e293b'
    }
  }

  const nav = dark ? '#1e293b' : 'white'
  const border = dark ? '#334155' : '#e2e8f0'
  const logo = dark ? '#60a5fa' : '#2563eb'
  const link = dark ? '#94a3b8' : '#475569'

  return (
    <nav style={{backgroundColor: nav, borderBottom: `1px solid ${border}`, padding: '0 32px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 1px 3px rgba(0,0,0,0.05)'}}>
      <span style={{fontSize: '20px', fontWeight: '700', color: logo}}>🏢 HRMS Lite</span>
      <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
        <a href="/" style={{padding: '8px 16px', borderRadius: '8px', color: link, fontWeight: '500', fontSize: '14px', textDecoration: 'none'}}>Dashboard</a>
        <a href="/employees" style={{padding: '8px 16px', borderRadius: '8px', color: link, fontWeight: '500', fontSize: '14px', textDecoration: 'none'}}>Employees</a>
        <a href="/attendance" style={{padding: '8px 16px', borderRadius: '8px', color: link, fontWeight: '500', fontSize: '14px', textDecoration: 'none'}}>Attendance</a>
        <button onClick={toggleDark}
          style={{marginLeft: '16px', backgroundColor: dark ? '#334155' : '#f1f5f9', border: 'none', borderRadius: '20px', padding: '6px 14px', cursor: 'pointer', fontSize: '18px'}}>
          {dark ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  )
}