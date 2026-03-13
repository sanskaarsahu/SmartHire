import React, { useState, useEffect } from 'react';
import { Search, MapPin, Briefcase, DollarSign, Clock } from 'lucide-react';
import { API_BASE_URL } from '../config/api';

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [locationTerm, setLocationTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                // Fetch from our local backend proxy which hits Arbeitnow API
                const response = await fetch(`${API_BASE_URL}/api/jobs`);
                if (!response.ok) throw new Error("Failed to fetch jobs");

                const data = await response.json();

                // Map API data to our UI structure
                const mappedJobs = data.data.map(job => ({
                    id: job.slug,
                    title: job.title,
                    company: job.company_name,
                    location: job.location,
                    type: job.remote ? "Remote" : "Onsite",
                    salary: "Competitive", // API doesn't provide salary
                    skills: job.tags,
                    description: job.description.replace(/<[^>]*>/g, '').slice(0, 200) + "...", // Strip HTML
                    url: job.url // Keep for View Details button
                }));

                setJobs(mappedJobs);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching jobs:", error);

                // Fallback to mock data if fetch fails (e.g. backend not running)
                setJobs([
                    {
                        "id": "1",
                        "title": "Frontend Developer",
                        "company": "TechFlow Solutions",
                        "location": "San Francisco, CA (Remote)",
                        "type": "Full-time",
                        "salary": "$80k - $120k",
                        "skills": ["React", "Tailwind CSS", "JavaScript"],
                        "description": "Looking for a passionate frontend developer to join our growing team."
                    }
                ]);
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    const filteredJobs = jobs.filter(job =>
        (job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))) &&
        job.location.toLowerCase().includes(locationTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-dark-bg transition-colors duration-300">
            {/* Search Header */}

            <div className="bg-transparent sticky top-16 z-40 transition-all duration-300">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex flex-col md:flex-row gap-3 max-w-4xl mx-auto">
                        <div className="flex-1 relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                            <input
                                type="text"
                                placeholder="Job title, keywords..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full h-11 pl-10 pr-4 rounded-lg bg-slate-100 dark:bg-slate-900/50 border-none outline-none focus:ring-2 focus:ring-primary/20 text-slate-900 dark:text-white placeholder:text-slate-500 transition-all text-sm font-medium"
                            />
                        </div>
                        <div className="flex-1 relative group">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                            <input
                                type="text"
                                placeholder="City or zip code"
                                value={locationTerm}
                                onChange={(e) => setLocationTerm(e.target.value)}
                                className="w-full h-11 pl-10 pr-4 rounded-lg bg-slate-100 dark:bg-slate-900/50 border-none outline-none focus:ring-2 focus:ring-primary/20 text-slate-900 dark:text-white placeholder:text-slate-500 transition-all text-sm font-medium"
                            />
                        </div>
                        <button className="h-11 px-6 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-lg transition-all shadow-md hover:shadow-lg shadow-primary/20 whitespace-nowrap flex items-center justify-center gap-2">
                            <Search className="w-4 h-4" />
                            Search
                        </button>
                    </div>
                </div>
            </div>

            {/* Job Listings */}
            <div className="container mx-auto px-4 py-8 pb-32">
                <div className="max-w-4xl mx-auto space-y-6">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 px-1">
                        {loading ? 'Loading jobs...' : `${filteredJobs.length} Jobs Found`}
                    </h2>

                    {filteredJobs.map(job => (
                        <div key={job.id} className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-100 dark:border-slate-700/50 hover:shadow-lg hover:border-primary/20 transition-all duration-300 group">
                            <div className="flex flex-col md:flex-row gap-5">
                                <div className="w-14 h-14 rounded-lg bg-slate-50 dark:bg-slate-700/50 flex items-center justify-center text-primary font-bold text-xl shrink-0 border border-slate-100 dark:border-slate-700">
                                    {job.company.charAt(0)}
                                </div>
                                <div className="flex-1">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-2">
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                                                {job.title}
                                            </h3>
                                            <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
                                                {job.company}
                                            </p>
                                        </div>
                                        {job.match && (
                                            <span className="self-start md:self-center inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold border border-emerald-100 dark:border-emerald-900/30">
                                                {job.match}% Match
                                            </span>
                                        )}
                                    </div>

                                    <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400 mb-4 mt-3">
                                        <div className="flex items-center gap-1.5">
                                            <MapPin className="w-3.5 h-3.5" />
                                            {job.location}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Briefcase className="w-3.5 h-3.5" />
                                            {job.type}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <DollarSign className="w-3.5 h-3.5" />
                                            {job.salary}
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {job.skills.map((skill, idx) => (
                                            <span key={idx} className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400 text-xs font-medium">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>

                                    <p className="text-slate-500 dark:text-slate-400 line-clamp-2 text-sm leading-relaxed">
                                        {job.description}
                                    </p>
                                </div>
                                <div className="flex flex-col justify-center pt-4 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-700 mt-4 md:mt-0">
                                    <a
                                        href={job.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block px-5 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-primary hover:text-primary font-medium rounded-lg transition-all whitespace-nowrap text-sm shadow-sm hover:shadow-md text-center"
                                    >
                                        Apply Now
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}

                    {!loading && filteredJobs.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-slate-500 dark:text-slate-400 text-lg">No jobs found matching your criteria.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Jobs;
