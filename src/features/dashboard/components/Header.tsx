import React from 'react';
import styles from './Header.module.css';

// Import local image assets
import notificationIcon from '../../../assets/notification.png';
import hamburgerIcon from '../../../assets/hamburger-menu.png';
import ukFlag from '../../../assets/uk-flag.png';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleSidebar,
}) => {
  const handleNotificationClick = () => {
    alert('You have 6 new notifications!');
  };

  const handleProfileClick = () => {
    alert('Profile settings feature is currently under construction!');
  };

  // Inline SVG avatar to match the cute avatar look without external web dependency
  const AvatarFallback = () => (
    <svg
      className={styles.avatar}
      viewBox="0 0 38 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background circle */}
      <circle cx="19" cy="19" r="19" fill="#F472B6" />
      {/* Face */}
      <circle cx="19" cy="17" r="10" fill="#FBCFE8" />
      {/* Hair */}
      <path
        d="M9 17c0-6 4.5-10 10-10s10 4 10 10c0 1.5-.5 3-1.5 4.5-.8-1.5-1.5-2.5-3-3-1 1-1.5 1-2.5 1-1.5 0-2.5-1-3.5-1-1 0-1.5 1.5-2.5 2-1 0-2-1.5-2.5-2.5C10 20 9 18.5 9 17z"
        fill="#BE185D"
      />
      {/* Eyes */}
      <circle cx="15.5" cy="17" r="1.5" fill="#1F2937" />
      <circle cx="22.5" cy="17" r="1.5" fill="#1F2937" />
      {/* Mouth */}
      <path
        d="M17.5 21c1 1.5 2 1.5 3 0"
        stroke="#1F2937"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Clothes */}
      <path
        d="M8 32c2-3 6-5 11-5s9 2 11 5v6H8v-6z"
        fill="#DB2777"
      />
    </svg>
  );

  return (
    <header className={styles.header}>
      <div className={styles.leftSection}>
        {/* Hamburger toggle button - triggers mobile drawer toggle or collapses sidebar */}
        <button
          className={styles.hamburgerBtn}
          onClick={onToggleSidebar}
          aria-label="Toggle menu"
        >
          <img src={hamburgerIcon} alt="Hamburger Menu" className={styles.hamburgerIcon} />
        </button>

        {/* Search bar */}
        <div className={styles.searchContainer}>
          <svg
            className={styles.searchIcon}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input type="text" placeholder="Search" className={styles.searchInput} />
        </div>
      </div>

      <div className={styles.rightSection}>
        {/* Notification bell with badge count */}
        <button
          className={styles.notificationBtn}
          onClick={handleNotificationClick}
          aria-label="Notifications"
        >
          <img src={notificationIcon} alt="Notifications" className={styles.notificationIcon} />
          <span className={styles.badge}>6</span>
        </button>

        {/* Language selector (United Kingdom) */}
        <div className={styles.languageSelector}>
          <img src={ukFlag} alt="United Kingdom Flag" className={styles.flagImg} />
          <span>English</span>
          <svg className={styles.chevronSvg} width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L5 5L9 1" stroke="#202224" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* User profile dropdown info */}
        <div className={styles.userProfile} onClick={handleProfileClick}>
          <AvatarFallback />
          <div className={styles.userInfo}>
            <span className={styles.userName}>
              {localStorage.getItem('gps_tms_fullname') || 'Aldy'}
            </span>
            <span className={styles.userRole}>Admin</span>
          </div>
          <div className={styles.circleDropdown}>
            <svg className={styles.chevronSvg} width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L5 5L9 1" stroke="#202224" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
