import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import HomePage from '@/pages/HomePage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import AdminLoginPage from '@/pages/AdminLoginPage';
import AdminDashboard from '@/pages/AdminDashboard';
import BikesPage from '@/pages/BikesPage';
import MyRentals from '@/pages/MyRentals';
import ProfilePage from '@/pages/ProfilePage';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/components/ui/use-toast';

function App() {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedAdmin = localStorage.getItem('admin');
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedAdmin) setAdmin(JSON.parse(storedAdmin));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const rentals = JSON.parse(localStorage.getItem('rentals') || '[]');
      const currentUser = JSON.parse(localStorage.getItem('user'));
      if (!currentUser) return;
  
      rentals.forEach(rental => {
        if (rental.status === 'active' && rental.userEmail === currentUser.email) {
          const rentalEndTime = new Date(rental.date).getTime() + rental.hours * 60 * 60 * 1000;
          const now = new Date().getTime();
          const timeLeft = rentalEndTime - now;
  
          if (timeLeft <= 0 && !rental.notified) {
            toast({
              title: "Hết giờ thuê xe!",
              description: `Thời gian thuê xe ${rental.bikeName} của bạn đã kết thúc.`,
              variant: "destructive",
            });
            
            // Mark as notified to prevent multiple toasts
            const allRentals = JSON.parse(localStorage.getItem('rentals') || '[]');
            const updatedRentals = allRentals.map(r => r.id === rental.id ? { ...r, notified: true } : r);
            localStorage.setItem('rentals', JSON.stringify(updatedRentals));
          }
        }
      });
    }, 1000 * 30); // Check every 30 seconds
  
    return () => clearInterval(interval);
  }, [toast]);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleAdminLogin = (adminData) => {
    setAdmin(adminData);
    localStorage.setItem('admin', JSON.stringify(adminData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const handleAdminLogout = () => {
    setAdmin(null);
    localStorage.removeItem('admin');
  };

  return (
    <>
      <Helmet>
        <title>Cho Thuê Xe Đạp - Dịch Vụ Thuê Xe Đạp Uy Tín</title>
        <meta name="description" content="Dịch vụ cho thuê xe đạp chất lượng cao với giá cả phải chăng. Đa dạng loại xe, thủ tục đơn giản, giao xe tận nơi." />
      </Helmet>
      <Routes>
        <Route path="/" element={<HomePage user={user} onLogout={handleLogout} />} />
        <Route path="/login" element={user ? <Navigate to="/bikes" /> : <LoginPage onLogin={handleLogin} />} />
        <Route path="/register" element={user ? <Navigate to="/bikes" /> : <RegisterPage />} />
        <Route path="/admin-login" element={admin ? <Navigate to="/admin" /> : <AdminLoginPage onLogin={handleAdminLogin} />} />
        <Route path="/admin" element={admin ? <AdminDashboard admin={admin} onLogout={handleAdminLogout} /> : <Navigate to="/admin-login" />} />
        <Route path="/bikes" element={user ? <BikesPage user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/my-rentals" element={user ? <MyRentals user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/profile" element={user ? <ProfilePage user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
      </Routes>
      <Toaster />
    </>
  );
}

export default App;