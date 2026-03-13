import React, { createContext, useContext, useState, useEffect } from 'react';

const MockDataContext = createContext();

export const useMockData = () => useContext(MockDataContext);

export const MockDataProvider = ({ children }) => {
    const [jobs, setJobs] = useState([]);
    const [candidates, setCandidates] = useState([]);
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Since we don't have a backend running, we'll use static mock data or empty arrays
        // to prevent "Connection Refused" errors and slow loading.
        setJobs([
            { id: 1, title: 'Frontend Developer', company: 'TechCorp', location: 'Remote', salary: '$120k', match: 95 },
            { id: 2, title: 'UI Designer', company: 'CreativeStudio', location: 'New York', salary: '$90k', match: 88 },
            { id: 3, title: 'React Developer', company: 'WebSolutions', location: 'Austin', salary: '$110k', match: 85 }
        ]);
        setCandidates([]);

        // Check for persisted user (simple session simulation)
        const savedUser = localStorage.getItem('smarthire_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = async (email, password, role) => {
        try {
            const res = await fetch(`http://localhost:3000/users?email=${email}&password=${password}&role=${role}`);
            const users = await res.json();

            if (users.length > 0) {
                const loggedInUser = users[0];
                setUser(loggedInUser);
                localStorage.setItem('smarthire_user', JSON.stringify(loggedInUser));
                return { success: true };
            } else {
                return { success: false, message: "Invalid credentials" };
            }
        } catch (error) {
            console.error("Login error:", error);
            return { success: false, message: "Server error" };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('smarthire_user');
    };

    const register = async (email, password, name, role, options = {}) => {
        try {
            // Check if user already exists
            const checkRes = await fetch(`http://localhost:3000/users?email=${email}`);
            const existingUsers = await checkRes.json();

            if (existingUsers.length > 0) {
                return { success: false, message: "User already exists" };
            }

            // Create new user
            const newUser = {
                id: `u${Date.now()}`,
                email,
                password,
                name,
                role,
                role,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(/\s+/g, '')}`,
                ...options
            };

            const createRes = await fetch('http://localhost:3000/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newUser)
            });

            const savedUser = await createRes.json();

            // Auto login
            setUser(savedUser);
            localStorage.setItem('smarthire_user', JSON.stringify(savedUser));

            return { success: true };
        } catch (error) {
            console.error("Registration error:", error);
            return { success: false, message: "Server error during registration" };
        }
    };

    const simulateAIAnalysis = (callback) => {
        setTimeout(() => {
            // Re-fetch jobs to ensure we have the latest before showing recommendations
            fetch('http://localhost:3000/jobs')
                .then(res => res.json())
                .then(data => {
                    // Sort by match score randomly for simulation effect if needed, 
                    // but for now just update the list
                    setJobs(data);
                    callback();
                });
        }, 2000);
    };

    const addJob = async (newJob) => {
        try {
            // Calculate a random match score for simulation
            const jobWithMatch = {
                ...newJob,
                match: Math.floor(Math.random() * (98 - 70 + 1)) + 70, // Random match between 70-98
                id: String(Date.now()) // Simple ID generation
            };

            const res = await fetch('http://localhost:3000/jobs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(jobWithMatch)
            });

            const savedJob = await res.json();
            setJobs(prev => [...prev, savedJob]);
            return true;
        } catch (error) {
            console.error("Error posting job:", error);
            return false;
        }
    };

    return (
        <MockDataContext.Provider value={{ jobs, candidates, user, login, logout, register, simulateAIAnalysis, addJob }}>
            {children}
        </MockDataContext.Provider>
    );
};
