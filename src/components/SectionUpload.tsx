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
    <div>
      <h2>Upload Files</h2>
      <div style={{ marginBottom: 12 }}>
        <label>Client: </label>
        <select value={selectedClientId} onChange={(e) => setSelectedClientId(Number(e.target.value) || '')}>
          <option value="">Select Client</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.company})
            </option>
          ))}
        </select>
      </div>
      <input ref={inputRef} type="file" multiple onChange={handleFiles} />
      <button onClick={handleUpload} disabled={files.length === 0 || !selectedClientId} style={{ marginLeft: 8 }}>
        Upload
      </button>
      {showSuccess && (
        <div style={{ marginTop: 12, padding: '10px 16px', background: '#e0f2f1', color: '#00695c', borderRadius: 6, fontWeight: 600, display: 'inline-block' }}>
          ✓ Files uploaded successfully!
        </div>
      )}
      {files.length > 0 && (
        <ul style={{ marginTop: 8 }}>
          {files.map((file, idx) => (
            <li key={idx}>{file.name}</li>
          ))}
        </ul>
      )}
      {uploadedFiles.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <h3>Uploaded Files</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {uploadedFiles.map((doc, idx) => (
              <li key={idx} style={{ marginBottom: 6 }}>
                <span
                  onClick={() => openFileInBrowser(doc.url, doc.name)}
                  style={{ color: '#009688', fontWeight: 500, cursor: 'pointer', textDecoration: 'underline' }}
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
