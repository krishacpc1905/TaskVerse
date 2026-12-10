import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Leaderboard from './pages/Leaderboard';
import Settings from './pages/Settings';
import Groups from './pages/Groups';
import Audit from './pages/Audit';
import Navbar from './components/Navbar';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black text-black dark:text-white">
            <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
        </div>
    );
    if (!user) return <Navigate to="/login" />;
    return (
        <div className="min-h-screen overflow-x-hidden pt-24 pb-28 transition-colors duration-300 md:pt-32 md:pb-0">
            <div className="mesh-gradient"></div>
            <Navbar />
            <main className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                {children}
            </main>
            <footer className="mt-16 hidden w-full border-t border-black/5 bg-white/40 py-6 text-center backdrop-blur-xl dark:border-white/5 dark:bg-black/40 md:block">
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-gray-500">
                    Created by <span className="font-semibold text-gray-800 dark:text-gray-300">Kartik Jayant, Krish Prajapati, Eklavya Motghare & Rishi Yadav</span>
                </p>
            </footer>
        </div>
    );
};

function App() {
    const { user, loading } = useAuth();

    if (loading) return null;

    return (
        <Router>
            <Routes>
                <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/tasks" element={<ProtectedRoute><Tasks /></ProtectedRoute>} />
                <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />
                <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                <Route path="/groups" element={<ProtectedRoute><Groups /></ProtectedRoute>} />
                <Route path="/audit" element={<ProtectedRoute><Audit /></ProtectedRoute>} />
                <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
            </Routes>
        </Router>
    );
}

export default App;
