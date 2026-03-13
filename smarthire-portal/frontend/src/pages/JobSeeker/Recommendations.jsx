import React, { useState } from 'react';
import { useMockData } from '../../context/MockDataContext';
import { Sparkles, BrainCircuit, Briefcase, MapPin, DollarSign, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Recommendations = () => {
    const { jobs, simulateAIAnalysis } = useMockData();
    const [loading, setLoading] = useState(false);
    const [showResults, setShowResults] = useState(false);

    const handleGetRecommendations = () => {
        setLoading(true);
        setShowResults(false);
        simulateAIAnalysis(() => {
            setLoading(false);
            setShowResults(true);
        });
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">AI Job Recommendations</h2>
                {!showResults && !loading && (
                    <button
                        onClick={handleGetRecommendations}
                        className="btn-primary"
                    >
                        <Sparkles className="w-4 h-4" />
                        Analyze & Match
                    </button>
                )}
            </div>

            {loading && (
                <div className="flex flex-col items-center justify-center py-20">
                    <div className="relative">
                        <div className="w-20 h-20 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></div>
                        <BrainCircuit className="w-8 h-8 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                    </div>
                    <h3 className="text-xl font-semibold mt-6 text-slate-700 dark:text-slate-300">AI is analyzing your profile...</h3>
                    <p className="text-slate-500">Matching skills, experience, and preferences.</p>
                </div>
            )}

            {showResults && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="grid gap-6"
                >
                    {jobs.map((job) => (
                        <div key={job.id} className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-md transition-all">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{job.title}</h3>
                                        <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-bold rounded-full">
                                            {job.match}% Match
                                        </span>
                                    </div>
                                    <p className="text-lg text-slate-600 dark:text-slate-300 font-medium mb-4">{job.company}</p>

                                    <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400 mb-4">
                                        <div className="flex items-center gap-1">
                                            <MapPin className="w-4 h-4" /> {job.location}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Briefcase className="w-4 h-4" /> {job.type}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <DollarSign className="w-4 h-4" /> {job.salary}
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {job.skills.map(skill => (
                                            <span key={skill} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs rounded border border-slate-200 dark:border-slate-700">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>

                                    <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2">{job.description}</p>
                                </div>

                                <div className="flex flex-col gap-2 min-w-[140px]">
                                    <button className="btn-primary w-full">Apply Now</button>
                                    <button className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors w-full">
                                        Save Job
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            )}

            {!loading && !showResults && (
                <div className="text-center py-20 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
                    <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">Run the AI analysis to see your personalized matches.</p>
                </div>
            )}
        </div>
    );
};

export default Recommendations;
