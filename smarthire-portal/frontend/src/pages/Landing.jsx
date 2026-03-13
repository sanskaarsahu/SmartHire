import React from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import HowItWorks from '../components/landing/HowItWorks';


const Landing = () => {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-dark-bg">
            <Navbar />
            <Hero />
            <Features />
            <HowItWorks />

        </div>
    );
};

export default Landing;
