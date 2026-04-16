'use client'
import { useEffect, useState } from 'react'
import axios from 'axios'

const API = process.env.NEXT_PUBLIC_API_URL

export default function Dashboard() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get(`${API}/api/employees`)
      .then(res => setEmployees(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  const cards = [
    { label: 'Total Employees', value: employees.length, color: '#2563eb', bg: '#eff6ff', icon: '👥' },
    { label: 'Departments', value: new Set(employees.map(e => e.department)).size, color: '#16a34a', bg: '#f0fdf4', icon: '🏬' },
    { label: 'System Status', value: 'Online', color: '#0891b2', bg: '#ecfeff', icon: '✅' },
  ]

  return (
    <div>
      <div style={{marginBottom: '32px'}}>
        <h1 style={{fontSize: '28px', fontWeight: '700', color: '#0f172a', marginBottom: '4px'}}>Dashboard</h1>
        <p style={{color: '#64748b', fontSize: '15px'}}>Welcome to HRMS Lite — your HR management system</p>
      </div>

      {loading ? (
        <p style={{color: '#94a3b8'}}>Loading...</p>
      ) : (
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px'}}>
          {cards.map(card => (
            <div key={card.label} style={{backgroundColor: 'white', borderRadius: '16px', padding: '28px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px'}}>
                <div style={{width: '44px', height: '44px', borderRadius: '12px', backgroundColor: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px'}}>
                  {card.icon}
                </div>
                <p style={{color: '#64748b', fontSize: '14px', fontWeight: '500'}}>{card.label}</p>
              </div>
              <p style={{fontSize: '36px', fontWeight: '700', color: card.color}}>{card.value}</p>
            </div>
          ))}
        </div>
      )}

      <div style={{marginTop: '32px', backgroundColor: 'white', borderRadius: '16px', padding: '28px', border: '1px solid #e2e8f0'}}>
        <h2 style={{fontSize: '18px', fontWeight: '600', color: '#0f172a', marginBottom: '16px'}}>Recent Employees</h2>
        {employees.length === 0 ? (
          <p style={{color: '#94a3b8', textAlign: 'center', padding: '32px'}}>No employees yet. Add your first employee!</p>
        ) : (
          <table style={{width: '100%', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{borderBottom: '1px solid #f1f5f9'}}>
                {['Employee ID', 'Name', 'Department'].map(h => (
                  <th key={h} style={{textAlign: 'left', padding: '10px 12px', color: '#94a3b8', fontSize: '13px', fontWeight: '600'}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employees.slice(0, 5).map(emp => (
                <tr key={emp._id} style={{borderBottom: '1px solid #f8fafc'}}>
                  <td style={{padding: '12px', fontSize: '14px', color: '#475569', fontWeight: '500'}}>{emp.employeeId}</td>
                  <td style={{padding: '12px', fontSize: '14px', color: '#0f172a'}}>{emp.fullName}</td>
                  <td style={{padding: '12px'}}>
                    <span style={{backgroundColor: '#eff6ff', color: '#2563eb', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '500'}}>{emp.department}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}