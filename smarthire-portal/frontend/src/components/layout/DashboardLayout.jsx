import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const DashboardLayout = ({ children, role }) => {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-dark-bg">
            <Navbar />
            <Sidebar role={role} />
            <main className="md:ml-64 pt-8 p-6 transition-all duration-300">
                <div className="container mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
