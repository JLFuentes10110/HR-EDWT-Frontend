import { useEffect } from 'react';
import styles from './Toast.module.css';

export function Toast({ message, type = 'success', duration = 3000, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const typeClassMap = {
    success: styles.toastSuccess,
    error: styles.toastError,
    warning: styles.toastWarning,
    info: styles.toastInfo,
  };

  const iconMap = {
    success: <path d="M9 16.2 4.8 12l-1.4 1.4L9 19l12-12-1.4-1.4z" />,
    error: <path d="M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z" />,
    warning: <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />,
    info: <path d="M11 7h2V5h-2v2zm0 12h2v-8h-2v8zM12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" />,
  };

  return (
    <div className={`${styles.toast} ${typeClassMap[type] || styles.toastSuccess}`}>
      <span className={styles.icon}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {iconMap[type] || iconMap.success}
        </svg>
      </span>
      {message}
    </div>
  );
}
