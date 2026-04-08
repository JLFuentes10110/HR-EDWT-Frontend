import { useEffect } from 'react';
import styles from './Toast.module.css';

export function Toast({ message, type = 'success', duration = 3000, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className={`${styles.toast} ${styles[`toast_${type}`]}`}>
      {type === 'success' && <span className={styles.icon}>✓</span>}
      {type === 'error' && <span className={styles.icon}>✕</span>}
      {type === 'warning' && <span className={styles.icon}>!</span>}
      {message}
    </div>
  );
}
