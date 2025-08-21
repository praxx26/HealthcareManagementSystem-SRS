import React from 'react';

const AdminDashboard = () => (
    <div className="container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-2">Manage Users</h3>
                <p>View and edit user accounts.</p>
                <button className="mt-2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
                    Go to Users
                </button>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-2">Manage Doctors</h3>
                <p>Add or remove doctors from the system.</p>
                <button className="mt-2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
                    Go to Doctors
                </button>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-2">System Settings</h3>
                <p>Configure system-wide settings.</p>
                <button className="mt-2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
                    Go to Settings
                </button>
            </div>
        </div>
    </div>
);

export default AdminDashboard;