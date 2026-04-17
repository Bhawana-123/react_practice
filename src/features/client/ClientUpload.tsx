import React, { useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store/store';
import { addDocumentToReport } from '../reports/reportsSlice';
import type { ReportDocument } from '../reports/reportsSlice';
import { openFileInBrowser } from '../../utils/openFile';

const ClientUpload: React.FC = () => {
  const [selectedClientId, setSelectedClientId] = useState<number | ''>('');
  const [files, setFiles] = useState<File[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<ReportDocument[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dispatch = useDispatch();
  const clients = useSelector((state: RootState) => state.clients.clients);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleUpload = () => {
    if (!selectedClientId || files.length === 0) return;
    const documents: ReportDocument[] = files.map((f) => ({
      name: f.name,
      url: URL.createObjectURL(f),
    }));
    dispatch(addDocumentToReport({ clientId: Number(selectedClientId), documents }));
    setUploadedFiles((prev) => [...prev, ...documents]);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
    setFiles([]);
    setSelectedClientId('');
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 50%, #e0f7fa 100%)', padding: '40px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ maxWidth: 520, width: '100%' }}>
        <div className="section-header">
          <h2 className="section-title">
            <span className="icon purple">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z"/></svg>
            </span>
            Client File Upload
          </h2>
        </div>

        <div style={{ marginBottom: 20 }}>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#666', textTransform: 'uppercase', letterSpacing: '0.3px', marginBottom: 6 }}>Select Client</label>
          <select className="styled-select" style={{ width: '100%' }} value={selectedClientId} onChange={(e) => setSelectedClientId(Number(e.target.value) || '')}>
            <option value="">Select Client</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>{c.name} ({c.company})</option>
            ))}
          </select>
        </div>

        <div className="upload-zone" onClick={() => inputRef.current?.click()}>
          <input ref={inputRef} type="file" multiple onChange={handleFiles} style={{ display: 'none' }} />
          <div className="upload-zone-icon">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z"/></svg>
          </div>
          <p>Drag files here or <span className="browse-text">browse</span></p>
          <p style={{ fontSize: '0.78rem', color: '#999', marginTop: 4 }}>Supports all file types</p>
        </div>

        {files.length > 0 && (
          <ul className="file-list">
            {files.map((file, idx) => (
              <li key={idx} className="file-item">
                <div className="file-icon">{file.name.split('.').pop()?.toUpperCase().slice(0, 3)}</div>
                <span className="file-name">{file.name}</span>
                <span style={{ fontSize: '0.78rem', color: '#999' }}>{(file.size / 1024).toFixed(1)} KB</span>
              </li>
            ))}
          </ul>
        )}

        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn btn-primary" onClick={handleUpload} disabled={!selectedClientId || files.length === 0}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z"/></svg>
            Upload
          </button>
          {showSuccess && (
            <div className="toast-success">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
              Uploaded successfully!
            </div>
          )}
        </div>

        {uploadedFiles.length > 0 && (
          <div style={{ marginTop: 24 }}>
            <h3 style={{ margin: '0 0 12px', fontSize: '1rem', color: '#1a2e2d' }}>Uploaded Files ({uploadedFiles.length})</h3>
            <ul className="file-list" style={{ margin: 0 }}>
              {uploadedFiles.map((doc, idx) => (
                <li key={idx} className="file-item">
                  <div className="file-icon">{doc.name.split('.').pop()?.toUpperCase().slice(0, 3)}</div>
                  <span className="file-link" onClick={() => openFileInBrowser(doc.url, doc.name)}>
                    {doc.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientUpload;
