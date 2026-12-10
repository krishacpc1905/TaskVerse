import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import TaskCard from '../components/TaskCard';
import { PlusIcon, XIcon, ShieldCheckIcon } from 'lucide-react';

const Tasks = () => {
    const { api, setUser } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [newTask, setNewTask] = useState({
        title: '',
        priority: 'Medium',
        category: 'Academics',
        totalDays: 1
    });

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/tasks', newTask);
            setTasks([res.data, ...tasks]);
            setShowModal(false);
            setNewTask({ title: '', priority: 'Medium', category: 'Academics', totalDays: 1 });
        } catch (err) {
            console.error(err);
        }
    };

    const handleComplete = async (id) => {
        try {
            const res = await api.patch(`/tasks/${id}/complete`);
            setTasks(tasks.map(t => t._id === id ? res.data.task : t));
            setUser(res.data.user);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter(t => t._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdate = async (id, payload) => {
        try {
            const res = await api.patch(`/tasks/${id}`, payload);
            setTasks(tasks.map(t => t._id === id ? res.data : t));
        } catch (err) {
            console.error(err);
        }
    };

    const handleDuplicate = async (taskToCopy) => {
        try {
            const res = await api.post('/tasks', {
                title: `${taskToCopy.title} (Copy)`,
                priority: taskToCopy.priority,
                category: taskToCopy.category,
                totalDays: taskToCopy.totalDays
            });
            setTasks([res.data, ...tasks]);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="page-shell animate-slide-up">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">Quest log</p>
                    <h1 className="page-title text-gradient">Quests</h1>
                    <p className="page-subtitle">Turn your goals into focused, trackable progress.</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="ui-focus flex h-12 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-colors hover:bg-blue-700"
                >
                    <PlusIcon className="h-5 w-5" />
                    <span>New quest</span>
                </button>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {tasks.map(task => (
                    <TaskCard
                        key={task._id}
                        task={task}
                        onComplete={handleComplete}
                        onDelete={handleDelete}
                        onUpdate={handleUpdate}
                        onDuplicate={handleDuplicate}
                    />
                ))}

                {tasks.length === 0 && (
                    <div className="glass-panel col-span-full rounded-3xl border-black/5 bg-white/50 px-6 py-24 text-center shadow-lg dark:border-white/10 dark:bg-white/[0.02]">
                        <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-black/5 dark:bg-white/5">
                            <ShieldCheckIcon className="h-8 w-8 text-gray-400" />
                        </div>
                        <h2 className="font-outfit text-2xl font-black text-black dark:text-white">No quests yet</h2>
                        <p className="mt-2 text-gray-500 dark:text-gray-400">Create your first quest and start building momentum.</p>
                    </div>
                )}
            </div>

            {showModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/70 p-4 backdrop-blur-xl dark:bg-black/80 sm:p-6" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setShowModal(false)}>
                    <div role="dialog" aria-modal="true" aria-labelledby="quest-dialog-title" className="glass-panel relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border-black/10 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#1C1C1E] sm:p-8">

                        <button
                            onClick={() => setShowModal(false)}
                            className="ui-focus absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-xl bg-black/5 text-black transition-colors hover:bg-black/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                            aria-label="Close new quest dialog"
                        >
                            <XIcon className="w-6 h-6 stroke-[3]" />
                        </button>

                        <h2 id="quest-dialog-title" className="font-outfit pr-14 text-3xl font-black tracking-tight text-black dark:text-white">Create a quest</h2>
                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Define the goal, priority, and time frame.</p>

                        <form onSubmit={handleCreate} className="mt-8 space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="quest-title" className="block text-sm font-bold text-gray-700 dark:text-gray-300">Quest title</label>
                                <input
                                    id="quest-title"
                                    type="text"
                                    required
                                    value={newTask.title}
                                    onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                                    className="ui-focus w-full rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3 text-base font-semibold text-black placeholder:text-gray-400 dark:border-white/10 dark:bg-black/30 dark:text-white"
                                    placeholder="e.g. Finish the product brief"
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <label htmlFor="quest-priority" className="block text-sm font-bold text-gray-700 dark:text-gray-300">Priority</label>
                                    <select
                                        id="quest-priority"
                                        value={newTask.priority}
                                        onChange={e => setNewTask({ ...newTask, priority: e.target.value })}
                                        className="ui-focus w-full rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3 font-semibold text-black dark:border-white/10 dark:bg-black/30 dark:text-white"
                                    >
                                        <option value="High">🔴 CRITICAL PRIORITY</option>
                                        <option value="Medium">🟠 ANALYTIC PRIORITY</option>
                                        <option value="Low">🟢 STANDARD PRIORITY</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="quest-category" className="block text-sm font-bold text-gray-700 dark:text-gray-300">Category</label>
                                    <select
                                        id="quest-category"
                                        value={newTask.category}
                                        onChange={e => setNewTask({ ...newTask, category: e.target.value })}
                                        className="ui-focus w-full rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3 font-semibold text-black dark:border-white/10 dark:bg-black/30 dark:text-white"
                                    >
                                        <option>Academics</option>
                                        <option>Personal Growth</option>
                                        <option>Leisure</option>
                                        <option>Athletics</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="quest-duration" className="block text-sm font-bold text-gray-700 dark:text-gray-300">Duration in days</label>
                                <input
                                    id="quest-duration"
                                    type="number"
                                    min="1"
                                    required
                                    value={newTask.totalDays}
                                    onChange={e => setNewTask({ ...newTask, totalDays: parseInt(e.target.value) || 1 })}
                                    className="ui-focus w-full rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3 font-semibold text-black dark:border-white/10 dark:bg-black/30 dark:text-white"
                                />
                            </div>

                            <div className="pt-2">
                                <button type="submit" className="ui-focus w-full rounded-xl bg-blue-600 py-3.5 font-bold text-white shadow-lg shadow-blue-500/20 transition-colors hover:bg-blue-700">
                                    Create quest
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Tasks;
