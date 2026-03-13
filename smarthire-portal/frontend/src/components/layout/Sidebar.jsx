import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, Sparkles, User, Briefcase, Users, Bot } from 'lucide-react';
import { cn } from '../../lib/utils';

const Sidebar = ({ role = 'seeker' }) => {
    const seekerLinks = [
        { label: 'Dashboard', path: '/seeker', icon: LayoutDashboard, exact: true },
        { label: 'Upload Resume', path: '/seeker/resume', icon: FileText },
        { label: 'Analyze Job with AI', path: '/seeker/analyze', icon: Bot },
        { label: 'Profile', path: '/seeker/profile', icon: User },
    ];

    const recruiterLinks = [
        { label: 'Dashboard', path: '/recruiter', icon: LayoutDashboard, exact: true },
        { label: 'Post Job', path: '/recruiter/post-job', icon: Briefcase },
        { label: 'Candidates', path: '/recruiter/candidates', icon: Users },
    ];

    const links = role === 'recruiter' ? recruiterLinks : seekerLinks;

    return (
        <aside className="w-64 bg-white dark:bg-dark-card border-r border-slate-200 dark:border-slate-800 h-screen fixed left-0 top-0 pt-16 hidden md:block transition-colors duration-300">
            <div className="p-4 space-y-2">
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.exact}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200",
                                isActive && "bg-primary/10 text-primary dark:text-primary font-medium"
                            )
                        }
                    >
                        <link.icon className="w-5 h-5" />
                        <span>{link.label}</span>
                    </NavLink>
                ))}
            </div>

            <div className="absolute bottom-8 left-0 w-full px-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Logged in as</p>
                    <p className="font-semibold capitalize text-slate-900 dark:text-white">{role}</p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
