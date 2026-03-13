// This variable will handle the switch between local and production backend
// On Render, we can set VITE_API_URL environment variable in the frontend build
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
