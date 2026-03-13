import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrainCircuit, Sun, Moon, ChevronDown, User, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const Navbar = () => {
    const [darkMode, setDarkMode] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        return savedTheme === 'dark';
    });
    const { currentUser, logout } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Click outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsProfileOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    const handleLogout = async () => {
        try {
            await logout();
            showToast('Logged out successfully.', 'info');
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
            showToast('Failed to log out.', 'error');
        }
    };

    return (
        <nav className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-md sticky top-0 z-50 transition-colors duration-300">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl">
                    <BrainCircuit className="w-8 h-8" />
                    <span>Smarthire</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-6 ml-8 mr-auto">
                    <Link to="/jobs" className="text-slate-600 dark:text-slate-300 hover:text-primary font-medium transition-colors">Jobs</Link>

                    {/* Services Dropdown */}
                    <div className="relative group">
                        <button className="flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-primary font-medium transition-colors outline-none">
                            Services
                            <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                        </button>

                        <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50 overflow-hidden">
                            <div className="py-2">
                                <Link
                                    to="/services/roadmap"
                                    className="block px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-primary dark:hover:text-white transition-colors"
                                >
                                    AI Roadmap
                                </Link>
                                <Link
                                    to="/services/guidance"
                                    className="block px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-primary dark:hover:text-white transition-colors"
                                >
                                    Career Guidance
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    {/* Dark Mode Toggle */}
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
                    >
                        {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>

                    {currentUser ? (
                        <div className="relative" ref={dropdownRef}>
                            <button
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-primary transition-colors focus:outline-none"
                            >
                                <div className="w-9 h-9 rounded-full bg-primary/10 overflow-hidden border border-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                                    {currentUser.photoURL ? (
                                        <img src={currentUser.photoURL} alt="Profile" className="w-full h-full object-cover" />
                                    ) : (
                                        currentUser.displayName ? currentUser.displayName.charAt(0).toUpperCase() : <User className="w-5 h-5" />
                                    )}
                                </div>
                                <span className="font-medium text-sm hidden sm:block">
                                    {currentUser.displayName || 'User'}
                                </span>
                                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {/* Profile Dropdown */}
                            {isProfileOpen && (
                                <div className="absolute top-full right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 animate-in fade-in slide-in-from-top-2 duration-200 z-50 overflow-hidden">
                                    <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700">
                                        <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">
                                            {currentUser.displayName || 'User'}
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                            {currentUser.email}
                                        </p>
                                    </div>
                                    <div className="py-1">
                                        <Link
                                            to="/seeker/profile"
                                            className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-primary dark:hover:text-white transition-colors"
                                            onClick={() => setIsProfileOpen(false)}
                                        >
                                            <User className="w-4 h-4" />
                                            Profile
                                        </Link>
                                        <button
                                            className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-primary dark:hover:text-white transition-colors text-left"
                                            onClick={() => setIsProfileOpen(false)}
                                        >
                                            <Settings className="w-4 h-4" />
                                            Settings
                                        </button>
                                        <div className="h-px bg-slate-100 dark:bg-slate-700 my-1"></div>
                                        <button
                                            onClick={handleLogout}
                                            className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors text-left font-medium"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="text-slate-600 dark:text-slate-300 hover:text-primary transition-colors font-medium">Login</Link>
                            <Link to="/register" className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-full font-medium transition-all shadow-md hover:shadow-lg text-sm">Register</Link>
                            <span className="text-slate-300 dark:text-slate-600">|</span>
                            <Link to="/recruiter/login" className="text-slate-600 dark:text-slate-300 hover:text-primary transition-colors font-medium">For Recruiters</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
