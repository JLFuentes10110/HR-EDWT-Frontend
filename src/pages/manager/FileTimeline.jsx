import { useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import styles from './FileTimeline.module.css';

export function FileTimeline() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileStatus, setFileStatus] = useState('Submitted');
  const [remarks, setRemarks] = useState('');

  const timelineEvents = [
    { id: 1, message: 'Immediate Manager John Doe submitted an Incident Report', timestamp: '2 hours ago' },
    { id: 2, message: 'Document forwarded to Department Manager', timestamp: '1 hour ago' },
    { id: 3, message: 'Department Manager reviewed document', timestamp: '30 minutes ago' },
  ];

  const files = [
    { id: 1, name: 'Incident Report No. 17', date: '2024-01-15', status: 'Submitted' },
    { id: 2, name: 'Incident Report No. 16', date: '2024-01-10', status: 'Approved' },
  ];

  return (
    <MainLayout>
      <div className={styles.container}>
        <h1>File Timeline & Tracker</h1>

        <div className={styles.grid}>
          <div className={styles.leftPanel}>
            <h3>Activity Timeline</h3>
            <div className={styles.timeline}>
              {timelineEvents.map((event, idx) => (
                <div key={event.id} className={styles.timelineNode}>
                  <div className={styles.dot}></div>
                  <div className={styles.content}>
                    <p className={styles.message}>{event.message}</p>
                    <p className={styles.timestamp}>{event.timestamp}</p>
                  </div>
                  {idx !== timelineEvents.length - 1 && <div className={styles.line}></div>}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.rightPanel}>
            <h3>Files List</h3>
            <div className={styles.filesList}>
              {files.map(file => (
                <div
                  key={file.id}
                  className={`${styles.fileItem} ${selectedFile?.id === file.id ? styles.selected : ''}`}
                  onClick={() => setSelectedFile(file)}
                >
                  <div className={styles.fileName}>{file.name}</div>
                  <div className={styles.fileDate}>{file.date}</div>
                  <div className={styles.fileStatus}>{file.status}</div>
                </div>
              ))}
            </div>

            {selectedFile && (
              <div className={styles.fileDetails}>
                <h4>File Details</h4>
                <div className={styles.field}>
                  <label>Status</label>
                  <select value={fileStatus} onChange={(e) => setFileStatus(e.target.value)}>
                    <option>Submitted</option>
                    <option>Approved</option>
                    <option>Rejected</option>
                    <option>In Progress</option>
                  </select>
                </div>
                <div className={styles.field}>
                  <label>Remarks</label>
                  <textarea
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Add remarks..."
                    rows={4}
                  />
                </div>
                <div className={styles.actions}>
                  <button className="btn btn-secondary">Cancel</button>
                  <button className="btn btn-primary">Save</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
