import React from 'react';
import { useMockData } from '../../context/MockDataContext';
import { MoreHorizontal, Download, Mail } from 'lucide-react';

const Candidates = () => {
    const { candidates } = useMockData();

    return (
        <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Top Matched Candidates</h2>

            <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700">
                                <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Name</th>
                                <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Skills</th>
                                <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Experience</th>
                                <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">AI Match Score</th>
                                <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {candidates.map((candidate) => (
                                <tr key={candidate.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="p-4">
                                        <div className="font-semibold text-slate-800 dark:text-white">{candidate.name}</div>
                                        <div className="text-xs text-slate-500">Applied 2h ago</div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex flex-wrap gap-1">
                                            {candidate.skills.slice(0, 2).map((skill, i) => (
                                                <span key={i} className="px-2 py-0.5 rounded text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                                                    {skill}
                                                </span>
                                            ))}
                                            {candidate.skills.length > 2 && <span className="text-xs text-slate-400">+{candidate.skills.length - 2}</span>}
                                        </div>
                                    </td>
                                    <td className="p-4 text-slate-600 dark:text-slate-300">{candidate.experience}</td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-16 bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                                                <div className="bg-green-500 h-full rounded-full" style={{ width: `${candidate.match}%` }}></div>
                                            </div>
                                            <span className="text-sm font-bold text-green-600 dark:text-green-400">{candidate.match}%</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-primary transition-colors">
                                                <Mail className="w-4 h-4" />
                                            </button>
                                            <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-primary transition-colors">
                                                <Download className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Candidates;
