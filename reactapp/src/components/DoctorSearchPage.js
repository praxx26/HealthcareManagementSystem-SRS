import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DoctorSearchPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [specialization, setSpecialization] = useState('');
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/doctors');
            setDoctors(response.data);
            setLoading(false);
        } catch (err) {
            setError(`Error fetching doctors: ${err.response?.data || err.message}`);
            setLoading(false);
        }
    };

    const handleViewProfile = (doctor) => {
        setSelectedDoctor(doctor);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedDoctor(null);
    };

    const filteredDoctors = doctors.filter(
        (doctor) =>
            doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
            (specialization === '' || doctor.specialization === specialization)
    );

    const specializations = [...new Set(doctors.map(doctor => doctor.specialization))];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 py-8 px-4">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-bold text-teal-800 mb-3">Find Your Perfect Doctor</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Search from our network of experienced medical professionals to find the right specialist for your needs.
                    </p>
                </div>
       
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-10 border border-teal-100">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2">
                            <label htmlFor="search" className="block text-sm font-medium text-emerald-700 mb-1">
                                Search by Name
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-emerald-700" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <input
                                    id="search"
                                    type="text"
                                    placeholder="Search by doctor name"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10 p-3 outline-none rounded-xl w-full transition bg-blue-50"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="specialization" className="block text-sm font-medium text-emerald-700 mb-1">
                                Filter by Specialty
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-emerald-700" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <select
                                    id="specialization"
                                    value={specialization}
                                    onChange={(e) => setSpecialization(e.target.value)}
                                    className="pl-10 p-3 rounded-xl w-full outline-none appearance-none transition bg-blue-50"
                                >
                                    <option value="">All Specializations</option>
                                    {specializations.map((spec) => (
                                        <option key={spec} value={spec}>{spec}</option>
                                    ))}
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-teal-700">
                                    <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
                    </div>
                ) : error ? (
                    <div className="bg-red-50 p-4 rounded-xl border border-red-200 mb-8">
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
                ) : (
                    <>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-semibold text-teal-800">
                                Available Doctors {filteredDoctors.length > 0 && <span className="text-teal-600">({filteredDoctors.length})</span>}
                            </h3>
                            <p className="text-sm text-teal-600">
                                {filteredDoctors.length === 0 ? 'No doctors found' : 'Browse our medical specialists'}
                            </p>
                        </div>

                        {filteredDoctors.length === 0 ? (
                            <div className="bg-white rounded-2xl shadow-md p-8 text-center">
                                <svg className="h-16 w-16 mx-auto text-teal-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <h3 className="mt-4 text-lg font-medium text-teal-900">No doctors match your search</h3>
                                <p className="mt-2 text-sm text-teal-500">Try adjusting your search filters to find what you're looking for.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredDoctors.map((doctor) => (
                                    <div key={doctor.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-teal-100 transform hover:-translate-y-1">
                                        <div className="p-6">
                                            <div className="flex items-start">
                                                <div className="flex-shrink-0">
                                                    <div className="h-16 w-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                                                        {doctor.image || doctor.name.charAt(0)}
                                                    </div>
                                                </div>
                                                <div className="ml-4">
                                                    <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
                                                    <p className="text-sm text-teal-600 font-medium">{doctor.specialization}</p>
                                                    <div className="flex items-center mt-1">
                                                        <svg className="h-4 w-4 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                        </svg>
                                                        <span className="ml-1 text-sm text-gray-600">{doctor.rating || '4.5'}</span>
                                                        <span className="mx-2 text-gray-300">•</span>
                                                        <span className="text-xs bg-teal-100 text-teal-800 px-2 py-1 rounded-full">
                                                            {doctor.experience || '5+'} yrs exp
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="mt-4 border-t border-gray-100 pt-4">
                                                <div className="flex items-center text-sm text-gray-600 mb-2">
                                                    <svg className="h-4 w-4 mr-2 text-teal-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                                    </svg>
                                                    <span>{doctor.clinic || 'City Medical Center'}</span>
                                                </div>
                                                {doctor.experience && (
                                                    <div className="flex items-center text-sm text-gray-600 mb-2">
                                                        <svg className="h-4 w-4 mr-2 text-teal-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                        <span>{doctor.experience} years of experience</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="mt-6 flex space-x-3">
                                                <button 
                                                    onClick={() => handleViewProfile(doctor)}
                                                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-xl text-sm font-medium transition-all shadow-md hover:shadow-lg"
                                                >
                                                    View Profile
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Doctor Profile Modal */}
            {showModal && selectedDoctor && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
                            <div className="absolute inset-0 bg-gray-800 bg-opacity-75" onClick={closeModal}></div>
                        </div>

                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                        <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
                            <div className="bg-gradient-to-br from-teal-500 to-blue-600 p-1">
                                <div className="bg-white rounded-t-2xl p-6">
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0">
                                            <div className="h-24 w-24 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                                                {selectedDoctor.image || selectedDoctor.name.charAt(0)}
                                            </div>
                                        </div>
                                        <div className="ml-6 flex-1">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="text-2xl font-bold text-gray-900">
                                                        {selectedDoctor.name}
                                                    </h3>
                                                    <p className="text-lg text-teal-600 font-medium mt-1">
                                                        {selectedDoctor.specialization}
                                                    </p>
                                                    <div className="flex items-center mt-2">
                                                        <div className="flex items-center">
                                                            <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                            </svg>
                                                            <span className="ml-1 text-sm font-medium text-gray-600">{selectedDoctor.rating || '4.5'}</span>
                                                        </div>
                                                        <span className="mx-3 text-gray-300">•</span>
                                                        <span className="text-sm bg-teal-100 text-teal-800 px-2 py-1 rounded-full font-medium">
                                                            {selectedDoctor.experience || '10+'} years experience
                                                        </span>
                                                    </div>
                                                </div>
                                                <button
                                                    type="button"
                                                    className="bg-white rounded-full p-2 hover:bg-gray-100 focus:outline-none shadow-sm"
                                                    onClick={closeModal}
                                                >
                                                    <svg className="h-6 w-6 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white px-6 pb-6">
                                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                                        <h4 className="text-sm font-medium text-blue-800 uppercase tracking-wide mb-3 flex items-center">
                                            <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                            Contact Information
                                        </h4>
                                        <div className="mt-2 space-y-3">
                                            <div className="flex items-center text-sm text-gray-700">
                                                <svg className="h-5 w-5 mr-3 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                </svg>
                                                <span>{selectedDoctor.phone || '+1 (555) 123-4567'}</span>
                                            </div>
                                            <div className="flex items-center text-sm text-gray-700">
                                                <svg className="h-5 w-5 mr-3 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                                <span>{selectedDoctor.email || 'doctor@example.com'}</span>
                                            </div>
                                            <div className="flex items-start text-sm text-gray-700">
                                                <svg className="h-5 w-5 mr-3 text-blue-500 mt-0.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                                <span>{selectedDoctor.address || '123 Medical Center Dr, Health City'}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-teal-50 p-5 rounded-2xl border border-teal-100">
                                        <h4 className="text-sm font-medium text-teal-800 uppercase tracking-wide mb-3 flex items-center">
                                            <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 010 4v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2a2 2 0 010-4V6" />
                                            </svg>
                                            Professional Details
                                        </h4>
                                        <div className="mt-2 space-y-3">
                                            <div className="flex justify-between text-sm text-gray-700">
                                                <span className="font-medium">Experience:</span>
                                                <span className="text-teal-700 font-semibold">{selectedDoctor.experience || '10+ years'}</span>
                                            </div>
                                            <div className="flex justify-between text-sm text-gray-700">
                                                <span className="font-medium">Education:</span>
                                                <span className="text-teal-700 font-semibold">{selectedDoctor.education || 'MD, Medical University'}</span>
                                            </div>
                                            <div className="flex justify-between text-sm text-gray-700">
                                                <span className="font-medium">Languages:</span>
                                                <span className="text-teal-700 font-semibold">{selectedDoctor.languages || 'English, Spanish'}</span>
                                            </div>
                                            <div className="flex justify-between text-sm text-gray-700">
                                                <span className="font-medium">Patients:</span>
                                                <span className="text-teal-700 font-semibold">{selectedDoctor.patients || '1500+'}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 bg-gray-50 p-5 rounded-2xl border border-gray-100">
                                    <h4 className="text-sm font-medium text-gray-800 uppercase tracking-wide mb-3 flex items-center">
                                        <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        About Dr. {selectedDoctor.name.split(' ')[0]}
                                    </h4>
                                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                                        {selectedDoctor.bio || `Dr. ${selectedDoctor.name} is a board-certified ${selectedDoctor.specialization} with extensive experience in treating a wide range of conditions. Known for a patient-centered approach, Dr. ${selectedDoctor.name.split(' ')[0]} believes in providing comprehensive care with compassion and expertise.`}
                                    </p>
                                </div>

                                <div className="mt-6 bg-white p-5 rounded-2xl border border-gray-200">
                                    <h4 className="text-sm font-medium text-gray-800 uppercase tracking-wide mb-3 flex items-center">
                                        <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Availability
                                    </h4>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                        <div className="text-center p-3 bg-green-50 rounded-xl border border-green-100">
                                            <div className="text-sm text-green-800 font-medium">Mon - Fri</div>
                                            <div className="text-xs text-gray-600 mt-1">9:00 AM - 5:00 PM</div>
                                        </div>
                                        <div className="text-center p-3 bg-yellow-50 rounded-xl border border-yellow-100">
                                            <div className="text-sm text-yellow-800 font-medium">Saturday</div>
                                            <div className="text-xs text-gray-600 mt-1">10:00 AM - 2:00 PM</div>
                                        </div>
                                        <div className="text-center p-3 bg-red-50 rounded-xl border border-red-100">
                                            <div className="text-sm text-red-800 font-medium">Sunday</div>
                                            <div className="text-xs text-gray-600 mt-1">Closed</div>
                                        </div>
                                        <div className="text-center p-3 bg-blue-50 rounded-xl border border-blue-100">
                                            <div className="text-sm text-blue-800 font-medium">Emergency</div>
                                            <div className="text-xs text-gray-600 mt-1">24/7 On Call</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-6 py-4 rounded-b-2xl border-t border-gray-200 flex justify-end">
                                <button
                                    type="button"
                                    className="bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white py-2 px-6 rounded-xl text-sm font-medium transition-all shadow-md hover:shadow-lg"
                                    onClick={closeModal}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DoctorSearchPage;