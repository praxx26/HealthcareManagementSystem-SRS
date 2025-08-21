import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import LoginPage from './components/LoginPage';
import PatientDashboard from './components/PatientDashboard';
import DoctorSearchPage from './components/DoctorSearchPage';
import AppointmentBookingForm from './components/AppointmentBookingForm';
import DoctorDashboard from './components/DoctorDashboard';
import AdminDashboard from './components/AdminDashboard';
import Navbar from './components/NavBar';
import RegisterPage from './components/RegisterPage';

const AppContent = ({ userType, setUserType }) => {
  const location = useLocation();

  // Pages where navbar should be hidden
  const hideNavbarRoutes = ["/", "/register"];

  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

  return (
    <div className="h-dvh flex flex-col bg-gray-100">
      {!shouldHideNavbar && <Navbar userType={userType} />}
      <Routes>
        <Route path="/" element={<LoginPage setUserType={setUserType} />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="/doctor-search" element={<DoctorSearchPage />} />
        <Route path="/book-appointment" element={<AppointmentBookingForm />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </div>
  );
};

const App = () => {
  const [userType, setUserType] = useState('patient'); 

  return (
    <Router>
      <AppContent userType={userType} setUserType={setUserType} />
    </Router>
  );
};

export default App;
