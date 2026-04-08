import { TopNav } from './TopNav';
import styles from './MainLayout.module.css';

export function MainLayout({ children }) {
  return (
    <div className={styles.mainLayout}>
      <TopNav />
      <main className={styles.content}>
        {children}
      </main>
    </div>
  );
}
