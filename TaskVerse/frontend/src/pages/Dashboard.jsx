import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ActivityIcon, CheckCircleIcon, CoinsIcon, FlameIcon, SparklesIcon, TrendingUpIcon } from 'lucide-react';

const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'Good morning';
    if (hour >= 12 && hour < 17) return 'Good afternoon';
    if (hour >= 17 && hour < 21) return 'Good evening';
    return 'Good night';
};

const Dashboard = () => {
    const { user, api } = useAuth();
    const [analytics, setAnalytics] = useState(null);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const res = await api.get('/analytics/weekly');
                setAnalytics(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchAnalytics();
    }, [api]);

    const levelProgress = user.xp % 100;
    const stats = [
        { label: 'Total XP', value: user.xp, icon: SparklesIcon, color: 'text-blue-600 dark:text-blue-400', surface: 'bg-blue-500/10' },
        { label: 'Day streak', value: user.streak, icon: FlameIcon, color: 'text-orange-500', surface: 'bg-orange-500/10' },
        { label: 'Coins', value: user.currency, icon: CoinsIcon, color: 'text-amber-500', surface: 'bg-amber-500/10' }
    ];

    return (
        <div className="page-shell animate-slide-up">
            <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">Command center</p>
                    <h1 className="page-title">{getGreeting()}, <span className="text-gradient">{user.name.split(' ')[0]}</span></h1>
                    <p className="page-subtitle">Here’s the clearest view of your momentum today.</p>
                </div>
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-xs font-bold text-green-700 dark:text-green-400">
                    <span className="h-2 w-2 rounded-full bg-green-500" /> Live and synced
                </div>
            </header>

            <section className="grid gap-5 lg:grid-cols-[1.7fr_1fr]">
                <div className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-7 lg:p-8">
                    <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl" />
                    <div className="relative flex flex-col gap-7">
                        <div className="flex items-center gap-4">
                            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-black/5 bg-white/80 text-3xl shadow-sm dark:border-white/10 dark:bg-white/5">🛸</div>
                            <div>
                                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Current status</p>
                                <h2 className="font-outfit text-2xl font-black tracking-tight text-black dark:text-white">Level {user.level} explorer</h2>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            {stats.map(({ label, value, icon: Icon, color, surface }) => (
                                <div key={label} className="rounded-2xl border border-black/5 bg-black/[0.025] p-4 dark:border-white/10 dark:bg-white/[0.04] sm:p-5">
                                    <div className={`mb-3 grid h-9 w-9 place-items-center rounded-xl ${surface}`}><Icon className={`h-4 w-4 ${color}`} /></div>
                                    <p className="font-outfit text-2xl font-black tracking-tight text-black dark:text-white sm:text-3xl">{value}</p>
                                    <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">{label}</p>
                                </div>
                            ))}
                        </div>

                        <div>
                            <div className="mb-2 flex items-center justify-between text-sm">
                                <span className="font-semibold text-gray-600 dark:text-gray-300">Progress to level {user.level + 1}</span>
                                <span className="font-bold text-black dark:text-white">{levelProgress}%</span>
                            </div>
                            <div className="h-2.5 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                                <div className="progress-bar-inner h-full rounded-full bg-blue-600 dark:bg-blue-500" style={{ width: `${levelProgress}%` }} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="glass-card flex flex-col justify-between rounded-3xl border-black/5 bg-white/75 p-6 shadow-lg dark:border-white/10 dark:bg-black/40 sm:p-8">
                    <div className="flex items-center justify-between">
                        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-500/10"><TrendingUpIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" /></div>
                        <span className="rounded-full bg-black/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:bg-white/10 dark:text-gray-400">This week</span>
                    </div>
                    <div className="my-8">
                        <p className="font-outfit text-6xl font-black tracking-tighter text-blue-600 dark:text-blue-400">{analytics ? Math.round(analytics.priorityAlignmentScore) : 0}%</p>
                        <h2 className="mt-3 text-xl font-bold text-black dark:text-white">Focus efficiency</h2>
                        <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">How closely your completed work matches your priorities.</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-green-700 dark:text-green-400"><TrendingUpIcon className="h-4 w-4" /> Your momentum is on track</div>
                </div>
            </section>

            <section className="grid gap-5 sm:grid-cols-2">
                <div className="glass-card flex items-center gap-5 rounded-3xl border-black/5 bg-white/75 p-6 shadow-lg dark:border-white/10 dark:bg-black/40">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-green-500/10"><CheckCircleIcon className="h-6 w-6 text-green-500" /></div>
                    <div><p className="font-outfit text-3xl font-black text-black dark:text-white">{analytics?.totalCompleted || 0}</p><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Completed quests</p></div>
                </div>
                <div className="glass-card flex items-center gap-5 rounded-3xl border-black/5 bg-white/75 p-6 shadow-lg dark:border-white/10 dark:bg-black/40">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-500/10"><ActivityIcon className="h-6 w-6 text-orange-500" /></div>
                    <div><p className="font-outfit text-3xl font-black text-black dark:text-white">{analytics?.totalActive || 0}</p><p className="text-sm font-medium text-gray-500 dark:text-gray-400">Active quests</p></div>
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
