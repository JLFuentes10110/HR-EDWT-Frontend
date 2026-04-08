import styles from './NotificationPanel.module.css';

export function NotificationPanel({ isOpen, onClose, notifications = [] }) {
  return (
    <>
      {isOpen && (
        <div className={styles.overlay} onClick={onClose} />
      )}
      <div className={`${styles.panel} ${isOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <h3>Notifications</h3>
          <button className={styles.closeButton} onClick={onClose}>
            ×
          </button>
        </div>
        <div className={styles.content}>
          {notifications.length === 0 ? (
            <p className={styles.empty}>No notifications</p>
          ) : (
            notifications.map(notif => (
              <div key={notif.id} className={styles.notification}>
                <div className={styles.message}>{notif.message}</div>
                <div className={styles.timestamp}>{notif.timestamp}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
