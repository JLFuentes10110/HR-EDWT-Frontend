import { useState } from 'react';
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
          <span className={styles.logoText}>Innodata</span>
        </div>

        <div className={styles.links}>
          <a href="/" className={styles.homeLink}>Home</a>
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
          </div>

          {showProfileMenu && (
            <div className={styles.dropdown}>
              <a href="/profile" className={styles.dropdownItem}>
                My Profile
              </a>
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
