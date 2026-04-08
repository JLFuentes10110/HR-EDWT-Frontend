import { useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import styles from './AWOLTracker.module.css';

export function AWOLTracker() {
  const [search, setSearch] = useState('');
  const [selectedRow, setSelectedRow] = useState(null);

  const trackerData = [
    { id: 1, year: 2024, month: 1, irCompleted: '2024-01-15', user: 'JD', name: 'John Doe', du: 'DU001', superior: 'Jane Smith', nextLevel: 'Bob Johnson' },
  ];

  return (
    <MainLayout>
      <div className={styles.container}>
        <h1>AWOL Tracker</h1>

        <div className={styles.toolbar}>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
          <button className="btn btn-secondary">View</button>
          <button className="btn btn-secondary">Download</button>
          <button className="btn btn-primary">Add</button>
        </div>

        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Year</th>
                <th>Month</th>
                <th>IR Received/Completed</th>
                <th>User</th>
                <th>Name</th>
                <th>DU</th>
                <th>Immediate Superior</th>
                <th>Next Level Superior</th>
              </tr>
            </thead>
            <tbody>
              {trackerData.map(row => (
                <tr
                  key={row.id}
                  className={selectedRow?.id === row.id ? styles.selectedRow : ''}
                  onClick={() => setSelectedRow(row)}
                >
                  <td>{row.year}</td>
                  <td>{row.month}</td>
                  <td>{row.irCompleted}</td>
                  <td className={styles.avatar}>{row.user}</td>
                  <td>{row.name}</td>
                  <td>{row.du}</td>
                  <td>{row.superior}</td>
                  <td>{row.nextLevel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedRow && (
          <div className={styles.detailPane}>
            <h3>AWOL Form Details</h3>
            <div className={styles.form}>
              <div className={styles.section}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label>Employee Hired Date</label>
                    <input type="date" />
                  </div>
                  <div className={styles.field}>
                    <label>IR Received Date</label>
                    <input type="date" />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label>AWB# (Courier Tracking)</label>
                    <input type="text" />
                  </div>
                  <div className={styles.field}>
                    <label>NTE Date</label>
                    <input type="date" />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label>Notice of Hearing Date</label>
                    <input type="date" />
                  </div>
                  <div className={styles.field}>
                    <label>Status</label>
                    <select>
                      <option>Open</option>
                      <option>Closed</option>
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label>Remarks</label>
                  <textarea rows={3} />
                </div>
              </div>

              <div className={styles.actions}>
                <button className="btn btn-secondary">Back</button>
                <button className="btn btn-primary">Save</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
