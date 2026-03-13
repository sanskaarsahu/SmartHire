import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react'; // Added AlertCircle
import { motion } from 'framer-motion';
import { useMockData } from '../../context/MockDataContext';

const PostJob = () => {
    const { addJob } = useMockData();
    const [status, setStatus] = useState('idle'); // idle, loading, success, error

    const [formData, setFormData] = useState({
        title: '',
        location: '',
        type: 'Full-time', // Default experience level used as 'type' or similar
        skills: '',
        description: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');

        const newJob = {
            title: formData.title,
            company: "TechFlow Solutions", // Hardcoded for recruiter view
            location: formData.location,
            type: formData.type, // Mapping experience level to type for simplicity in this mock
            salary: "$80k - $120k", // Mock Data
            skills: formData.skills.split(',').map(s => s.trim()),
            description: formData.description
        };

        const success = await addJob(newJob);

        if (success) {
            setStatus('success');
            setFormData({ title: '', location: '', type: 'Full-time', skills: '', description: '' });
            setTimeout(() => setStatus('idle'), 3000);
        } else {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    return (
        <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Post a New Job</h2>
            </div>

            {status === 'success' && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 p-4 rounded-xl mb-6 flex items-center gap-3"
                >
                    <CheckCircle className="w-5 h-5" />
                    Job posted successfully! It is now live on the platform.
                </motion.div>
            )}

            {status === 'error' && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 p-4 rounded-xl mb-6 flex items-center gap-3"
                >
                    <AlertCircle className="w-5 h-5" />
                    Failed to post job. Please try again.
                </motion.div>
            )}

            <div className="bg-white dark:bg-dark-card p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Job Title</label>
                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            type="text"
                            placeholder="e.g. Senior Frontend Engineer"
                            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            required
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Location</label>
                            <input
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                type="text"
                                placeholder="e.g. Remote, San Francisco"
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Job Type</label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-p-6 transition-all"
                            >
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Contract">Contract</option>
                                <option value="Internship">Internship</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Required Skills (Comma separated)</label>
                        <input
                            name="skills"
                            value={formData.skills}
                            onChange={handleChange}
                            type="text"
                            placeholder="e.g. React, Node.js, AWS"
                            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Job Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                            placeholder="Enter job responsibilities and requirements..."
                        ></textarea>
                    </div>

                    <button type="submit" disabled={status === 'loading'} className="btn-primary w-full md:w-auto disabled:opacity-70 disabled:cursor-not-allowed">
                        <Send className="w-4 h-4" />
                        {status === 'loading' ? 'Posting...' : 'Post Job Now'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PostJob;
