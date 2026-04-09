import { useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import styles from './IRTracker.module.css';

export function IRTracker() {
  const [search, setSearch] = useState('');
  const [selectedRow, setSelectedRow] = useState(null);
  const [page, setPage] = useState(1);

  const trackerData = [
    { id: 1, ctr: 'CTR001', user: 'JD', name: 'John Doe', supervisor: 'Jane Smith', project: 'PRJ001', policy: 'POL001', contact: '555-0001', email: 'john@example.com' },
    { id: 2, ctr: 'CTR002', user: 'AB', name: 'Alice Brown', supervisor: 'Bob Johnson', project: 'PRJ002', policy: 'POL002', contact: '555-0002', email: 'alice@example.com' },
  ];

  const formFields = [
    { label: 'Year', name: 'year' },
    { label: 'Month', name: 'month' },
    { label: 'IR Received/Completed', name: 'irDate' },
    { label: 'User Lookup', name: 'userLookup' },
    { label: 'Name', name: 'name' },
    { label: 'Project/Department', name: 'project' },
    { label: 'DU (Department Unit)', name: 'du' },
    { label: 'IR Filler', name: 'irFiller' },
    { label: 'Next Level Superior', name: 'nextLevel' },
    { label: 'Description of Misconduct', name: 'misconduct' },
    { label: 'Offense Category', name: 'offenseCategory' },
    { label: 'Classification', name: 'classification' },
    { label: 'Policy Number', name: 'policyNumber' },
    { label: 'NTH Offense Counter', name: 'offenseCounter' },
  ];

  return (
    <MainLayout>
      <div className={styles.container}>
        <h1>IR Tracker</h1>

        <div className={styles.toolbar}>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
          <button className="tb-btn">View</button>
          <button className="tb-btn">Download</button>
          <button className="tb-add">Add</button>
        </div>

        <div className={styles.tablesContainer}>
          <div className={styles.listPane}>
            <h3>Incident Reports</h3>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>CTR#</th>
                    <th>User</th>
                    <th>Name</th>
                    <th>Supervisor</th>
                    <th>Project</th>
                    <th>Email</th>
                  </tr>
                </thead>
                <tbody>
                  {trackerData.map(row => (
                    <tr
                      key={row.id}
                      className={selectedRow?.id === row.id ? styles.selectedRow : ''}
                      onClick={() => setSelectedRow(row)}
                    >
                      <td>{row.ctr}</td>
                      <td className={styles.avatar}>{row.user}</td>
                      <td>{row.name}</td>
                      <td>{row.supervisor}</td>
                      <td>{row.project}</td>
                      <td>{row.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {selectedRow && (
            <div className={styles.detailPane}>
              <h3>IR Form Details</h3>
              <div className={styles.form}>
                <div className={styles.formRow}>
                  {formFields.slice(0, 7).map((field, idx) => (
                    <div key={idx} className={styles.formField}>
                      <label>{field.label}</label>
                      <input type="text" defaultValue={selectedRow.name} />
                    </div>
                  ))}
                </div>

                <div className={styles.divider}>Page 2</div>

                <div className={styles.formRow}>
                  {formFields.slice(7).map((field, idx) => (
                    <div key={idx} className={styles.formField}>
                      <label>{field.label}</label>
                      <input type="text" />
                    </div>
                  ))}
                </div>

                <div className={styles.actions}>
                  <button className="btn-ghost">Back</button>
                  <button className="btn-teal">Save</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
