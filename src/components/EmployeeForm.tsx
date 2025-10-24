import React, { useEffect, useState } from 'react'
import type { Employee } from '../types/employee'

type Props = {
  initial?: Partial<Employee>
  onCancel: () => void
  onSave: (emp: Omit<Employee, 'id'> & { id?: string }) => void
}

export default function EmployeeForm({ initial = {}, onCancel, onSave }: Props) {
  const [firstName, setFirstName] = useState(initial.firstName ?? '')
  const [lastName, setLastName] = useState(initial.lastName ?? '')
  const [email, setEmail] = useState(initial.email ?? '')
  const [role, setRole] = useState(initial.role ?? '')

  useEffect(() => {
    setFirstName(initial.firstName ?? '')
    setLastName(initial.lastName ?? '')
    setEmail(initial.email ?? '')
    setRole(initial.role ?? '')
  }, [initial])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ id: initial.id, firstName, lastName, email, role })
  }

  return (
    <form onSubmit={handleSubmit} style={{marginTop: 12}}>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8}}>
        <input placeholder="First name" value={firstName} onChange={e => setFirstName(e.target.value)} />
        <input placeholder="Last name" value={lastName} onChange={e => setLastName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Role" value={role} onChange={e => setRole(e.target.value)} />
      </div>
      <div style={{marginTop: 8}}>
        <button type="submit" style={{marginRight: 8}}>Save</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
