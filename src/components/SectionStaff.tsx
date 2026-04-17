import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import { assignClient } from '../features/staff/staffSlice';
import { updateReportStatus } from '../features/reports/reportsSlice';

const SectionStaff: React.FC = () => {
  const dispatch = useDispatch();
  const staff = useSelector((state: RootState) => state.staff.staff);
  const clients = useSelector((state: RootState) => state.clients.clients);

  const totalStaff = staff.length;
  const assigned = staff.filter((s) => s.status === 'completed').length;
  const unassigned = totalStaff - assigned;

  const handleAssign = (staffId: number, clientId: number) => {
    const client = clients.find((c) => c.id === clientId);
    if (!client) return;
    const today = new Date().toISOString().split('T')[0];
    dispatch(assignClient({ staffId, clientId: client.id, clientName: client.name }));
    dispatch(updateReportStatus({ clientId: client.id, status: 'completed', date: today }));
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">
          <span className="icon teal">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
          </span>
          Staff List
        </h2>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <div className="stat-icon teal">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
          </div>
          <div className="stat-info">
            <h4>{totalStaff}</h4>
            <p>Total Staff</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          </div>
          <div className="stat-info">
            <h4>{assigned}</h4>
            <p>Assigned</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
          </div>
          <div className="stat-info">
            <h4>{unassigned}</h4>
            <p>Unassigned</p>
          </div>
        </div>
      </div>

      <table className="styled-table">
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
              <td style={{ fontWeight: 600, color: '#1a2e2d' }}>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.department}</td>
              <td><span className={`badge ${s.status === 'completed' ? 'completed' : 'pending'}`}>{s.status}</span></td>
              <td>{s.assignmentDate ?? '—'}</td>
              <td>
                <select
                  className="styled-select"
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
