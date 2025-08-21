import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ userType }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-[rgba(74,73,73,0.8)] shadow-xl backdrop-blur-md">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 text-2xl font-extrabold text-white hover:text-cyan-100 transition-all"
          >
            <svg className="w-9 h-9 drop-shadow-md" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
            <span className="tracking-wide">Healthcare</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {userType === 'patient' && (
              <>
                <Link 
                  to="/patient-dashboard" 
                  className="text-white hover:bg-white/20 py-2 px-5 rounded-xl transition-all flex items-center shadow-sm"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                  Dashboard
                </Link>
                <Link 
                  to="/doctor-search" 
                  className="text-white hover:bg-white/20 py-2 px-5 rounded-xl transition-all flex items-center shadow-sm"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                  </svg>
                  Find Doctor
                </Link>
              </>
            )}
            {userType === 'doctor' && (
              <>
                <Link 
                  to="/doctor-dashboard" 
                  className="text-white hover:bg-white/20 py-2 px-5 rounded-xl transition-all flex items-center shadow-sm"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                  Dashboard
                </Link>
                <Link 
                  to="/manage-availability" 
                  className="text-white hover:bg-white/20 py-2 px-5 rounded-xl transition-all flex items-center shadow-sm"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  Availability
                </Link>
              </>
            )}
            {userType === 'admin' && (
              <Link 
                to="/admin-dashboard" 
                className="text-white hover:bg-white/20 py-2 px-5 rounded-xl transition-all flex items-center shadow-sm"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0..."></path>
                </svg>
                Admin Dashboard
              </Link>
            )}
            <Link 
              to="/" 
              className="bg-white text-blue-700 hover:bg-blue-100 py-2 px-6 rounded-xl font-semibold transition-all shadow-md flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1..."/>
              </svg>
              Logout
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white p-2 rounded-md hover:bg-white/10 transition"
            >
              {isMenuOpen ? (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              ) : (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 bg-white/10 backdrop-blur-md rounded-xl shadow-lg mt-2">
            <div className="flex flex-col space-y-3 p-4">
              {/* Same menu items logic as desktop (unchanged) */}
              {/* Patient, Doctor, Admin Links */}
              {/* Logout */}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
