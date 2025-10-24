import React, { useMemo, useState } from 'react'
import type { Employee } from '../types/employee'
import { sampleEmployees } from '../data/sampleEmployees'
import EmployeeList from '../components/EmployeeList'
import EmployeeForm from '../components/EmployeeForm'

const genId = () => Math.random().toString(36).slice(2, 9)

export default function EmployeeScreen() {
  const [employees, setEmployees] = useState<Employee[]>(() => sampleEmployees)
  const [editing, setEditing] = useState<Employee | null>(null)
  const [showForm, setShowForm] = useState(false)

  const handleAdd = () => {
    setEditing(null)
    setShowForm(true)
  }

  const handleEdit = (e: Employee) => {
    setEditing(e)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    setEmployees(prev => prev.filter(p => p.id !== id))
  }

  const handleCancel = () => setShowForm(false)

  const handleSave = (emp: Omit<Employee, 'id'> & { id?: string }) => {
    if (emp.id) {
      setEmployees(prev => prev.map(p => p.id === emp.id ? {...p, ...emp as Employee} : p))
    } else {
      const newEmp: Employee = { ...(emp as Omit<Employee, 'id'>), id: genId() }
      setEmployees(prev => [newEmp, ...prev])
    }
    setShowForm(false)
  }

  const count = useMemo(() => employees.length, [employees])

  return (
    <div style={{padding: 20}}>
      <h1>Employee Management</h1>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div>{count} employees</div>
        <div>
          <button onClick={handleAdd}>Add Employee</button>
        </div>
      </div>

      {showForm && (
        <EmployeeForm initial={editing ?? undefined} onCancel={handleCancel} onSave={handleSave} />
      )}

      <EmployeeList employees={employees} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  )
}
