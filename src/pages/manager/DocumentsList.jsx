import { useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { StatusBadge } from '../../components/common/StatusBadge';
import { DOCUMENT_STATUS } from '../../utils/constants';
import styles from './DocumentsList.module.css';

export function DocumentsList() {
  const [activeTab, setActiveTab] = useState('documents');
  const [documents, setDocuments] = useState([
    { id: 1, filename: 'Incident Report 001', created: '2024-01-15', modified: '2024-01-15', status: 'Submitted' },
    { id: 2, filename: 'Incident Report 002', created: '2024-01-10', modified: '2024-01-12', status: 'Approved' },
  ]);
  const [drafts, setDrafts] = useState([
    { id: 3, filename: 'NTE Draft 001', created: '2024-01-08', modified: '2024-01-14', status: 'Draft' },
  ]);

  const handleDelete = (id, tab) => {
    if (tab === 'documents') {
      setDocuments(documents.filter(d => d.id !== id));
    } else {
      setDrafts(drafts.filter(d => d.id !== id));
    }
  };

  const renderTable = (items) => (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Filename</th>
          <th>Created</th>
          <th>Modified</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {items.map(item => (
          <tr key={item.id}>
            <td>{item.filename}</td>
            <td>{item.created}</td>
            <td>{item.modified}</td>
            <td><StatusBadge status={item.status} /></td>
            <td>
              <div className={styles.actions}>
                <button className={styles.actionBtn}>Send</button>
                <button className={styles.actionBtn}>Edit</button>
                <button
                  className={`${styles.actionBtn} ${styles.delete}`}
                  onClick={() => handleDelete(item.id, activeTab)}
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <MainLayout>
      <div className={styles.container}>
        <h1>Documents & Drafts</h1>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === 'documents' ? styles.active : ''}`}
            onClick={() => setActiveTab('documents')}
          >
            Documents ({documents.length})
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'drafts' ? styles.active : ''}`}
            onClick={() => setActiveTab('drafts')}
          >
            Drafts ({drafts.length})
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'trash' ? styles.active : ''}`}
            onClick={() => setActiveTab('trash')}
          >
            Trash (0)
          </button>
        </div>

        <div className={styles.content}>
          {activeTab === 'documents' && renderTable(documents)}
          {activeTab === 'drafts' && renderTable(drafts)}
          {activeTab === 'trash' && <p className={styles.empty}>No items in trash</p>}
        </div>
      </div>
    </MainLayout>
  );
}
