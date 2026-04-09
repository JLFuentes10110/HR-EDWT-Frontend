import { useState } from 'react';
import { Link } from 'react-router-dom';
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

  const renderTileIcon = (type) => {
    const icons = {
      nte: <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 14H6v-2h12v2zm0-4H6v-2h12v2zm0-4H6V7h12v2z" />,
      status: <path d="M3 13h8V3H3v10zm10 8h8V3h-8v18zM3 21h8v-6H3v6z" />,
      drafts: <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14V3zm-2 16H7v-2h10v2zm0-4H7v-2h10v2zm0-4H7V9h10v2z" />,
      tracker: <path d="M19 3H5c-1.1 0-2 .9-2 2v14h18V5c0-1.1-.9-2-2-2zm-8 14H7v-4h4v4zm6 0h-4V7h4v10z" />,
      ir: <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />,
      profile: <path d="M12 12c2.7 0 4.8-2.2 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8V22h19.2v-2.8c0-3.2-6.4-4.8-9.6-4.8z" />,
    };
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        {icons[type]}
      </svg>
    );
  };

  const dashboardTiles = [
    { title: 'NTE / NODA', sub: 'Issue Notice to Explain', icon: 'nte', grad: styles.tile1, to: '/nte-filing' },
    { title: 'Document Status', sub: 'View file timeline', icon: 'status', grad: styles.tile2, to: '/file-timeline' },
    { title: 'Save / Drafts', sub: 'Manage your drafts', icon: 'drafts', grad: styles.tile3, to: '/documents' },
    { title: 'Tracker', sub: 'IR & AWOL tracking', icon: 'tracker', grad: styles.tile4, to: '/ir-tracker' },
    { title: 'File Incident Report', sub: 'Submit a new IR', icon: 'ir', grad: styles.tile5, to: '/incident-report' },
    { title: 'My Profile', sub: 'View and edit profile', icon: 'profile', grad: styles.tile6, to: '/profile' },
  ];

  return (
    <MainLayout>
      <div className={styles.dashboard}>
        <div className={styles.header}>
          <h1 className={styles.title}>Dashboard</h1>
          <button
            className={styles.notificationBell}
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 22c1.1 0 2-.9 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.1-1.6-5.6-4.5-6.3V4a1.5 1.5 0 0 0-3 0v.7C7.6 5.4 6 7.9 6 11v5l-2 2v1h16v-1l-2-2z" />
            </svg>
          </button>
        </div>

        <NotificationPanel
          isOpen={showNotifications}
          onClose={() => setShowNotifications(false)}
          notifications={mockNotifications}
        />

        <div className={styles.tiles}>
          {dashboardTiles
            .filter((tile) => {
              if (!isHR && tile.title === 'NTE / NODA') return false;
              return true;
            })
            .map((tile) => (
              <Link key={tile.title} to={tile.to} className={`${styles.tile} ${tile.grad}`}>
                <div className={styles.tileIcon}>{renderTileIcon(tile.icon)}</div>
                <div>
                  <div className={styles.tileLabel}>{tile.title}</div>
                  <div className={styles.tileSub}>{tile.sub}</div>
                </div>
              </Link>
            ))}
        </div>

        <div className={styles.bottomGrid}>
          <div className={`card ${styles.statusCard}`}>
            <div className="card-h">Document Status Overview</div>
            <div className={styles.statGrid}>
              <div className={styles.statCell}><div className={styles.statLabel}>Draft</div><div className={styles.statValue}>4</div><span className="badge b-draft">In Progress</span></div>
              <div className={styles.statCell}><div className={styles.statLabel}>Submitted</div><div className={styles.statValue}>8</div><span className="badge b-submitted">Submitted</span></div>
              <div className={styles.statCell}><div className={styles.statLabel}>Pending Approval</div><div className={styles.statValue}>3</div><span className="badge b-waiting">Waiting</span></div>
              <div className={styles.statCell}><div className={styles.statLabel}>Approved</div><div className={styles.statValue}>17</div><span className="badge b-approved">Approved</span></div>
            </div>
          </div>

          <div className={`card ${styles.calendarCard}`}>
            <div className="card-h">Calendar</div>
            <Calendar onDateSelect={() => {}} />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
