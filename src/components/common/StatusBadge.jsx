import styles from './StatusBadge.module.css';

export function StatusBadge({ status, variant = 'default' }) {
  return (
    <span className={`${styles.badge} ${styles[`badge${variant.charAt(0).toUpperCase() + variant.slice(1)}`]}`}>
      {status}
    </span>
  );
}

export function StatusPill({ status, icon = null }) {
  const statusClass = `pill-${status.toLowerCase()}`;
  return (
    <span className={`pill ${statusClass}`}>
      {icon && <span className={styles.pillIcon}>{icon}</span>}
      {status}
    </span>
  );
}
