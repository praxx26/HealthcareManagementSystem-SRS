import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const AppointmentBookingForm = () => {
    const [formData, setFormData] = useState({
        doctorId: '',
        date: '',
        time: '',
        reason: ''
    });
    const [doctors, setDoctors] = useState([]);
    const [filteredDoctors, setFilteredDoctors] = useState([]);
    const [patient, setPatient] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [specializationFilter, setSpecializationFilter] = useState('');
    const [availableSlots, setAvailableSlots] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const navigate = useNavigate();

    const specializations = [...new Set(doctors.map(doctor => doctor.specialization))];

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const response = await axios.get('http://localhost:8080/api/doctors');
                setDoctors(response.data);
                setFilteredDoctors(response.data);
            } catch (err) {
                setError(`Error fetching doctors: ${err.response?.data || err.message}`);
            }
        };

        const fetchPatient = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    throw new Error('No token found');
                }
                const decodedToken = jwtDecode(token);
                const response = await axios.get(`http://localhost:8080/api/patients/me/${decodedToken.email}`);
                setPatient(response.data);
            } catch (err) {
                setError(`Error fetching patient: ${err.response?.data || err.message}`);
            }
        };

        fetchDoctors();
        fetchPatient();
    }, []);

 
    useEffect(() => {
        if (specializationFilter) {
            setFilteredDoctors(doctors.filter(doctor => doctor.specialization === specializationFilter));
        } else {
            setFilteredDoctors(doctors);
        }
    }, [specializationFilter, doctors]);

   
    useEffect(() => {
        if (formData.date && formData.doctorId) {
            generateTimeSlots();
        }
    }, [formData.date, formData.doctorId]);

    const generateTimeSlots = () => {
       
        const slots = [];
        const startHour = 9; 
        const endHour = 17;
        
        for (let hour = startHour; hour < endHour; hour++) {
            slots.push(`${hour < 10 ? '0' + hour : hour}:00:00`);
        }
        
        setAvailableSlots(slots);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (name === 'doctorId') {
            const doctor = doctors.find(doc => doc.id === parseInt(value));
            setSelectedDoctor(doctor);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        if (!patient) {
            setError('Patient data not loaded');
            setLoading(false);
            return;
        }

        if (!formData.doctorId) {
            setError('Please select a doctor');
            setLoading(false);
            return;
        }

        const payload = {
            doctorId: parseInt(formData.doctorId),
            patientId: patient.id,
            appointmentDate: formData.date,
            appointmentTime: formData.time,
            reason: formData.reason
        };

        try {
            await axios.post('http://localhost:8080/api/appointments', payload);
            alert('Appointment booked successfully!');
            navigate('/patient-dashboard');
        } catch (err) {
            setError(`Error booking appointment: ${err.response?.data?.message || err.message}`);
            console.error('Booking error:', err.response || err);
        } finally {
            setLoading(false);
        }
    };

    const today = new Date();
    const maxDate = new Date();
    maxDate.setMonth(today.getMonth() + 3);

    const formatDateForInput = (date) => {
        return date.toISOString().split('T')[0];
    };

    const formatTimeForDisplay = (time) => {
        const [hours, minutes] = time.split(':');
        const hour = parseInt(hours, 10);
        return hour > 12 ? `${hour - 12}:${minutes} PM` : `${hour}:${minutes} AM`;
    };

    return (
        <div className="fit-screen bg-[#5d617a]">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center mb-8">
                    <h2 className="text-2xl mt-2 font-bold text-gray-200">Book an Appointment</h2>
                    <p className="text-gray-300 mt-2">Schedule your visit with one of our healthcare professionals</p>
                </div>

                {error && (
                    <div className="bg-[#edc3f4] p-4 rounded-lg border border-red-200 mb-6">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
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

                <div className="bg-[#bab4fa] rounded-xl shadow-lg overflow-hidden">
                    <div className="md:flex">
                        <div className="md:w-2/5  p-6">
                            <h3 className="text-lg font-semibold text-teal-800 mb-4">Doctor Information</h3>
                            
                            {selectedDoctor ? (
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="h-16 w-16 rounded-full bg-teal-100 flex items-center justify-center text-2xl">
                                            {selectedDoctor.image || '👨‍⚕️'}
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h4 className="text-lg font-medium text-gray-900">{selectedDoctor.name}</h4>
                                        <p className="text-sm text-teal-600">{selectedDoctor.specialization}</p>
                                        <p className="text-sm text-gray-600 mt-1">{selectedDoctor.clinic}</p>
                                        {selectedDoctor.experience && (
                                            <p className="text-sm text-gray-600">{selectedDoctor.experience} of experience</p>
                                        )}
                                        {selectedDoctor.rating && (
                                            <div className="flex items-center mt-1">
                                                <svg className="h-4 w-4 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                                <span className="ml-1 text-sm text-gray-600">{selectedDoctor.rating}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <svg className="h-12 w-12 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                    </svg>
                                    <p className="mt-2 text-sm text-gray-600">Select a doctor to view details</p>
                                </div>
                            )}
                        </div>

                        <div className="md:w-3/5 p-6">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Specialty</label>
                                    <select
                                        value={specializationFilter}
                                        onChange={(e) => setSpecializationFilter(e.target.value)}
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
                                    >
                                        <option value="">All Specialties</option>
                                        {specializations.map((spec) => (
                                            <option key={spec} value={spec}>{spec}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Doctor</label>
                                    <select
                                        name="doctorId"
                                        value={formData.doctorId}
                                        onChange={handleInputChange}
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
                                        required
                                    >
                                        <option value="">Choose a Doctor</option>
                                        {filteredDoctors.map((doctor) => (
                                            <option key={doctor.id} value={doctor.id}>
                                                {doctor.name} - {doctor.specialization}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Appointment Date</label>
                                        <input
                                            type="date"
                                            name="date"
                                            value={formData.date}
                                            onChange={handleInputChange}
                                            min={formatDateForInput(today)}
                                            max={formatDateForInput(maxDate)}
                                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
                                            required
                                        />
                                        <p className="text-xs text-gray-500 mt-1">Select a date between today and {formatDateForInput(maxDate)}</p>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Appointment Time</label>
                                        <select
                                            name="time"
                                            value={formData.time}
                                            onChange={handleInputChange}
                                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
                                            required
                                            disabled={!formData.date || !formData.doctorId}
                                        >
                                            <option value="">Select Time</option>
                                            {availableSlots.map((slot) => (
                                                <option key={slot} value={slot}>
                                                    {formatTimeForDisplay(slot)}
                                                </option>
                                            ))}
                                        </select>
                                        {(!formData.date || !formData.doctorId) && (
                                            <p className="text-xs text-gray-500 mt-1">Select a doctor and date to see available times</p>
                                        )}
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Visit</label>
                                    <textarea
                                        name="reason"
                                        value={formData.reason}
                                        onChange={handleInputChange}
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
                                        required
                                        minLength={10}
                                        maxLength={200}
                                        rows={3}
                                        placeholder="Please describe the reason for your appointment"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">{formData.reason.length}/200 characters</p>
                                </div>

                                <div className="flex space-x-4">
                                    <button
                                        type="button"
                                        onClick={() => navigate('/patient-dashboard')}
                                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 px-4 rounded-lg font-medium transition"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-3 px-4 rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {loading ? (
                                            <div className="flex items-center justify-center">
                                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                                Booking...
                                            </div>
                                        ) : (
                                            'Book Appointment'
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 mt-6 ">
                    <h3 className="text-lg font-semibold text-teal-800 mb-4">Need Help?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex items-start">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <svg className="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                </svg>
                            </div>
                            <div className="ml-3">
                                <h4 className="text-sm font-medium text-gray-900">Call Support</h4>
                                <p className="text-sm text-gray-500">(555) 123-4567</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                                <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <div className="ml-3">
                                <h4 className="text-sm font-medium text-gray-900">Email Us</h4>
                                <p className="text-sm text-gray-500">support@healthcare.com</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                                <svg className="h-5 w-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <div className="ml-3">
                                <h4 className="text-sm font-medium text-gray-900">Office Hours</h4>
                                <p className="text-sm text-gray-500">Mon-Fri: 8am-6pm</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AppointmentBookingForm;