'use client'
import { useEffect, useState } from 'react'
import axios from 'axios'

const API = process.env.NEXT_PUBLIC_API_URL

export default function Employees() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ employeeId: '', fullName: '', email: '', department: '' })
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const fetchEmployees = () => {
    setLoading(true)
    axios.get(`${API}/api/employees`)
      .then(res => setEmployees(res.data))
      .catch(() => setError('Failed to load employees'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchEmployees() }, [])

  const handleSubmit = async () => {
    setFormError('')
    if (!form.employeeId || !form.fullName || !form.email || !form.department) {
      return setFormError('All fields are required')
    }
    setSubmitting(true)
    try {
      await axios.post(`${API}/api/employees`, form)
      setForm({ employeeId: '', fullName: '', email: '', department: '' })
      setShowForm(false)
      fetchEmployees()
    } catch (err) {
      setFormError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this employee?')) return
    try {
      await axios.delete(`${API}/api/employees/${id}`)
      fetchEmployees()
    } catch {
      alert('Failed to delete employee')
    }
  }

  const fields = [
    { key: 'employeeId', label: 'Employee ID', placeholder: 'e.g. EMP001' },
    { key: 'fullName', label: 'Full Name', placeholder: 'e.g. John Doe' },
    { key: 'email', label: 'Email Address', placeholder: 'e.g. john@company.com' },
    { key: 'department', label: 'Department', placeholder: 'e.g. Engineering' },
  ]

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px'}}>
        <div>
          <h1 style={{fontSize: '28px', fontWeight: '700', color: '#0f172a', marginBottom: '4px'}}>Employees</h1>
          <p style={{color: '#64748b', fontSize: '15px'}}>Manage your employee records</p>
        </div>
        <button onClick={() => { setShowForm(!showForm); setFormError('') }}
          style={{backgroundColor: '#2563eb', color: 'white', padding: '10px 20px', borderRadius: '10px', border: 'none', fontWeight: '600', fontSize: '14px', cursor: 'pointer'}}>
          + Add Employee
        </button>
      </div>

      {showForm && (
        <div style={{backgroundColor: 'white', borderRadius: '16px', padding: '28px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', marginBottom: '24px'}}>
          <h2 style={{fontSize: '18px', fontWeight: '600', color: '#0f172a', marginBottom: '20px'}}>New Employee</h2>
          {formError && (
            <div style={{backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '12px 16px', marginBottom: '16px', color: '#dc2626', fontSize: '14px'}}>
              {formError}
            </div>
          )}
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px'}}>
            {fields.map(field => (
              <div key={field.key}>
                <label style={{display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px'}}>{field.label}</label>
                <input
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                  style={{width: '100%', border: '1px solid #d1d5db', borderRadius: '8px', padding: '10px 14px', fontSize: '14px', outline: 'none', color: '#0f172a', backgroundColor: '#f8fafc'}}
                />
              </div>
            ))}
          </div>
          <div style={{display: 'flex', gap: '12px'}}>
            <button onClick={handleSubmit} disabled={submitting}
              style={{backgroundColor: '#2563eb', color: 'white', padding: '10px 24px', borderRadius: '8px', border: 'none', fontWeight: '600', fontSize: '14px', cursor: 'pointer', opacity: submitting ? 0.6 : 1}}>
              {submitting ? 'Saving...' : 'Save Employee'}
            </button>
            <button onClick={() => setShowForm(false)}
              style={{backgroundColor: 'white', color: '#475569', padding: '10px 24px', borderRadius: '8px', border: '1px solid #d1d5db', fontWeight: '600', fontSize: '14px', cursor: 'pointer'}}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <p style={{color: '#94a3b8'}}>Loading...</p>
      ) : error ? (
        <p style={{color: '#dc2626'}}>{error}</p>
      ) : employees.length === 0 ? (
        <div style={{backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '64px', textAlign: 'center'}}>
          <p style={{fontSize: '40px', marginBottom: '12px'}}>👥</p>
          <p style={{color: '#64748b', fontSize: '16px', fontWeight: '500'}}>No employees found</p>
          <p style={{color: '#94a3b8', fontSize: '14px', marginTop: '4px'}}>Click "+ Add Employee" to get started</p>
        </div>
      ) : (
        <div style={{backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', overflow: 'hidden'}}>
          <table style={{width: '100%', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0'}}>
                {['Employee ID', 'Full Name', 'Email', 'Department', 'Actions'].map(h => (
                  <th key={h} style={{textAlign: 'left', padding: '14px 20px', color: '#64748b', fontSize: '13px', fontWeight: '600'}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, i) => (
                <tr key={emp._id} style={{borderBottom: i < employees.length - 1 ? '1px solid #f1f5f9' : 'none'}}>
                  <td style={{padding: '16px 20px', fontSize: '14px', fontWeight: '600', color: '#2563eb'}}>{emp.employeeId}</td>
                  <td style={{padding: '16px 20px', fontSize: '14px', color: '#0f172a', fontWeight: '500'}}>{emp.fullName}</td>
                  <td style={{padding: '16px 20px', fontSize: '14px', color: '#475569'}}>{emp.email}</td>
                  <td style={{padding: '16px 20px'}}>
                    <span style={{backgroundColor: '#eff6ff', color: '#2563eb', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600'}}>{emp.department}</span>
                  </td>
                  <td style={{padding: '16px 20px'}}>
                    <button onClick={() => handleDelete(emp._id)}
                      style={{backgroundColor: '#fef2f2', color: '#dc2626', padding: '6px 14px', borderRadius: '8px', border: '1px solid #fecaca', fontWeight: '600', fontSize: '13px', cursor: 'pointer'}}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}