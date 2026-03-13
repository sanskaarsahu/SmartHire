import React from 'react';
import { Upload, Brain, CheckCircle } from 'lucide-react';

const features = [
    {
        icon: Upload,
        title: "Instant Resume Parsing",
        description: "Upload your PDF resume and let our system extract skills, experience, and education in seconds."
    },
    {
        icon: Brain,
        title: "Smart Skill Matching",
        description: "Our AI compares your profile against thousands of job descriptions to find the highest compatibility."
    },
    {
        icon: CheckCircle,
        title: "Real-time Recommendations",
        description: "Get immediate feedback and a curated list of jobs where you are most likely to succeed."
    }
];

const Features = () => {
    return (
        <section className="py-20 bg-white dark:bg-dark-card transition-colors duration-300">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Why Choose Smarthire?</h2>
                    <p className="text-slate-600 dark:text-slate-400">
                        We simplify the recruitment process by removing the guesswork. Data-driven matches for better hiring.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-all duration-300 group">
                            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300 text-primary">
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{feature.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
