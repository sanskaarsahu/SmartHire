import React from 'react';
import { UserPlus, Brain, Briefcase, CheckCircle } from 'lucide-react';

const steps = [
    {
        // icon: UserPlus,
        title: "Create Profile",
        description: "Sign up and upload your resume. We parse your skills automatically.",
        color: "bg-blue-500",
        bg: "bg-blue-50 dark:bg-blue-900/10",
        textColor: "text-blue-600 dark:text-blue-400"
    },
    {
        // icon: Brain,
        title: "AI Analysis",
        description: "Our engine matches your profile with thousands of active jobs.",
        color: "bg-purple-500",
        bg: "bg-purple-50 dark:bg-purple-900/10",
        textColor: "text-purple-600 dark:text-purple-400"
    },
    {
        // icon: Briefcase,
        title: "Get Hired",
        description: "Connect with recruiters and land your dream job faster than ever.",
        color: "bg-green-500",
        bg: "bg-green-50 dark:bg-green-900/10",
        textColor: "text-green-600 dark:text-green-400"
    }
];

const HowItWorks = () => {
    return (
        <section className="py-20 bg-slate-50 dark:bg-dark-bg">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-stretch justify-between gap-12">

                    {/* Left Content - Steps */}
                    <div className="lg:w-1/2 flex flex-col justify-center">
                        <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4 w-fit">
                            Simple Process
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900 dark:text-white leading-tight">
                            Your Path to the Perfect Career
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
                            Stop wasting time on irrelevant listings. Our AI-driven platform connects you directly with companies that value your specific skillset.
                        </p>

                        <div className="space-y-8">
                            {steps.map((step, idx) => (
                                <div key={idx} className="flex items-start gap-6">
                                    <div className="text-4xl font-bold text-blue-100 dark:text-blue-900/30 leading-none shrink-0 mt-1 font-sans">
                                        0{idx + 1}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{step.title}</h4>
                                        <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Content - Visual */}
                    <div className="lg:w-1/2 flex">
                        <div className="relative w-full h-full p-6">
                            {/* Back Decoration - Layered Card Effect */}
                            {/* Back Decoration - Layered Card Effect */}
                            <div className="absolute inset-6 bg-blue-100 dark:bg-blue-900/30 rounded-3xl z-0 transform -rotate-6 scale-100"></div>

                            {/* Main Statistics Card */}
                            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-[0_20px_50px_rgba(8,_112,_184,_0.07)] border border-slate-100 dark:border-slate-700 p-12 text-center relative z-20 h-full flex flex-col justify-center items-center min-h-[500px]">
                                <div className="flex flex-col items-center justify-center mb-6">
                                    <span className="text-7xl md:text-8xl font-bold text-blue-600 dark:text-blue-400 tracking-tight font-sans">75%</span>
                                    <span className="text-lg font-medium text-slate-500 dark:text-slate-400 mt-2">Match Accuracy</span>
                                </div>

                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">High Precision</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs mx-auto leading-relaxed">
                                    Our matching algorithm ensures you only see jobs that fit your profile.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
