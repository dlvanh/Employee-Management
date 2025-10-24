import React from 'react'
import type { Employee } from '../types/employee'

type Props = {
  employees: Employee[]
  onEdit: (e: Employee) => void
  onDelete: (id: string) => void
}

export default function EmployeeList({ employees, onEdit, onDelete }: Props) {
  return (
    <div>
      <h2>Employees</h2>
      <table style={{width: '100%', borderCollapse: 'collapse'}}>
        <thead>
          <tr>
            <th style={{textAlign: 'left', borderBottom: '1px solid #ddd'}}>Name</th>
            <th style={{textAlign: 'left', borderBottom: '1px solid #ddd'}}>Email</th>
            <th style={{textAlign: 'left', borderBottom: '1px solid #ddd'}}>Role</th>
            <th style={{textAlign: 'left', borderBottom: '1px solid #ddd'}}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td style={{padding: '8px 0'}}>{emp.firstName} {emp.lastName}</td>
              <td style={{padding: '8px 0'}}>{emp.email}</td>
              <td style={{padding: '8px 0'}}>{emp.role}</td>
              <td style={{padding: '8px 0'}}>
                <button onClick={() => onEdit(emp)} style={{marginRight: 8}}>Edit</button>
                <button onClick={() => onDelete(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
