'use client'
import { useEffect, useState } from 'react'
import axios from 'axios'

const API = process.env.NEXT_PUBLIC_API_URL

export default function Attendance() {
  const [employees, setEmployees] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [attendance, setAttendance] = useState([])
  const [date, setDate] = useState('')
  const [status, setStatus] = useState('Present')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    axios.get(`${API}/api/employees`)
      .then(res => setEmployees(res.data))
      .catch(() => setError('Failed to load employees'))
  }, [])

  const fetchAttendance = (id) => {
    setLoading(true)
    axios.get(`${API}/api/attendance/${id}`)
      .then(res => setAttendance(res.data))
      .catch(() => setError('Failed to load attendance'))
      .finally(() => setLoading(false))
  }

  const handleEmployeeChange = (e) => {
    setSelectedEmployee(e.target.value)
    setError('')
    setSuccess('')
    if (e.target.value) fetchAttendance(e.target.value)
    else setAttendance([])
  }

  const handleMark = async () => {
    setError('')
    setSuccess('')
    if (!selectedEmployee || !date || !status) {
      return setError('Please select employee, date and status')
    }
    try {
      await axios.post(`${API}/api/attendance`, { employeeId: selectedEmployee, date, status })
      setSuccess('Attendance marked successfully!')
      fetchAttendance(selectedEmployee)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    }
  }

  const presentDays = attendance.filter(a => a.status === 'Present').length
  const absentDays = attendance.filter(a => a.status === 'Absent').length

  const inputStyle = {
    width: '100%', border: '1px solid #d1d5db', borderRadius: '8px',
    padding: '10px 14px', fontSize: '14px', outline: 'none',
    color: '#0f172a', backgroundColor: '#f8fafc'
  }

  return (
    <div>
      <div style={{marginBottom: '28px'}}>
        <h1 style={{fontSize: '28px', fontWeight: '700', color: '#0f172a', marginBottom: '4px'}}>Attendance</h1>
        <p style={{color: '#64748b', fontSize: '15px'}}>Track daily employee attendance</p>
      </div>

      <div style={{backgroundColor: 'white', borderRadius: '16px', padding: '28px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', marginBottom: '24px'}}>
        <h2 style={{fontSize: '18px', fontWeight: '600', color: '#0f172a', marginBottom: '20px'}}>Mark Attendance</h2>

        {error && (
          <div style={{backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '12px 16px', marginBottom: '16px', color: '#dc2626', fontSize: '14px'}}>
            {error}
          </div>
        )}
        {success && (
          <div style={{backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '12px 16px', marginBottom: '16px', color: '#16a34a', fontSize: '14px'}}>
            {success}
          </div>
        )}

        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '20px'}}>
          <div>
            <label style={{display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px'}}>Employee</label>
            <select value={selectedEmployee} onChange={handleEmployeeChange} style={inputStyle}>
              <option value="">Select Employee</option>
              {employees.map(emp => (
                <option key={emp._id} value={emp._id}>{emp.fullName} ({emp.employeeId})</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px'}}>Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={{display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px'}}>Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)} style={inputStyle}>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
            </select>
          </div>
        </div>

        <button onClick={handleMark}
          style={{backgroundColor: '#2563eb', color: 'white', padding: '10px 24px', borderRadius: '8px', border: 'none', fontWeight: '600', fontSize: '14px', cursor: 'pointer'}}>
          Mark Attendance
        </button>
      </div>

      {selectedEmployee && (
        <div style={{backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', overflow: 'hidden'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid #e2e8f0'}}>
            <h2 style={{fontSize: '18px', fontWeight: '600', color: '#0f172a'}}>Attendance Records</h2>
            <div style={{display: 'flex', gap: '12px'}}>
              <span style={{backgroundColor: '#f0fdf4', color: '#16a34a', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600'}}>
                ✅ {presentDays} Present
              </span>
              <span style={{backgroundColor: '#fef2f2', color: '#dc2626', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600'}}>
                ❌ {absentDays} Absent
              </span>
            </div>
          </div>

          {loading ? (
            <p style={{color: '#94a3b8', padding: '24px'}}>Loading...</p>
          ) : attendance.length === 0 ? (
            <div style={{padding: '64px', textAlign: 'center'}}>
              <p style={{fontSize: '40px', marginBottom: '12px'}}>📋</p>
              <p style={{color: '#64748b', fontSize: '16px', fontWeight: '500'}}>No attendance records found</p>
              <p style={{color: '#94a3b8', fontSize: '14px', marginTop: '4px'}}>Mark attendance for this employee to see records</p>
            </div>
          ) : (
            <table style={{width: '100%', borderCollapse: 'collapse'}}>
              <thead>
                <tr style={{backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0'}}>
                  {['Date', 'Status'].map(h => (
                    <th key={h} style={{textAlign: 'left', padding: '14px 24px', color: '#64748b', fontSize: '13px', fontWeight: '600'}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {attendance.map((record, i) => (
                  <tr key={record._id} style={{borderBottom: i < attendance.length - 1 ? '1px solid #f1f5f9' : 'none'}}>
                    <td style={{padding: '16px 24px', fontSize: '14px', color: '#475569'}}>{record.date}</td>
                    <td style={{padding: '16px 24px'}}>
                      <span style={{
                        backgroundColor: record.status === 'Present' ? '#f0fdf4' : '#fef2f2',
                        color: record.status === 'Present' ? '#16a34a' : '#dc2626',
                        padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '600'
                      }}>
                        {record.status === 'Present' ? '✅' : '❌'} {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  )
}