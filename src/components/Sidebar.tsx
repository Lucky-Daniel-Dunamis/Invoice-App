import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun } from 'lucide-react';
import styles from './Sidebar.module.css';

export const Sidebar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoContainer}>
        <div className={styles.logo}>
          {/* Logo SVG could go here, for now a simple styled div */}
          <div className={styles.logoInner}></div>
        </div>
      </div>
      
      <div className={styles.bottomSection}>
        <button onClick={toggleTheme} className={styles.themeToggle} aria-label="Toggle Theme">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        
        <div className={styles.divider}></div>
        
        <div className={styles.avatar}>
          <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="User Avatar" />
        </div>
      </div>
    </aside>
  );
};
