import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import { assignClient } from '../features/staff/staffSlice';
import { updateReportStatus } from '../features/reports/reportsSlice';

const SectionStaff: React.FC = () => {
  const dispatch = useDispatch();
  const staff = useSelector((state: RootState) => state.staff.staff);
  const clients = useSelector((state: RootState) => state.clients.clients);

  const handleAssign = (staffId: number, clientId: number) => {
    const client = clients.find((c) => c.id === clientId);
    if (!client) return;
    const today = new Date().toISOString().split('T')[0];
    dispatch(assignClient({ staffId, clientId: client.id, clientName: client.name }));
    dispatch(updateReportStatus({ clientId: client.id, status: 'completed', date: today }));
  };

  return (
    <div>
      <h2>Staff List</h2>
      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Status</th>
            <th>Assignment Date</th>
            <th>Assign Client</th>
          </tr>
        </thead>
        <tbody>
          {staff.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.department}</td>
              <td>{s.status}</td>
              <td>{s.assignmentDate ?? '—'}</td>
              <td>
                <select
                  value={s.clientId ?? ''}
                  onChange={(e) => handleAssign(s.id, Number(e.target.value))}
                  disabled={s.status === 'completed'}
                >
                  <option value="">Select Client</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.company})
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SectionStaff;
