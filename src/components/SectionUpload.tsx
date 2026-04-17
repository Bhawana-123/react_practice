import React, { useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import { addDocumentToReport } from '../features/reports/reportsSlice';
import type { ReportDocument } from '../features/reports/reportsSlice';
import { openFileInBrowser } from '../utils/openFile';

const SectionUpload: React.FC = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<number | ''>('');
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
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">
          <span className="icon orange">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z"/></svg>
          </span>
          Upload Files
        </h2>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', flexWrap: 'wrap', marginBottom: 20 }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#666', textTransform: 'uppercase', letterSpacing: '0.3px', marginBottom: 6 }}>Client</label>
            <select className="styled-select" value={selectedClientId} onChange={(e) => setSelectedClientId(Number(e.target.value) || '')}>
              <option value="">Select Client</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.company})
                </option>
              ))}
            </select>
          </div>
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
          <button className="btn btn-primary" onClick={handleUpload} disabled={files.length === 0 || !selectedClientId}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z"/></svg>
            Upload Files
          </button>
          {showSuccess && (
            <div className="toast-success">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
              Files uploaded successfully!
            </div>
          )}
        </div>
      </div>

      {uploadedFiles.length > 0 && (
        <div className="card">
          <h3 style={{ margin: '0 0 16px', fontSize: '1.1rem', color: '#1a2e2d' }}>
            Uploaded Files ({uploadedFiles.length})
          </h3>
          <ul className="file-list" style={{ margin: 0 }}>
            {uploadedFiles.map((doc, idx) => (
              <li key={idx} className="file-item">
                <div className="file-icon">{doc.name.split('.').pop()?.toUpperCase().slice(0, 3)}</div>
                <span
                  className="file-link"
                  onClick={() => openFileInBrowser(doc.url, doc.name)}
                >
                  {doc.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SectionUpload;
