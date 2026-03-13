import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <div className="relative overflow-hidden bg-slate-50 dark:bg-dark-bg transition-colors duration-300">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/20 dark:bg-primary/10 rounded-full blur-3xl opacity-50 pointer-events-none" />

            <div className="container mx-auto px-4 py-20 pb-32 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-4xl mx-auto"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm mb-8">
                        <Sparkles className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">AI-Powered Job Matching</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-primary to-slate-900 dark:from-white dark:via-primary-light dark:to-white mb-6 leading-tight">
                        Find Your Dream Job <br className="hidden md:block" /> with Intelligent Matching
                    </h1>

                    <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Stop searching endlessly. Smarthire uses advanced AI to analyze your resume and match you with companies looking for your exact skills.
                    </p>

                    <Link
                        to="/register"
                        className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all duration-300 ease-in-out bg-primary rounded-xl hover:bg-primary-dark shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1"
                    >
                        Get Started
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>

                    <div className="mt-12 flex items-center justify-center gap-8 text-slate-500 dark:text-slate-400 text-sm font-medium">
                        <div className="flex flex-col items-center">
                            <span className="text-2xl font-bold text-slate-900 dark:text-white">1M+</span>
                            <span>Active Jobs</span>
                        </div>
                        <div className="w-px h-8 bg-slate-200 dark:bg-slate-800"></div>
                        <div className="flex flex-col items-center">
                            <span className="text-2xl font-bold text-slate-900 dark:text-white">500K+</span>
                            <span>Companies</span>
                        </div>
                        <div className="w-px h-8 bg-slate-200 dark:bg-slate-800"></div>
                        <div className="flex flex-col items-center">
                            <span className="text-2xl font-bold text-slate-900 dark:text-white">10M+</span>
                            <span>Job Seekers</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
