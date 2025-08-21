import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const PatientDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [patient, setPatient] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('upcoming');
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [actionMessage, setActionMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    throw new Error('No token found');
                }
                const decodedToken = jwtDecode(token);

                const patientResponse = await axios.get(`http://localhost:8080/api/patients/me/${decodedToken.email}`, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });
                const patientData = patientResponse.data;
                setPatient(patientData);

                const appointmentsResponse = await axios.get(`http://localhost:8080/api/appointments/patient/${patientData.id}`, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });
                setAppointments(appointmentsResponse.data);
                setLoading(false);
            } catch (err) {
                setError(`Error fetching data: ${err.response?.data || err.message}`);
                console.error('Fetch error:', err.response || err);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const filteredAppointments = appointments.filter(appt => {
        const now = new Date();
        const appointmentDate = new Date(`${appt.appointmentDate}T${appt.appointmentTime}`);
        
        if (activeTab === 'upcoming') {
            return appointmentDate > now;
        } else if (activeTab === 'past') {
            return appointmentDate < now;
        }
        return true;
    });

    const formatDate = (dateString) => {
        const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const formatTime = (timeString) => {
        const [hours, minutes] = timeString.split(':');
        const hour = parseInt(hours, 10);
        return hour > 12 ? `${hour - 12}:${minutes} PM` : `${hour}:${minutes} AM`;
    };

    const handleViewDetails = (appointment) => {
        setSelectedAppointment(appointment);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedAppointment(null);
    };

    const handleCancelAppointment = async () => {
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:8080/api/appointments/${selectedAppointment.id}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            // Remove the appointment from state
            const updatedAppointments = appointments.filter(appt => appt.id !== selectedAppointment.id);
            setAppointments(updatedAppointments);
            
            setActionMessage({ type: 'success', text: 'Appointment cancelled successfully!' });
            setShowModal(false);
            setSelectedAppointment(null);
            
            // Clear success message after 3 seconds
            setTimeout(() => setActionMessage({ type: '', text: '' }), 3000);
        } catch (err) {
            setActionMessage({ type: 'error', text: `Error cancelling appointment: ${err.response?.data || err.message}` });
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
            </div>
        );
    }

    return (
        <div className="fit-screen bg-[#ffffff]">
            <div className="container mx-auto max-w-6xl">
                {/* Welcome message positioned at top-left */}
                <div className="absolute top-20 left-14 bg-[rgba(241,252,252,0.8)] backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-white/50 w-80">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Welcome back, {patient?.name || 'Patient'}
                    </h1>
                    <p className="text-gray-600 mt-2 text-sm">
                        Here's your health dashboard with upcoming appointments and medical information.
                    </p>

                    {/* Health Tips Section */}
                    <div className="mt-4 space-y-3">
                        <div className="bg-white/70 rounded-lg p-3 shadow">
                        <p className="text-sm font-semibold text-gray-800">💧 Stay Hydrated</p>
                        <p className="text-xs text-gray-600">Drink at least 8 glasses of water daily to keep your body energized.</p>
                        </div>

                        <div className="bg-white/70 rounded-lg p-3 shadow">
                        <p className="text-sm font-semibold text-gray-800">🥗 Eat Balanced Meals</p>
                        <p className="text-xs text-gray-600">Include more fruits, vegetables, and whole grains in your diet.</p>
                        </div>

                        <div className="bg-white/70 rounded-lg p-3 shadow">
                        <p className="text-sm font-semibold text-gray-800">🛌 Get Enough Sleep</p>
                        <p className="text-xs text-gray-600">Aim for 7–8 hours of quality sleep every night to recharge your body.</p>
                        </div>

                        <div className="bg-white/70 rounded-lg p-3 shadow">
                        <p className="text-sm font-semibold text-gray-800">🏃‍♂️ Stay Active</p>
                        <p className="text-xs text-gray-600">Do at least 20 minutes of light exercise daily to boost your immunity.</p>
                        </div>
                    </div>
                    <div className="bg-[rgba(241,252,252,0.8)] backdrop-blur-xl rounded-2xl shadow-xl p-6 mb-8 border border-white/50">
                        <div className="flex justify-end">
                            <Link 
                                to="/book-appointment" 
                                className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white py-3 px-6 rounded-xl font-medium flex items-center transition-all duration-300 transform hover:scale-105 shadow-lg"
                            >
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                </svg>
                                Book New Appointment
                            </Link>
                        </div>
                    </div>

                    {error && (
                        <div className="bg-red-100 p-4 rounded-xl border border-red-200 mb-8 shadow-sm">
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <svg className="h-5 w-5 text-red-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div className="ml-3">
                                    <h3 className="text-sm font-medium text-red-800">Error</h3>
                                    <p className="text-sm text-red-700 mt-1">{error}</p>
                                </div>
                            </div>
                        </div>
                    )}
                    
                    </div>

                {/* Action Message */}
                {actionMessage.text && (
                    <div className={`mb-6 p-4 rounded-lg ${actionMessage.type === 'success' ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-red-100 text-red-800 border border-red-200'} shadow-sm`}>
                        {actionMessage.text}
                    </div>
                )}

                {/* Main content positioned at right */}
                <div className="ml-auto" style={{ width: 'calc(100% - 22rem)' }}>
                    

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-[rgba(254,246,142,0.8)] backdrop-blur-xl rounded-xl shadow-lg p-6 border border-white/50">
                            <div className="flex items-center">
                                <div className="rounded-full bg-blue-100 p-3 mr-4">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Upcoming Appointments</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {appointments.filter(appt => new Date(`${appt.appointmentDate}T${appt.appointmentTime}`) > new Date()).length}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[rgba(134,242,119,0.8)] backdrop-blur-xl rounded-xl shadow-lg p-6 border border-white/50">
                            <div className="flex items-center">
                                <div className="rounded-full bg-green-100 p-3 mr-4">
                                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Completed Visits</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {appointments.filter(appt => new Date(`${appt.appointmentDate}T${appt.appointmentTime}`) < new Date()).length}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[rgba(105,95,245,0.8)] backdrop-blur-xl rounded-xl shadow-lg p-6 border border-white/50">
                            <div className="flex items-center">
                                <div className="rounded-full bg-purple-100 p-3 mr-4">
                                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Doctors Visited</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {[...new Set(appointments.map(appt => appt.doctorName))].length}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#ffff] backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden border border-white/50">
                        <div className="border-b border-gray-200">
                            <nav className="flex -mb-px">
                                <button
                                    onClick={() => setActiveTab('upcoming')}
                                    className={`ml-4 py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'upcoming' ? 'border-blue-500 text-blue-600 bg-[#a9a9a92b]' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                                >
                                    Upcoming Appointments
                                </button>
                                <button
                                    onClick={() => setActiveTab('past')}
                                    className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'past' ? 'border-blue-500 text-blue-600 bg-[#a9a9a92b]' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                                >
                                    Past Appointments
                                </button>
                            </nav>
                        </div>

                        <div className="p-6 bg-[#ebf2ff]">
                            {filteredAppointments.length === 0 ? (
                                <div className="text-center py-12">
                                    <svg className="h-16 w-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                    </svg>
                                    <h3 className="mt-4 text-lg font-medium text-gray-900">No {activeTab} appointments</h3>
                                    <p className="mt-2 text-sm text-gray-500">
                                        {activeTab === 'upcoming' 
                                            ? "You don't have any upcoming appointments scheduled." 
                                            : "You don't have any past appointments yet."}
                                    </p>
                                    {activeTab === 'upcoming' && (
                                        <div className="mt-6">
                                            <Link 
                                                to="/book-appointment" 
                                                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-xl shadow-sm text-white bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 transition-all duration-300 transform hover:scale-105"
                                            >
                                                Book Your First Appointment
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <ul className="divide-y divide-gray-200">
                                    {filteredAppointments.map((appt) => {
                                        const appointmentDate = new Date(`${appt.appointmentDate}T${appt.appointmentTime}`);
                                        const isUpcoming = appointmentDate > new Date();
                                        
                                        return (
                                            <li key={appt.id} className="py-5 hover:bg-gray-50/50 transition-all duration-200 rounded-lg px-3">
                                                <div className="flex flex-col md:flex-row md:items-center justify-between">
                                                    <div className="flex items-start">
                                                        <div className={`flex-shrink-0 rounded-xl p-3 ${isUpcoming ? 'bg-blue-100' : 'bg-gray-100'}`}>
                                                            <svg className={`w-6 h-6 ${isUpcoming ? 'text-blue-600' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                                            </svg>
                                                        </div>
                                                        <div className="ml-4">
                                                            <h3 className="text-lg font-medium text-gray-900">
                                                                {appt.doctorName || 'Doctor'} - {appt.specialization || 'General'}
                                                            </h3>
                                                            <p className="text-sm text-gray-500 mt-1">
                                                                {formatDate(appt.appointmentDate)} at {formatTime(appt.appointmentTime)}
                                                            </p>
                                                            <p className="text-sm text-gray-500">
                                                                {appt.clinic || 'Medical Center'}
                                                            </p>
                                                            {appt.reason && (
                                                                <p className="text-sm text-gray-700 mt-2">
                                                                    Reason: {appt.reason}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="mt-4 md:mt-0 flex space-x-3">
                                                        {isUpcoming && (
                                                            <button className="px-4 py-2 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-300 transform hover:scale-105">
                                                                Reschedule
                                                            </button>
                                                        )}
                                                        <button 
                                                            onClick={() => handleViewDetails(appt)}
                                                            className="px-4 py-2 border border-transparent rounded-xl text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 transition-all duration-300 transform hover:scale-105 shadow-md"
                                                        >
                                                            View Details
                                                        </button>
                                                    </div>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-[#ebf2ff] backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-white/50">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                            <div className="grid grid-cols-2  gap-4">
                                <Link to="/find-doctors" className="flex flex-col items-center justify-center p-4 border shadow-lg border-gray-200 rounded-xl hover:bg-gray-50/50 transition-all duration-300 transform hover:scale-105">
                                    <div className="rounded-full bg-blue-100 p-3 mb-2">
                                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                                        </svg>
                                    </div>
                                    <span className="text-sm font-medium text-gray-700">Find Doctors</span>
                                </Link>
                                <Link to="/medical-records" className="flex flex-col shadow-lg items-center justify-center p-4 border border-gray-200 rounded-xl hover:bg-gray-50/50 transition-all duration-300 transform hover:scale-105">
                                    <div className="rounded-full bg-green-100 p-3 mb-2">
                                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                        </svg>
                                    </div>
                                    <span className="text-sm font-medium text-gray-700">Medical Records</span>
                                </Link>
                                <Link to="/prescriptions" className="flex flex-col shadow-lg items-center justify-center p-4 border border-gray-200 rounded-xl hover:bg-gray-50/50 transition-all duration-300 transform hover:scale-105">
                                    <div className="rounded-full bg-purple-100 p-3 mb-2">
                                        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                        </svg>
                                    </div>
                                    <span className="text-sm font-medium text-gray-700">Prescriptions</span>
                                </Link>
                                <Link to="/billing" className="flex flex-col shadow-lg items-center justify-center p-4 border border-gray-200 rounded-xl hover:bg-gray-50/50 transition-all duration-300 transform hover:scale-105">
                                    <div className="rounded-full bg-yellow-100  p-3 mb-2">
                                        <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                    </div>
                                    <span className="text-sm font-medium text-gray-700">Billing</span>
                                </Link>
                            </div>
                        </div>

                        <div className="bg-[#ebf2ff] backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-white/50">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Health Updates</h3>
                            <div className="space-y-4">
                                <div className="flex items-start p-3 rounded-xl hover:bg-gray-50/50 transition-all duration-200">
                                    <div className="flex-shrink-0">
                                        <div className="h-10 w-10 rounded-full bg-teal-100 flex items-center justify-center">
                                            <svg className="h-5 w-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h4 className="text-sm font-medium text-gray-900">Last check-up completed</h4>
                                        <p className="text-sm text-gray-500">3 days ago with Dr. Smith</p>
                                    </div>
                                </div>
                                <div className="flex items-start p-3 rounded-xl hover:bg-gray-50/50 transition-all duration-200">
                                    <div className="flex-shrink-0">
                                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                            <svg className="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h4 className="text-sm font-medium text-gray-900">New test results available</h4>
                                        <p className="text-sm text-gray-500">Blood work from last week is ready</p>
                                    </div>
                                </div>
                                <div className="flex items-start p-3 rounded-xl hover:bg-gray-50/50 transition-all duration-200">
                                    <div className="flex-shrink-0">
                                        <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                                            <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h4 className="text-sm font-medium text-gray-900">Vaccination reminder</h4>
                                        <p className="text-sm text-gray-500">Annual flu shot due in 2 months</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Appointment Details Modal */}
                {showModal && selectedAppointment && (
                    <div className="fixed inset-0 z-50 overflow-y-auto">
                        <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
                                <div className="absolute inset-0 bg-gray-500 opacity-75" onClick={handleCloseModal}></div>
                            </div>

                            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                            <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border border-white/50 backdrop-blur-xl">
                                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                    <div className="sm:flex sm:items-start">
                                        <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 sm:mx-0 sm:h-10 sm:w-10">
                                            <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                            </svg>
                                        </div>
                                        <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                                            <h3 className="text-lg leading-6 font-medium text-gray-900">
                                                Appointment Details
                                            </h3>
                                            <div className="mt-4 space-y-3">
                                                <div className="flex justify-between">
                                                    <span className="text-sm font-medium text-gray-500">Date:</span>
                                                    <span className="text-sm text-gray-900">{formatDate(selectedAppointment.appointmentDate)}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-sm font-medium text-gray-500">Time:</span>
                                                    <span className="text-sm text-gray-900">{formatTime(selectedAppointment.appointmentTime)}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-sm font-medium text-gray-500">Doctor:</span>
                                                    <span className="text-sm text-gray-900">{selectedAppointment.doctorName}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-sm font-medium text-gray-500">Specialization:</span>
                                                    <span className="text-sm text-gray-900">{selectedAppointment.specialization}</span>
                                                </div>
                                                {selectedAppointment.reason && (
                                                    <div className="flex justify-between">
                                                        <span className="text-sm font-medium text-gray-500">Reason:</span>
                                                        <span className="text-sm text-gray-900">{selectedAppointment.reason}</span>
                                                    </div>
                                                )}
                                                {selectedAppointment.notes && (
                                                    <div className="flex justify-between">
                                                        <span className="text-sm font-medium text-gray-500">Notes:</span>
                                                        <span className="text-sm text-gray-900">{selectedAppointment.notes}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                                    {new Date(`${selectedAppointment.appointmentDate}T${selectedAppointment.appointmentTime}`) > new Date() && (
                                        <button
                                            type="button"
                                            className="w-full inline-flex justify-center rounded-xl border border-transparent shadow-sm px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-base font-medium text-white hover:from-red-700 hover:to-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm transition-all duration-300 transform hover:scale-105"
                                            onClick={handleCancelAppointment}
                                        >
                                            Cancel Appointment
                                        </button>
                                    )}
                                    <button
                                        type="button"
                                        className="mt-3 w-full inline-flex justify-center rounded-xl border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-all duration-300 transform hover:scale-105"
                                        onClick={handleCloseModal}
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PatientDashboard;