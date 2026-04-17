import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import type { Report } from '../features/reports/reportsSlice';
import { openFileInBrowser } from '../utils/openFile';
import './SectionReports.css';

const SectionReports: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [assignDateFilter, setAssignDateFilter] = useState('');
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const reports = useSelector((state: RootState) => state.reports.reports);

  const filtered = reports.filter((r) =>
    (!statusFilter || r.status === statusFilter) &&
    (!dateFilter || r.date === dateFilter) &&
    (!assignDateFilter || r.assignmentDate === assignDateFilter)
  );

  return (
    <div>
      <h2>Client Reports</h2>
      <div>
        <label>Status: </label>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <label style={{ marginLeft: 8 }}>Date: </label>
        <input type="date" value={dateFilter} onChange={e => setDateFilter(e.target.value)} />
        <label style={{ marginLeft: 8 }}>Assignment Date: </label>
        <input type="date" value={assignDateFilter} onChange={e => setAssignDateFilter(e.target.value)} />
      </div>
      <table border={1} cellPadding={8} style={{ marginTop: 12 }}>
        <thead>
          <tr>
            <th>Client</th>
            <th>Status</th>
            <th>Date</th>
            <th>Assignment Date</th>
            <th>Notes</th>
            <th>Documents</th>
            <th>View</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((r) => (
            <tr key={r.id}>
              <td>{r.clientName}</td>
              <td>{r.status}</td>
              <td>{r.date}</td>
              <td>{r.assignmentDate || '—'}</td>
              <td>{r.notes}</td>
              <td>
                {r.documents.length > 0
                  ? r.documents.map((doc) => (
                      <span key={doc.name} onClick={() => openFileInBrowser(doc.url, doc.name)} style={{ display: 'block', color: '#009688', cursor: 'pointer', textDecoration: 'underline' }}>{doc.name}</span>
                    ))
                  : 'No files'}
              </td>
              <td>
                <button onClick={() => setSelectedReport(r)}>View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedReport && (
        <div className="modal-overlay" onClick={() => setSelectedReport(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedReport(null)}>&times;</button>
            <h3 className="modal-title">Report Details</h3>
            <div className="modal-body">
              <div className="modal-row">
                <span className="modal-label">Client</span>
                <span className="modal-value">{selectedReport.clientName}</span>
              </div>
              <div className="modal-row">
                <span className="modal-label">Status</span>
                <span className={`modal-badge ${selectedReport.status}`}>{selectedReport.status}</span>
              </div>
              <div className="modal-row">
                <span className="modal-label">Date</span>
                <span className="modal-value">{selectedReport.date}</span>
              </div>
              <div className="modal-row">
                <span className="modal-label">Assignment Date</span>
                <span className="modal-value">{selectedReport.assignmentDate || 'Not assigned'}</span>
              </div>
              <div className="modal-row">
                <span className="modal-label">Notes</span>
                <span className="modal-value">{selectedReport.notes || '—'}</span>
              </div>
              <div className="modal-row">
                <span className="modal-label">Documents</span>
                <span className="modal-value">
                  {selectedReport.documents.length > 0
                    ? selectedReport.documents.map((doc) => (
                        <span key={doc.name} onClick={() => openFileInBrowser(doc.url, doc.name)} className="modal-doc-link" style={{ cursor: 'pointer' }}>{doc.name}</span>
                      ))
                    : 'No files uploaded'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SectionReports;
