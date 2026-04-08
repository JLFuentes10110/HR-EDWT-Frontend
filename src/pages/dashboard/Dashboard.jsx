import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useRole } from '../../hooks/useRole';
import { MainLayout } from '../../components/layout/MainLayout';
import { Calendar } from '../../components/common/Calendar';
import { NotificationPanel } from '../../components/common/NotificationPanel';
import styles from './Dashboard.module.css';

export function Dashboard() {
  const { user } = useAuth();
  const { isImmediateManager, isDepartmentManager, isHR } = useRole();
  const [showNotifications, setShowNotifications] = useState(false);

  const mockNotifications = [
    { id: 1, message: 'New incident report submitted', timestamp: '2 hours ago' },
    { id: 2, message: 'NTE needs approval', timestamp: '5 hours ago' },
  ];

  const getPrimaryActionText = () => {
    if (isImmediateManager) return 'File Incident Report';
    if (isDepartmentManager) return 'Review Document';
    if (isHR) return 'Issue NTE/NODA';
    return 'New Action';
  };

  return (
    <MainLayout>
      <div className={styles.container}>
        <div className={styles.topBar}>
          <h1>Dashboard</h1>
          <button
            className={styles.notificationBell}
            onClick={() => setShowNotifications(!showNotifications)}
          >
            🔔
          </button>
        </div>

        <NotificationPanel
          isOpen={showNotifications}
          onClose={() => setShowNotifications(false)}
          notifications={mockNotifications}
        />

        <div className={styles.grid}>
          <div className={styles.leftColumn}>
            <div className={styles.greeting}>
              <h2>Welcome Back, {user?.role}</h2>
              <p>{user?.name}</p>
            </div>

            <div className={styles.calendarWidget}>
              <h3>Calendar</h3>
              <Calendar onDateSelect={(date) => console.log('Date selected:', date)} />
            </div>

            {isHR && (
              <div className={styles.shortcuts}>
                <h3>Quick Links</h3>
                <a href="/documents" className={styles.shortcutLink}>
                  📄 Save/Drafts
                </a>
                <a href="/tracker" className={styles.shortcutLink}>
                  📊 Tracker
                </a>
              </div>
            )}
          </div>

          <div className={styles.rightColumn}>
            <button className={`btn btn-primary ${styles.primaryAction}`}>
              {getPrimaryActionText()}
            </button>

            <div className={styles.statusPanel}>
              <h3>Document Status</h3>
              <div className={styles.statusItems}>
                <div className={styles.statusItem}>
                  <span className={styles.label}>Draft</span>
                  <span className={styles.value}>2</span>
                </div>
                <div className={styles.statusItem}>
                  <span className={styles.label}>Submitted</span>
                  <span className={styles.value}>5</span>
                </div>
                <div className={styles.statusItem}>
                  <span className={styles.label}>Pending Approval</span>
                  <span className={styles.value}>3</span>
                </div>
                <div className={styles.statusItem}>
                  <span className={styles.label}>Approved</span>
                  <span className={styles.value}>12</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
