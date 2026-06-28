import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import VehicleCard from '../components/VehicleCard';
import type { VehicleData } from '../components/VehicleCard';
import styles from './DashboardPage.module.css';

interface DashboardPageProps {
  onLogout: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('vehicle-list'); // Default to Vehicle Lists page

  const [vehicles, setVehicles] = useState<VehicleData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVehicles = () => {
    setIsLoading(true);
    setError(null);
    const token = localStorage.getItem('gps_tms_token');
    
    if (!token) {
      onLogout();
      return;
    }

    fetch('https://dev-portal.gps.id/backend/seen/public/vehicle', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setIsLoading(false);
        if (data.status) {
          // Map real GPS.ID API fields to local VehicleCard properties
          const mapped: VehicleData[] = data.message.data.map((item: any) => {
            // Apply required status rules:
            // • Running => Acc = ON, Speed > 0
            // • Parking => Acc = OFF, Speed = 0
            // • Stop => Acc = ON, Speed = 0
            let calculatedStatus = 'Parking';
            if (item.acc === 'ON' && Number(item.speed) > 0) {
              calculatedStatus = 'Running';
            } else if (item.acc === 'ON' && Number(item.speed) === 0) {
              calculatedStatus = 'Stop';
            } else if (item.acc === 'OFF') {
              calculatedStatus = 'Parking';
            }

            return {
              id: item.imei || Math.random().toString(),
              status: calculatedStatus,
              speed: 40,
              odometer: 1000,
              shipmentNumber: '35ACB95238',
              plateNumber: item.plate || 'N/A',
              vehicleName: item.device_name || 'N/A',
              accStatus: item.acc === 'ON' ? 'ON' : 'OFF',
              signalStatus: 'N/A',
              batteryLevel: Number(item.battery) || 0,
              lastUpdate: item.activation_time || 'N/A', 
              gsmNumber: item.gsm_no || 'N/A',           
              expiredDate: item.expired_gsm || 'N/A',  
            };
          });
          setVehicles(mapped);
        } else {
          setError(data.message || 'Invalid Token.');
          if (data.message === 'Invalid Token.') {
            alert('Session expired. Please log in again.');
            onLogout();
          }
        }
      })
      .catch(() => {
        setIsLoading(false);
        setError('Failed to load vehicle lists. Please check your connection.');
      });
  };

  useEffect(() => {
    fetchVehicles();
  }, [onLogout]);

  const toggleSidebar = () => {
    if (window.innerWidth <= 768) {
      setIsMobileSidebarOpen((prev) => !prev);
    } else {
      setIsSidebarOpen((prev) => !prev);
    }
  };

  const handleMenuClick = (menu: string) => {
    setActiveMenu(menu);
    setIsMobileSidebarOpen(false);
  };

  return (
    <div className={styles.dashboardContainer}>
      {/* Sidebar navigation drawer */}
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={toggleSidebar}
        activeMenu={activeMenu}
        onMenuClick={handleMenuClick}
        onLogout={onLogout}
        isMobileOpen={isMobileSidebarOpen}
      />

      {/* Main dashboard content view wrappers */}
      <div
        className={`${styles.mainWrapper} ${
          isSidebarOpen ? styles.sidebarExpanded : styles.sidebarCollapsed
        }`}
      >
        {/* Top Navbar Header */}
        <Header onToggleSidebar={toggleSidebar} />

        {/* Dashboard inner content cards grid */}
        <main className={styles.contentViewport}>
          {isLoading ? (
            <div className={styles.loadingContainer}>
              <div className={styles.spinner}></div>
              <p>Loading vehicle data...</p>
            </div>
          ) : error ? (
            <div className={styles.errorContainer}>
              <p className={styles.errorMessage}>{error}</p>
              <button className={styles.retryBtn} onClick={fetchVehicles}>
                Retry Connection
              </button>
            </div>
          ) : vehicles.length === 0 ? (
            <div className={styles.emptyContainer}>
              <p>No active vehicles found in this account.</p>
            </div>
          ) : (
            <div className={styles.grid}>
              {vehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
