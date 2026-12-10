import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HomeIcon, ListIcon, TrophyIcon, UsersIcon, SettingsIcon, LogOutIcon, TrendingUp } from 'lucide-react';

const navItems = [
    { to: '/dashboard', label: 'Home', icon: HomeIcon },
    { to: '/tasks', label: 'Quests', icon: ListIcon },
    { to: '/groups', label: 'Squad', icon: UsersIcon },
    { to: '/leaderboard', label: 'Ranks', icon: TrophyIcon },
    { to: '/audit', label: 'Progress', icon: TrendingUp },
    { to: '/settings', label: 'Settings', icon: SettingsIcon }
];

const Navbar = () => {
    const { logout, user } = useAuth();

    return (
        <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-3 md:bottom-auto md:top-0 md:px-6 md:pt-5">
            <nav aria-label="Primary navigation" className="pointer-events-auto flex w-full max-w-7xl items-center justify-between rounded-2xl border border-black/10 bg-white/85 p-2 shadow-[0_16px_50px_-24px_rgba(0,0,0,0.45)] backdrop-blur-2xl dark:border-white/10 dark:bg-black/75 md:px-3">
                <NavLink to="/dashboard" className="ui-focus hidden items-center gap-3 rounded-xl px-3 py-2 lg:flex">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-sm font-black text-white shadow-lg shadow-blue-500/20">T</span>
                    <span className="font-outfit text-xl font-black tracking-tight text-black dark:text-white">TaskVerse</span>
                </NavLink>

                <div className="flex min-w-0 flex-1 items-center justify-around gap-1 md:justify-center">
                    {navItems.map(({ to, label, icon: Icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            aria-label={label}
                            className={({ isActive }) => `ui-focus flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl px-3 text-xs font-bold transition-colors md:px-4 ${isActive
                                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                : 'text-gray-500 hover:bg-black/5 hover:text-black dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white'
                                }`}
                        >
                            <Icon className="h-5 w-5 shrink-0" />
                            <span className="hidden xl:inline">{label}</span>
                        </NavLink>
                    ))}
                </div>

                <div className="hidden items-center gap-3 md:flex">
                    <div className="hidden items-center gap-3 rounded-xl bg-black/[0.04] px-3 py-2 dark:bg-white/[0.06] lg:flex">
                        <span className="text-sm font-bold text-black dark:text-white">{user?.currency || 0} 🪙</span>
                        <span className="h-4 w-px bg-black/10 dark:bg-white/10" />
                        <span className="text-sm font-bold text-black dark:text-white">{user?.streak || 0} 🔥</span>
                    </div>
                    <button
                        onClick={logout}
                        className="ui-focus grid h-11 w-11 place-items-center rounded-xl text-red-500 transition-colors hover:bg-red-500/10"
                        aria-label="Log out"
                    >
                        <LogOutIcon className="h-5 w-5" />
                    </button>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
