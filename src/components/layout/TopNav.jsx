import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { getInitials } from '../../utils/helpers';
import styles from './TopNav.module.css';

export function TopNav() {
  const { user, logout } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  if (!user) return null;

  return (
    <nav className={styles.topnav}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.logoDot} />
          <span className={styles.logoText}>
            Inno<span className={styles.logoAccent}>data</span>
          </span>
        </div>

        <div className={styles.center}>
          <Link to="/dashboard" className={styles.homeLink}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
            Home
          </Link>
        </div>

        <div className={styles.profile}>
          <div
            className={styles.profileButton}
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div className={styles.avatar}>
              {getInitials(user.name)}
            </div>
            <span className={styles.name}>{user.name}</span>
            <span className={styles.chevron}>▾</span>
          </div>

          {showProfileMenu && (
            <div className={styles.dropdown}>
              <Link to="/profile" className={styles.dropdownItem}>
                My Profile
              </Link>
              <button
                className={styles.dropdownItem}
                onClick={() => {
                  logout();
                  setShowProfileMenu(false);
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
