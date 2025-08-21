import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Select from "react-select";
import { motion } from 'framer-motion';

const RegisterPage = () => {
    const [role, setRole] = useState('patient');
    const [form, setForm] = useState({
        name: '',
        email: '',
        phoneNumber: '',
        specialization: '',
        dateOfBirth: '',
        password: ''
    });

    const specializations = [
        "Allergist / Immunologist","Anesthesiologist","Cardiologist","Cardiothoracic Surgeon",
        "Critical Care Specialist (Intensivist)","Dermatologist","Emergency Medicine Specialist",
        "Endocrinologist","Family Medicine","Gastroenterologist","General Physician","General Surgeon",
        "Geriatrician","Gynecologist","Hematologist","Infectious Disease Specialist","Medical Geneticist",
        "Nephrologist","Neurologist","Neurosurgeon","Nuclear Medicine Specialist","Obstetrician (OB/GYN)",
        "Occupational Medicine Specialist","Oncologist","Ophthalmologist","Orthopedic Surgeon",
        "Otolaryngologist (ENT Specialist)","Pain Management Specialist","Palliative Care Specialist",
        "Pathologist","Pediatrician","Plastic Surgeon","Psychiatrist","Pulmonologist","Radiologist",
        "Rheumatologist","Sports Medicine Specialist","Toxicologist","Transplant Surgeon",
        "Urologist","Vascular Surgeon"
    ].sort();

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);

        const url = role === 'doctor'
            ? 'http://localhost:8080/api/doctors'
            : 'http://localhost:8080/api/patients';

        axios.post(url, form)
            .then(() => {
                alert(`🎉 ${role} registered successfully!`);
                navigate('/');
            })
            .catch(() => {
                alert('🚫 Registration failed. Please try again.');
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    return (
        <div className="min-h-screen flex">
            {/* Left side with image */}
            <div></div>
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-400 to-indigo-700">
               <div
                    className="w-full min-h-screen bg-cover bg-center"
                    style={{
                        backgroundImage:
                        "url('https://i.pinimg.com/736x/19/b0/52/19b0522d946e7e3553cac91d465e8a4a.jpg')",
                    }}
                    >
                    <div className="min-h-screen bg-[rgba(187,246,219,0.36)] flex flex-col justify-center items-center p-12 text-white">
                        <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-md text-center text-emerald-950"
                        >
                            <h1 className="text-4xl font-bold mb-4">Join MediCare+</h1>
                            <p className="text-xl mb-6">Create your account to access personalized healthcare services and connect with medical professionals.</p>
                            <div className="flex justify-center space-x-4">
                                <div className="bg-white/20 p-4 rounded-lg backdrop-blur-sm">
                                    <span className="text-3xl">👨‍⚕️</span>
                                    <p className="mt-2">Expert Doctors</p>
                                </div>
                                <div className="bg-white/20 p-4 rounded-lg backdrop-blur-sm">
                                    <span className="text-3xl">📅</span>
                                    <p className="mt-2">Easy Appointments</p>
                                </div>
                                <div className="bg-white/20 p-4 rounded-lg backdrop-blur-sm">
                                    <span className="text-3xl">🔒</span>
                                    <p className="mt-2">Secure Data</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Right side with registration form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-[rgba(222,222,222,0.8)]">
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="w-3/4 p-4"
                >
                    <div className="text-center mb-4">
                        <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
                    </div>

                    <div className="bg-[rgba(252,252,252,0.8)] rounded-xl shadow-lg overflow-hidden border border-gray-100">
                        <div className="px-6 py-6 sm:px-8">
                            <form onSubmit={handleSubmit} className="space-y-4">
                                {/* Role Selection */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">I am registering as:</label>
                                    <div className="flex space-x-4">
                                        {['patient', 'doctor'].map((r) => (
                                            <motion.button
                                                key={r}
                                                type="button"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => setRole(r)}
                                                className={`flex-1 py-2 px-4 rounded-lg border transition duration-300
                                                    ${role === r 
                                                        ? 'bg-blue-600 text-white shadow-md' 
                                                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                                                    }`}
                                            >
                                                {r.charAt(0).toUpperCase() + r.slice(1)}
                                            </motion.button>
                                        ))}
                                    </div>
                                </div>

                                {/* Full Name */}
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                        Full Name
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <span className="text-gray-500">👤</span>
                                        </div>
                                        <input
                                            type="text"
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                            placeholder="Enter your full name"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <span className="text-gray-500">📧</span>
                                        </div>
                                        <input
                                            type="email"
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                            placeholder="Enter your email"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className='flex gap-4'>
                                    <div className='flex-1'>
                                        <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-1">
                                            Phone Number
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <span className="text-gray-500">📞</span>
                                            </div>
                                            <input
                                                type="text"
                                                name="phoneNumber"
                                                value={form.phoneNumber}
                                                onChange={handleChange}
                                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                                placeholder="Phone number"
                                                required
                                            />
                                        </div>

                                    </div>
                                {/* Doctor Specialization */}
                                {role === 'doctor' && (
                                    <div className='flex-1'>
                                        <label htmlFor="specialization" className="block text-sm font-medium text-gray-700 mb-1">
                                            Specialization
                                        </label>
                                        <Select
                                            options={specializations.map(spec => ({ value: spec, label: spec }))}
                                            value={form.specialization ? { value: form.specialization, label: form.specialization } : null}
                                            onChange={(selected) => setForm({ ...form, specialization: selected.value })}
                                            placeholder="Select specialization"
                                            isSearchable
                                            className="react-select-container"
                                            classNamePrefix="react-select"
                                            styles={{
                                                control: (base) => ({
                                                    ...base,
                                                    paddingLeft: '10px',
                                                    minHeight: '48px',
                                                    borderRadius: '0.5rem',
                                                    border: '1px solid #D1D5DB',
                                                    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                                                    '&:hover': {
                                                        borderColor: '#D1D5DB'
                                                    }
                                                })
                                            }}
                                        />
                                    </div>
                                )}

                                {/* Patient DOB */}
                                {role === 'patient' && (
                                    <div className='flex-1'>
                                        <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-1">
                                            Date of Birth
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <span className="text-gray-500">📅</span>
                                            </div>
                                            <input
                                                type="date"
                                                name="dateOfBirth"
                                                value={form.dateOfBirth}
                                                onChange={handleChange}
                                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                                required
                                            />
                                        </div>
                                    </div>
                                )}

                                </div>
                                {/* Password */}
                                <div>
                                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                        Password
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <span className="text-gray-500">🔑</span>
                                        </div>
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            value={form.password}
                                            onChange={handleChange}
                                            className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                            placeholder="Create a password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 transition"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? '🙈' : '👁️'}
                                        </button>
                                    </div>
                                </div>

                                {/* Submit */}
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    disabled={isLoading}
                                    className={`w-full flex justify-center py-3 px-4 rounded-lg shadow text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition ${
                                        isLoading ? 'opacity-75 cursor-not-allowed' : ''
                                    }`}
                                >
                                    {isLoading ? (
                                        <span className="flex items-center">
                                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Creating Account...
                                        </span>
                                    ) : (
                                        `Register as ${role}`
                                    )}
                                </motion.button>
                            </form>

                            {/* Divider */}
                            <div className="mt-6 relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-300"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-white text-gray-500">Already have an account?</span>
                                </div>
                            </div>

                            {/* Sign in Link */}
                            <div className="mt-6">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => navigate('/')}
                                    className="w-full py-3 px-4 border border-gray-300 rounded-lg shadow text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
                                >
                                    Sign in to your account
                                </motion.button>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 text-center text-sm text-gray-600">
                        <p>© {new Date().getFullYear()} MediCare+. All rights reserved.</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default RegisterPage;