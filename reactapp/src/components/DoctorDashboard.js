/* eslint-disable no-undef */
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const DoctorDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
    const [availability, setAvailability] = useState({
        monday: { start: '09:00', end: '17:00', available: true },
        tuesday: { start: '09:00', end: '17:00', available: true },
        wednesday: { start: '09:00', end: '17:00', available: true },
        thursday: { start: '09:00', end: '17:00', available: true },
        friday: { start: '09:00', end: '17:00', available: true },
        saturday: { start: '09:00', end: '12:00', available: false },
        sunday: { start: '00:00', end: '00:00', available: false }
    });
    
    const handleDelete = async (id) => {
        await axios
            .delete(`http://localhost:8080/api/appointments/${id}`)
            .then(() => {
                toast.success("Appointment rejected ❌", {
                    position: "top-right",
                    autoClose: 3000,
                });
                setAppointments(appointments.filter(appt => appt.id !== id));
            })
            .catch((err) => {
                console.error(err.message);
                toast.error("Error rejecting appointment", {
                    position: "top-right",
                    autoClose: 3000,
                });
            });
    };

    const handleAccept = async (id) => {
        // try {
            // await axios.put(`http://localhost:8080/api/appointments/${id}/status`, {
            //     status: 'accepted'
            // });
            toast.success("Appointment accepted ✅", {
                position: "top-right",
                autoClose: 3000,
            });
            setAppointments(appointments.map(appt => 
                appt.id === id ? { ...appt, status: 'accepted' } : appt
            )); 
        // } catch (err) {
        //     console.error(err.message);
        //     toast.error("Error accepting appointment ❌", {
        //         position: "top-right",
        //         autoClose: 3000,
        //     });
        // }
    };

    const handleSaveAvailability = async () => {
        try {
            toast.success("Availability saved successfully 📅", {
                position: "top-right",
                autoClose: 3000,
            });
            setShowAvailabilityModal(false);
        } catch (err) {
            console.error(err.message);
            toast.error("Error saving availability ❌", {
                position: "top-right",
                autoClose: 3000,
            });
        }
    };

    useEffect(() => {
        const token = localStorage.getItem("token");
        const decodedToken = jwtDecode(token);
        axios
            .get(`http://localhost:8080/api/doctors/me/${decodedToken.email}`)
            .then((res) => {
                console.log(res.data);
                setAppointments(res.data.appointments || []);
                setLoading(false);
            }) 
            .catch((err) => {
                console.error(err.message);
                setLoading(false);
            });
    }, []);

    const formatDate = (dateString) => {
        if (!dateString) return "Date not specified";
        try {
            const options = { year: 'numeric', month: 'short', day: 'numeric' };
            return new Date(dateString).toLocaleDateString(undefined, options);
        } catch (error) {
            return "Invalid date";
        }
    };

    const formatTime = (timeString) => {
        if (!timeString) return "Time not specified";
        try {
            let hours, minutes;
            if (timeString.includes(':')) {
                [hours, minutes] = timeString.split(':');
            } else if (timeString.length === 4) {
                hours = timeString.substring(0, 2);
                minutes = timeString.substring(2, 4);
            } else {
                return timeString; 
            }
            const hour = parseInt(hours, 10);
            if (isNaN(hour)) return timeString;
            return `${hour > 12 ? hour - 12 : hour}:${minutes} ${hour >= 12 ? 'PM' : 'AM'}`;
        } catch (error) {
            return timeString; 
        }
    };

    const toggleDayAvailability = (day) => {
        setAvailability(prev => ({
            ...prev,
            [day]: {
                ...prev[day],
                available: !prev[day].available
            }
        }));
    };

    const updateTime = (day, field, value) => {
        setAvailability(prev => ({
            ...prev,
            [day]: {
                ...prev[day],
                [field]: value
            }
        }));
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-r from-blue-100 via-blue-200 to-blue-300 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-r from-blue-50 via-blue-100 to-blue-200 p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 md:mb-0">Doctor Dashboard</h1>
                    <button 
                        onClick={() => setShowAvailabilityModal(true)}
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200 flex items-center self-start"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        Manage Availability
                    </button>
                </div>

                <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-blue-100">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4">
                        <h2 className="text-xl font-semibold text-white">Appointment Requests</h2>
                    </div>
                    
                    <div className="p-6 bg-gradient-to-br from-white via-blue-50 to-blue-100">
                        {appointments.length === 0 ? (
                            <div className="text-center py-8">
                                <svg className="mx-auto h-12 w-12 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                                </svg>
                                <h3 className="mt-2 text-sm font-medium text-gray-900">No appointments</h3>
                                <p className="mt-1 text-sm text-gray-500">You don't have any appointment requests yet.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                {appointments.map((appt) => (
                                    <div key={appt.id} className="border border-blue-200 rounded-xl p-5 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-blue-50 flex flex-col">
                                        {/* Status Badge */}
                                        <div className="self-end mb-3">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${appt.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : appt.status === 'accepted' ? 'bg-green-100 text-green-800 capitalize' : 'bg-red-100 text-red-800'}`}>
                                                {appt.status || "unknown"}
                                            </span>
                                        </div>
                                        
                                        {/* Patient Info */}
                                        <div className="flex items-center mb-4">
                                            <div className="bg-blue-100  rounded-full p-3 mr-3">
                                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                                </svg>
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900 text-lg">{appt.pname || "Unknown Patient"}</h3>
                                                <p className="text-sm text-gray-600">Patient</p>
                                            </div>
                                        </div>
                                        
                                        {/* Appointment Details */}
                                        <div className="space-y-3 mb-5">
                                            <div className="flex items-center text-sm text-gray-600">
                                                <svg className="flex-shrink-0 mr-2 h-4 w-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                                </svg>
                                                <span>{formatDate(appt.date)}</span>
                                            </div>
                                            <div className="flex items-center text-sm text-gray-600">
                                                <svg className="flex-shrink-0 mr-2 h-4 w-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                </svg>
                                                <span>{formatTime(appt.time)}</span>
                                            </div>
                                        </div>
                                        
                                        {/* Action Buttons */}
                                        <div className="mt-auto pt-4 border-t border-blue-100 flex space-x-2">
                                            <button 
                                                onClick={() => handleAccept(appt.id)}
                                                className="flex-1 px-4 py-2 text-sm font-medium rounded-lg shadow-sm text-white bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 transition-colors"
                                            >
                                                Accept
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(appt.id)}
                                                className="flex-1 px-4 py-2 text-sm font-medium rounded-lg shadow-sm text-white bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 transition-colors"
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {showAvailabilityModal && (
                    <div className="fixed inset-0 z-50 overflow-y-auto">
                        <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 opacity-75" onClick={() => setShowAvailabilityModal(false)}></div>
                            </div>
                            <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
                            <div className="inline-block align-bottom bg-gradient-to-br from-white via-blue-50 to-blue-100 rounded-lg text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
                                <div className="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                    <div className="sm:flex sm:items-start">
                                        <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 sm:mx-0 sm:h-10 sm:w-10">
                                            <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                            </svg>
                                        </div>
                                        <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                                            <h3 className="text-lg leading-6 font-semibold text-gray-900">Manage Your Availability</h3>
                                            <div className="mt-4">
                                                <p className="text-sm text-gray-600 mb-4">
                                                    Set your weekly working hours. Patients will only be able to book appointments during these available times.
                                                </p>
                                                <div className="space-y-4">
                                                    {Object.entries(availability).map(([day, schedule]) => (
                                                        <div key={day} className="flex items-center justify-between p-3 border border-blue-200 rounded-lg bg-gradient-to-r from-white to-blue-50">
                                                            <div className="flex items-center">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={schedule.available}
                                                                    onChange={() => toggleDayAvailability(day)}
                                                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                                />
                                                                <label className="ml-3 min-w-[100px] block text-sm font-medium text-gray-700 capitalize">
                                                                    {day}
                                                                </label>
                                                            </div>
                                                            {schedule.available ? (
                                                                <div className="flex items-center space-x-2">
                                                                    <input
                                                                        type="time"
                                                                        value={schedule.start}
                                                                        onChange={(e) => updateTime(day, 'start', e.target.value)}
                                                                        className="border border-gray-300 rounded-md px-3 py-1 text-sm"
                                                                    />
                                                                    <span className="text-sm text-gray-500">to</span>
                                                                    <input
                                                                        type="time"
                                                                        value={schedule.end}
                                                                        onChange={(e) => updateTime(day, 'end', e.target.value)}
                                                                        className="border border-gray-300 rounded-md px-3 py-1 text-sm"
                                                                    />
                                                                </div>
                                                            ) : (
                                                                <span className="text-sm text-gray-400">Not available</span>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gradient-to-r from-gray-100 to-gray-200 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                                    <button
                                        type="button"
                                        className="w-full inline-flex justify-center rounded-md shadow-sm px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-base font-medium text-white hover:from-blue-700 hover:to-indigo-700 sm:ml-3 sm:w-auto sm:text-sm"
                                        onClick={handleSaveAvailability}
                                    >
                                        Save Availability
                                    </button>
                                    <button
                                        type="button"
                                        className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-gradient-to-r from-white to-gray-100 text-base font-medium text-gray-700 hover:bg-gray-50 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                                        onClick={() => setShowAvailabilityModal(false)}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <ToastContainer />
        </div>
    );
};

export default DoctorDashboard;