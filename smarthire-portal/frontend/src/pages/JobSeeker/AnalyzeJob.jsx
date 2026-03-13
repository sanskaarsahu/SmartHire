import React, { useState } from 'react';
import { Upload, FileText, Search, Briefcase, MapPin, Globe, CheckCircle2, Loader2, Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../../context/ToastContext';
import { API_BASE_URL } from '../../config/api';

const AnalyzeJob = () => {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [analyzedData, setAnalyzedData] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState('All'); // All, Remote, Onsite
    const { showToast } = useToast();

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        if (selected && selected.type === "application/pdf") {
            setFile(selected);
        } else {
            showToast("Please upload a PDF file", "error");
        }
    };

    const handleAnalyze = async () => {
        if (!file) return;

        setLoading(true);
        const formData = new FormData();
        formData.append('resume', file);

        try {
            const response = await fetch(`${API_BASE_URL}/api/analyze-resume`, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) throw new Error("Analysis failed");

            const result = await response.json();
            if (result.success) {
                setAnalyzedData(result.data);
                showToast("Resume analyzed successfully!", "success");
            }
        } catch (error) {
            console.error(error);
            showToast("Failed to analyze resume. Ensure backend is running.", "error");
        } finally {
            setLoading(false);
        }
    };

    // Filter jobs based on search and type
    const filteredJobs = analyzedData?.jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.company.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filter === 'All' ||
            (filter === 'Remote' && job.remote) ||
            (filter === 'Onsite' && !job.remote);
        return matchesSearch && matchesFilter;
    }) || [];

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 dark:text-white">AI Job Analysis</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Upload your resume to find your perfect job match</p>
                </div>
            </div>

            {/* Upload Section */}
            {!analyzedData && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-dark-card rounded-2xl p-10 border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-colors text-center"
                >
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Upload className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">
                        {file ? file.name : "Upload your Resume (PDF)"}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
                        Our AI will analyze your skills and experience to match you with global job opportunities.
                    </p>

                    <div className="flex justify-center gap-4">
                        <input
                            type="file"
                            id="resume-upload"
                            accept=".pdf"
                            className="hidden"
                            onChange={handleFileChange}
                        />
                        <button
                            onClick={() => document.getElementById('resume-upload').click()}
                            className="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                        >
                            Select File
                        </button>
                        <button
                            onClick={handleAnalyze}
                            disabled={!file || loading}
                            className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Analyze Resume"}
                        </button>
                    </div>
                </motion.div>
            )}

            {/* Results Section */}
            {analyzedData && (
                <div className="space-y-8">
                    {/* Skills Header */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="bg-white dark:bg-dark-card rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                <FileText className="w-5 h-5 text-primary" />
                                Extracted Skills
                            </h2>
                            <button onClick={() => setAnalyzedData(null)} className="text-sm text-slate-500 hover:text-primary">
                                Upload different resume
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {analyzedData.skills.length > 0 ? (
                                analyzedData.skills.map((skill, i) => (
                                    <span key={i} className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-sm font-medium border border-primary/20">
                                        {skill}
                                    </span>
                                ))
                            ) : (
                                <p className="text-slate-500 italic">No specific skills detected. Try adding more keywords to your resume.</p>
                            )}
                        </div>
                    </motion.div>

                    {/* Jobs Grid */}
                    <div className="space-y-6">
                        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                            <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                                Recommended Jobs <span className="text-slate-400 font-normal">({filteredJobs.length})</span>
                            </h2>

                            <div className="flex gap-3 w-full md:w-auto">
                                <div className="relative flex-1 md:w-64">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Search jobs..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-9 pr-4 py-2 bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    />
                                </div>
                                <select
                                    value={filter}
                                    onChange={(e) => setFilter(e.target.value)}
                                    className="px-4 py-2 bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                                >
                                    <option value="All">All Types</option>
                                    <option value="Remote">Remote</option>
                                    <option value="Onsite">Onsite</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <AnimatePresence>
                                {filteredJobs.map((job) => (
                                    <motion.div
                                        key={job.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="bg-white dark:bg-dark-card rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-all group relative overflow-hidden"
                                    >
                                        <div className="absolute top-0 right-0 p-3">
                                            <div className={`
                                                px-3 py-1 rounded-full text-xs font-bold shadow-sm
                                                ${job.matchPercentage >= 80 ? 'bg-green-100 text-green-700 border border-green-200' :
                                                    job.matchPercentage >= 50 ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
                                                        'bg-slate-100 text-slate-600 border border-slate-200'}
                                            `}>
                                                {job.matchPercentage}% Match
                                            </div>
                                        </div>

                                        <div className="mb-4 pr-12">
                                            <h3 className="font-bold text-lg text-slate-900 dark:text-white line-clamp-1 group-hover:text-primary transition-colors">
                                                {job.title}
                                            </h3>
                                            <p className="text-slate-500 text-sm flex items-center gap-1 mt-1">
                                                <Briefcase className="w-3 h-3" />
                                                {job.company}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap gap-2 mb-4">
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-medium">
                                                <MapPin className="w-3 h-3" />
                                                {job.location}
                                            </span>
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-medium">
                                                <Globe className="w-3 h-3" />
                                                {job.type}
                                            </span>
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-medium">
                                                <span className="text-xs">$</span>
                                                {job.salary}
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap gap-1.5 mb-6">
                                            {job.tags.slice(0, 3).map((tag, idx) => (
                                                <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 text-[10px] font-medium border border-slate-200 dark:border-slate-700">
                                                    {tag}
                                                </span>
                                            ))}
                                            {job.tags.length > 3 && (
                                                <span className="px-2 py-0.5 text-[10px] text-slate-400">+{job.tags.length - 3}</span>
                                            )}
                                        </div>

                                        <div className="flex items-center justify-between mt-auto">
                                            <span className="text-xs text-slate-400">Via Arbeitnow</span>
                                            <a
                                                href={job.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
                                            >
                                                Apply Now
                                            </a>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {filteredJobs.length === 0 && (
                            <div className="text-center py-20 bg-white dark:bg-dark-card rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
                                <Search className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                                <h3 className="text-lg font-medium text-slate-900 dark:text-white">No jobs found</h3>
                                <p className="text-slate-500">Try adjusting your filters or search query</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AnalyzeJob;
