import React from 'react';
import styles from './VehicleCard.module.css';

// Import local image assets
import statusIcon from '../../../assets/status.png';
import speedBg from '../../../assets/speed.png';
import truckImg from '../../../assets/TruckBox - Hitam.png';
import accIcon from '../../../assets/acc.png';
import signalIcon from '../../../assets/signal.png';
import batteryIcon from '../../../assets/battery.png';

export interface VehicleData {
  id: string;
  status: string;
  speed: number;
  odometer: number;
  shipmentNumber: string;
  plateNumber: string;
  vehicleName: string;
  accStatus: 'ON' | 'OFF';
  signalStatus: string;
  batteryLevel: number;
  lastUpdate: string;
  gsmNumber: string;
  expiredDate: string;
}

interface VehicleCardProps {
  vehicle: VehicleData;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
  return (
    <div className={styles.card}>
      {/* Small top-left Status Tab wrapper */}
      <div className={styles.tabRow}>
        <div className={styles.tab}>
          <span>Status :</span>
          <img src={statusIcon} alt="Status" className={styles.statusIcon} />
          <span className={styles.statusText}>{vehicle.status}</span>
        </div>
      </div>

      {/* Main card body with top-right corner radius matching */}
      <div className={styles.cardContent}>
        {/* Edge-to-edge horizontal divider line separating Status Tab from the card content */}
        <div className={styles.divider}></div>

        {/* Card inner padded content container */}
        <div className={styles.cardInnerBody}>
          {/* Body: Speed dial, Truck picture, and Details */}
          <div className={styles.body}>
            <div className={styles.leftBody}>
              {/* Speedometer overlay dial */}
              <div className={styles.speedometer}>
                <img src={speedBg} alt="Gauge" className={styles.speedBg} />
                <span className={styles.speedValue}>{vehicle.speed}km/h</span>
                <span className={styles.odoValue}>Odo : {vehicle.odometer}km</span>
              </div>
              
              {/* Vehicle picture */}
              <img src={truckImg} alt="Vehicle" className={styles.vehicleImg} />
            </div>

            <div className={styles.rightBody}>
              {/* Vehicle Plate and Name Info */}
              <div className={styles.shipmentInfo}>
                <span className={styles.shipmentLabel}>Shipment Number {vehicle.shipmentNumber}</span>
                <h3 className={styles.vehicleName}>
                  {vehicle.plateNumber}
                </h3>
              </div>
            </div>
          </div>

          {/* ACC, Signal, Battery parameters row */}
          <div className={styles.statusRow}>
            <div className={styles.statusItem}>
              <img src={accIcon} alt="ACC Status" className={styles.paramIcon} />
              <span className={styles.accText}>ACC {vehicle.accStatus}</span>
            </div>

            <div className={styles.statusItem}>
              <img src={signalIcon} alt="Signal Status" className={styles.paramIcon} />
              <span>{vehicle.signalStatus}</span>
            </div>

            <div className={styles.statusItem}>
              <img src={batteryIcon} alt="Battery Status" className={styles.paramIcon} />
              <span>{vehicle.batteryLevel}%</span>
            </div>
          </div>

          {/* Nested footer metadata banner */}
          <div className={styles.footerBanner}>
            <span className={styles.bannerItem}>Data Terakhir : {vehicle.lastUpdate}</span>
            <span className={styles.bannerItem}>No GSM : {vehicle.gsmNumber}</span>
            <span className={styles.bannerItem}>Expired : {vehicle.expiredDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;
