import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, CheckCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ResumeUpload = () => {
    const [uploading, setUploading] = useState(false);
    const [file, setFile] = useState(null);
    const [parsed, setParsed] = useState(false);
    const fileInputRef = useRef(null);

    const handleUploadClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setUploading(true);
            // Simulate upload/scan delay
            setTimeout(() => {
                setFile({
                    name: selectedFile.name,
                    size: (selectedFile.size / 1024 / 1024).toFixed(2) + " MB"
                });
                setUploading(false);
                setParsed(true);
            }, 1500);
        }
    };

    return (
        <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">Upload Resume</h2>

            <div className="bg-white dark:bg-dark-card p-10 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 text-center">
                {!file ? (
                    <div
                        onClick={handleUploadClick}
                        className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-12 hover:border-primary hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer group"
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            accept=".pdf,.doc,.docx"
                        />
                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                            {uploading ? (
                                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                            ) : (
                                <UploadCloud className="w-8 h-8 text-slate-400 group-hover:text-primary transition-colors" />
                            )}
                        </div>

                        <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200 mb-2">
                            {uploading ? "Analyzing Resume..." : "Click to Upload Resume"}
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            PDF, DOCX formats supported. Max 5MB.
                        </p>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-6 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
                                <FileText className="w-6 h-6" />
                            </div>
                            <div className="text-left">
                                <h3 className="font-semibold text-slate-800 dark:text-white">{file.name}</h3>
                                <p className="text-sm text-slate-500">{file.size} • Uploaded just now</p>
                            </div>
                            <CheckCircle className="w-6 h-6 text-green-500 ml-auto" />
                        </div>

                        {parsed && (
                            <div className="text-left border-t border-green-200 dark:border-green-800 pt-4 mt-4">
                                <p className="text-sm font-semibold text-green-700 dark:text-green-400 mb-2">AI Extraction Successful:</p>
                                <div className="flex flex-wrap gap-2">
                                    {["React", "JavaScript", "Node.js", "UI/UX", "Tailwind CSS"].map(skill => (
                                        <span key={skill} className="px-2 py-1 bg-white dark:bg-dark-bg rounded text-xs border border-green-200 dark:border-green-800 text-slate-600 dark:text-slate-300">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <button
                            onClick={() => { setFile(null); setParsed(false); }}
                            className="mt-6 text-sm text-slate-500 hover:text-red-500 underline"
                        >
                            Remove file
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default ResumeUpload;
