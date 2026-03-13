import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Edit2, Briefcase, GraduationCap, Github, Linkedin, Plus, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase/firebase.config';
import { useToast } from '../../context/ToastContext';

const Profile = () => {
    const [isEditing, setIsEditing] = useState(false);
    const { currentUser } = useAuth();
    const { showToast } = useToast();
    const [loading, setLoading] = useState(true);

    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchUserData = async () => {
            if (!currentUser?.uid) {
                setLoading(false);
                return;
            }

            try {
                if (!db) throw new Error("Firestore not ready");

                console.log("Fetching user profile for:", currentUser.uid);

                // Create a timeout promise that rejects after 2 seconds
                const timeoutPromise = new Promise((_, reject) =>
                    setTimeout(() => reject(new Error("Request timed out")), 2000)
                );

                // Race between fetch and timeout
                const userDoc = await Promise.race([
                    getDoc(doc(db, "users", currentUser.uid)),
                    timeoutPromise
                ]);

                if (userDoc.exists()) {
                    console.log("User data found:", userDoc.data());
                    setUser({ id: userDoc.id, ...userDoc.data() });
                } else {
                    setUser({
                        name: currentUser.displayName,
                        role: "Job Seeker",
                        email: currentUser.email,
                        location: "Not set",
                        bio: "No bio added yet.",
                        skills: [],
                        experience: [],
                        education: []
                    });
                }
            } catch (error) {
                console.log("Profile fetch unavailable/timed out, using offline fallback");
                // Silent fallback to basic info so user sees SOMETHING
                setUser({
                    name: currentUser.displayName || "User",
                    role: "Job Seeker",
                    email: currentUser.email,
                    location: "Not set",
                    bio: "No bio added yet.",
                    skills: [],
                    experience: [],
                    education: []
                });
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
    }, [currentUser, showToast]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            {/* Header Card */}
            <div className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-primary to-primary-dark"></div>
                <div className="px-8 pb-8">
                    <div className="relative flex justify-between items-end -mt-12 mb-6">
                        <div className="relative">
                            <div className="w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-800 border-4 border-white dark:border-dark-card flex items-center justify-center text-slate-400 overflow-hidden">
                                {currentUser?.photoURL ? (
                                    <img src={currentUser.photoURL} alt={user.name} className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-3xl font-bold">{user.name?.charAt(0) || 'U'}</span>
                                )}
                            </div>
                            <button className="absolute bottom-0 right-0 p-1.5 bg-primary text-white rounded-full border-2 border-white dark:border-dark-card hover:bg-primary-dark transition-colors">
                                <Edit2 className="w-3 h-3" />
                            </button>
                        </div>
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300"
                        >
                            <Edit2 className="w-4 h-4" />
                            Edit Profile
                        </button>
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{user.name}</h1>
                        <p className="text-primary font-medium mb-4">{user.role}</p>

                        <div className="flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-400 mb-6">
                            <div className="flex items-center gap-1.5">
                                <MapPin className="w-4 h-4" />
                                {user.location}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Mail className="w-4 h-4" />
                                {user.email}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Phone className="w-4 h-4" />
                                {user.phone || 'Add Phone'}
                            </div>
                        </div>

                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
                            {user.bio}
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="md:col-span-2 space-y-8">
                    {/* Experience Section */}
                    <div className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <Briefcase className="w-5 h-5 text-primary" />
                                Work Experience
                            </h2>
                            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-colors">
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-8">
                            {user.experience && user.experience.length > 0 ? (
                                user.experience.map((exp, index) => (
                                    <div key={index} className="relative pl-8 border-l-2 border-slate-100 dark:border-slate-800 last:mb-0">
                                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white dark:bg-dark-card border-2 border-primary"></div>
                                        <h3 className="font-bold text-slate-900 dark:text-white mb-1">{exp.role}</h3>
                                        <p className="text-sm font-medium text-slate-500 mb-2">{exp.company} • {exp.period}</p>
                                        <p className="text-slate-600 dark:text-slate-400 text-sm">{exp.description}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-slate-500 text-sm italic">No experience added yet.</p>
                            )}
                        </div>
                    </div>

                    {/* Education Section */}
                    <div className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <GraduationCap className="w-5 h-5 text-primary" />
                                Education
                            </h2>
                            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-colors">
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-6">
                            {user.education && user.education.length > 0 ? (
                                user.education.map((edu, index) => (
                                    <div key={index} className="flex gap-4">
                                        <div className="w-12 h-12 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                                            <GraduationCap className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900 dark:text-white">{edu.degree}</h3>
                                            <p className="text-slate-500 text-sm">{edu.school}</p>
                                            <p className="text-slate-400 text-xs mt-1">{edu.year}</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-slate-500 text-sm italic">No education added yet.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="space-y-8">
                    {/* Skills Section */}
                    <div className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Skills</h2>
                            <button className="text-sm text-primary font-medium hover:underline">Edit</button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {user.skills && user.skills.length > 0 ? (
                                user.skills.map((skill, index) => (
                                    <span key={index} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium">
                                        {skill}
                                    </span>
                                ))
                            ) : (
                                <p className="text-slate-500 text-sm italic">No skills added yet.</p>
                            )}
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-8">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Social Profiles</h2>
                        <div className="space-y-4">
                            <a href="#" className="flex items-center gap-3 text-slate-600 dark:text-slate-400 hover:text-primary transition-colors p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                                <Github className="w-5 h-5" />
                                <span className="font-medium">/github</span>
                            </a>
                            <a href="#" className="flex items-center gap-3 text-slate-600 dark:text-slate-400 hover:text-primary transition-colors p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                                <Linkedin className="w-5 h-5" />
                                <span className="font-medium">/linkedin</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
