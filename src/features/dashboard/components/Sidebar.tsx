import React from 'react';
import styles from './Sidebar.module.css';

// Import all SVG assets for open & closed sidebar states
import dashboardIcon from '../../../assets/dashboard.svg'; // Clock icon (open state)
import jobIcon from '../../../assets/job.svg'; // Grid icon (open state)
import vehicleListIcon from '../../../assets/vehicle-list.svg'; // Bullet list icon (open state)

import moreIcon from '../../../assets/more.svg'; // 4-squares grid icon (closed state parent)
import productsIcon from '../../../assets/Products.svg'; // 3D box icon (closed state parent)
import layerIcon from '../../../assets/layer.svg'; // Layers stack icon (closed state active parent)

import settingsIcon from '../../../assets/settings.svg';
import logoutIcon from '../../../assets/logout.svg';
import menuIcon from '../../../assets/menu.png'; // Hamburger menu toggle

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  activeMenu: string;
  onMenuClick: (menu: string) => void;
  onLogout: () => void;
  isMobileOpen?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onToggle,
  activeMenu,
  onMenuClick,
  onLogout,
  isMobileOpen = false,
}) => {
  return (
    <aside
      className={`${styles.sidebar} ${isOpen ? styles.expanded : styles.collapsed} ${
        isMobileOpen ? styles.mobileVisible : ''
      }`}
    >
      <div className={styles.topSection}>
        {/* Logo and Menu Toggle Button */}
        <div className={styles.logoWrapper}>
          <span className={`${styles.logoText} ${!isOpen ? styles.logoHidden : ''}`}>
            GPS.ID TMS
          </span>
          <button className={styles.toggleBtn} onClick={onToggle} aria-label="Toggle Sidebar">
            <img src={menuIcon} alt="Toggle Menu" className={styles.toggleIcon} />
          </button>
        </div>

        {/* Main Navigation menu */}
        <nav className={styles.nav}>
          {isOpen ? (
            /* Open state menu list with dashboard.svg (clock), job.svg (grid), and vehicle-list.svg (bullet list) */
            <>
              <button
                className={`${styles.menuItem} ${activeMenu === 'dashboard' ? styles.menuItemActive : ''}`}
                onClick={() => onMenuClick('dashboard')}
              > 
                <img src={dashboardIcon} alt="Dashboard" className={styles.menuIcon} />
                <span className={styles.menuText}>Dashboard</span>
              </button>

              <button
                className={`${styles.menuItem} ${activeMenu === 'job' ? styles.menuItemActive : ''}`}
                onClick={() => onMenuClick('job')}
              >
                <img src={jobIcon} alt="Job" className={styles.menuIcon} />
                <span className={styles.menuText}>Job</span>
              </button>

              <button
                className={`${styles.menuItem} ${activeMenu === 'vehicle-list' ? styles.menuItemActive : ''}`}
                onClick={() => onMenuClick('vehicle-list')}
              >
                <img src={vehicleListIcon} alt="Vehicle Lists" className={styles.menuIcon} />
                <span className={styles.menuText}>Vehicle Lists</span>
              </button>
            </>
          ) : (
            /* Closed state menu list with more.svg (more), Products.svg (box), and layer.svg (layers stack) */
            <>
              <button
                className={`${styles.menuItem} ${activeMenu === 'dashboard' ? styles.menuItemActive : ''}`}
                onClick={() => onMenuClick('dashboard')}
                title="Dashboard"
              >
                <img src={moreIcon} alt="Dashboard Group" className={styles.menuIcon} />
              </button>

              <button
                className={`${styles.menuItem} ${activeMenu === 'job' ? styles.menuItemActive : ''}`}
                onClick={() => onMenuClick('job')}
                title="Job Group"
              >
                <img src={productsIcon} alt="Job Group" className={styles.menuIcon} />
              </button>

              <button
                className={`${styles.menuItem} ${activeMenu === 'vehicle-list' ? styles.menuItemActive : ''}`}
                onClick={() => onMenuClick('vehicle-list')}
                title="Vehicle Lists Group"
              >
                <img src={layerIcon} alt="Vehicle Lists Group" className={styles.menuIcon} />
              </button>
            </>
          )}
        </nav>
      </div>

      {/* Bottom Section (Settings and Logout) */}
      <div className={styles.bottomSection}>
        <button
          className={`${styles.menuItem} ${activeMenu === 'settings' ? styles.menuItemActive : ''}`}
          onClick={() => onMenuClick('settings')}
        >
          <img src={settingsIcon} alt="Settings" className={styles.menuIcon} />
          <span className={`${styles.menuText} ${!isOpen ? styles.menuTextHidden : ''}`}>
            Settings
          </span>
        </button>

        <button className={styles.menuItem} onClick={onLogout}>
          <img src={logoutIcon} alt="Logout" className={styles.menuIcon} />
          <span className={`${styles.menuText} ${!isOpen ? styles.menuTextHidden : ''}`}>
            Logout
          </span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
