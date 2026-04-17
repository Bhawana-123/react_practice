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

  const totalReports = reports.length;
  const completed = reports.filter((r) => r.status === 'completed').length;
  const pending = reports.filter((r) => r.status === 'pending').length;

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">
          <span className="icon blue">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
          </span>
          Client Reports
        </h2>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <div className="stat-icon blue">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
          </div>
          <div className="stat-info">
            <h4>{totalReports}</h4>
            <p>Total Reports</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          </div>
          <div className="stat-info">
            <h4>{completed}</h4>
            <p>Completed</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
          </div>
          <div className="stat-info">
            <h4>{pending}</h4>
            <p>Pending</p>
          </div>
        </div>
      </div>

      <div className="filter-bar">
        <label>Status</label>
        <select className="styled-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <label>Date</label>
        <input className="styled-input" type="date" value={dateFilter} onChange={e => setDateFilter(e.target.value)} />
        <label>Assignment Date</label>
        <input className="styled-input" type="date" value={assignDateFilter} onChange={e => setAssignDateFilter(e.target.value)} />
      </div>
      <table className="styled-table">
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
              <td style={{ fontWeight: 600, color: '#1a2e2d' }}>{r.clientName}</td>
              <td><span className={`badge ${r.status}`}>{r.status}</span></td>
              <td>{r.date}</td>
              <td>{r.assignmentDate || '—'}</td>
              <td>{r.notes}</td>
              <td>
                {r.documents.length > 0
                  ? r.documents.map((doc) => (
                      <span key={doc.name} onClick={() => openFileInBrowser(doc.url, doc.name)} className="doc-link">{doc.name}</span>
                    ))
                  : <span style={{ color: '#aaa', fontSize: '0.85rem' }}>No files</span>}
              </td>
              <td>
                <button className="btn btn-view" onClick={() => setSelectedReport(r)}>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
                  View
                </button>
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
