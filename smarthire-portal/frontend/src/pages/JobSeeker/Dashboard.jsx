import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
    const { currentUser } = useAuth();

    return (
        <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Welcome back, {currentUser?.displayName?.split(' ')[0] || 'User'}</h1>
            <p className="text-slate-500 dark:text-slate-400 mb-8">Here is what is happening with your job search today.</p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-6 text-white shadow-lg shadow-primary/20">
                    <p className="text-primary-100 mb-1">Profile Completeness</p>
                    <h2 className="text-3xl font-bold mb-4">85%</h2>
                    <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                        <div className="bg-white h-full w-[85%]"></div>
                    </div>
                </div>

                <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
                    <p className="text-slate-500 dark:text-slate-400 mb-1">Job Applications</p>
                    <h2 className="text-3xl font-bold text-slate-800 dark:text-white">12</h2>
                    <p className="text-sm text-green-500 flex items-center gap-1 mt-2">
                        <ArrowUpRight className="w-4 h-4" /> +2 this week
                    </p>
                </div>

                <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
                    <p className="text-slate-500 dark:text-slate-400 mb-1">Upcoming Interviews</p>
                    <h2 className="text-3xl font-bold text-slate-800 dark:text-white">03</h2>
                    <Link to="/seeker/interviews" className="text-sm text-primary hover:underline mt-2 block">
                        View schedule
                    </Link>
                </div>
            </div>

            <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">Recent Activity</h3>
                </div>
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-4 py-3 border-b last:border-0 border-slate-100 dark:border-slate-800">
                            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                <span className="font-bold text-slate-500">Go</span>
                            </div>
                            <div>
                                <h4 className="font-medium text-slate-800 dark:text-white">Applied to Frontend Developer</h4>
                                <p className="text-sm text-slate-500">Google Inc • 2 days ago</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
