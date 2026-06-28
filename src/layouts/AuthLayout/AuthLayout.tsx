import React from 'react';
import styles from './AuthLayout.module.css';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className={styles.layout}>
      {/* Decorative SVG background shapes from Figma */}
      <div className={styles.shapes}>
        {/* Pojok kiri atas */}
        <svg
          className={`${styles.svgShape} ${styles.topLeft}`}
          width="821"
          height="611"
          viewBox="0 0 821 611"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            opacity="0.6"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M219.512 -233.946C-12.7302 -149.417 -132.475 107.378 -47.946 339.62C-2.7568 463.777 259.396 251.791 372.979 297.623C471.861 337.522 417.534 646.419 525.62 607.079C757.863 522.55 877.608 265.755 793.079 33.5125C708.55 -198.73 451.755 -318.475 219.512 -233.946Z"
            fill="#319EEE"
          />
        </svg>

        {/* Pojok kanan atas */}
        <svg
          className={`${styles.svgShape} ${styles.topRight}`}
          width="584"
          height="396"
          viewBox="0 0 584 396"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            opacity="0.541829"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8.00228 -208.915C-41.9633 74.4538 147.247 344.675 430.616 394.64C582.105 421.352 520.972 33.6299 633.302 -54.2125C731.093 -130.685 1010.92 103.907 1034.17 -27.9738C1084.14 -311.343 894.927 -581.564 611.558 -631.529C328.189 -681.495 57.9679 -492.284 8.00228 -208.915Z"
            fill="#319EEE"
          />
        </svg>

        {/* Pojok kiri bawah */}
        <svg
          className={`${styles.svgShape} ${styles.bottomLeft}`}
          width="720"
          height="585"
          viewBox="0 0 720 585"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M272.5 895C519.647 895 720 694.647 720 447.5C720 315.376 401.153 424.916 310.095 343C230.823 271.687 387.523 0 272.5 0C25.3526 0 -175 200.353 -175 447.5C-175 694.647 25.3526 895 272.5 895Z"
            fill="#319EEE"
          />
        </svg>

        {/* Pojok kanan bawah */}
        <svg
          className={`${styles.svgShape} ${styles.bottomRight}`}
          width="575"
          height="706"
          viewBox="0 0 575 706"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1141.36 667.565C1196.5 354.826 987.683 56.597 674.944 1.4526C507.754 -28.0274 575.224 399.881 451.251 496.828C343.324 581.227 34.4961 322.32 8.83171 467.869C-46.3127 780.609 162.509 1078.84 475.248 1133.98C787.988 1189.13 1086.22 980.304 1141.36 667.565Z"
            fill="#319EEE"
          />
        </svg>
      </div>

      {/* Content wrapper */}
      <main className={styles.content}>
        {children}
      </main>
    </div>
  );
};

export default AuthLayout;
