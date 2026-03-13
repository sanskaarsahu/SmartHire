import React from 'react';
import { ArrowUpRight, Users, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const RecruiterDashboard = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Recruiter Dashboard</h1>
            <p className="text-slate-500 dark:text-slate-400 mb-8">Manage your detailed job posts and view candidates.</p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-slate-500 dark:text-slate-400 mb-1">Active Job Posts</p>
                            <h2 className="text-3xl font-bold text-slate-800 dark:text-white">05</h2>
                        </div>
                        <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                            <Briefcase className="w-6 h-6" />
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-slate-500 dark:text-slate-400 mb-1">Total Candidates</p>
                            <h2 className="text-3xl font-bold text-slate-800 dark:text-white">48</h2>
                        </div>
                        <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400">
                            <Users className="w-6 h-6" />
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl p-6 text-white shadow-lg">
                    <p className="text-purple-100 mb-1">AI Matches Found</p>
                    <h2 className="text-3xl font-bold mb-2">126</h2>
                    <p className="text-sm opacity-80">Across all job postings</p>
                </div>
            </div>

            <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">Recent Applications</h3>
                    <Link to="/recruiter/candidates" className="text-sm text-primary hover:underline">View All</Link>
                </div>
                {/* Reuse candidate table logic or simplify */}
                <p className="text-slate-500">Candidates are reviewing your posted jobs...</p>
            </div>
        </div>
    );
};

export default RecruiterDashboard;
