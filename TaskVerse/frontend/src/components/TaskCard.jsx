import React from 'react';
import { CheckIcon, CopyIcon, Edit2Icon, TagIcon, Trash2Icon } from 'lucide-react';

const TaskCard = ({ task, onComplete, onDelete, onUpdate, onDuplicate }) => {
    const handleEditDays = () => {
        const newDays = window.prompt('Edit duration (total days):', task.totalDays);
        if (newDays !== null) {
            const parsed = parseInt(newDays, 10);
            if (!Number.isNaN(parsed) && parsed > 0) onUpdate(task._id, { totalDays: parsed });
        }
    };

    const priorityStyles = {
        High: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
        Medium: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20',
        Low: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20'
    };
    const progress = Math.min(((task.completedDays || 0) / (task.totalDays || 1)) * 100, 100);

    return (
        <article className={`glass-card rounded-3xl border-black/5 bg-white/80 p-5 shadow-lg dark:border-white/10 dark:bg-black/40 sm:p-6 ${task.completed ? 'opacity-65' : ''}`}>
            <div className="flex flex-wrap gap-2">
                <span className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${priorityStyles[task.priority] || priorityStyles.Low}`}>{task.priority}</span>
                <span className="flex items-center gap-1.5 rounded-full border border-black/5 bg-black/[0.04] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:border-white/10 dark:bg-white/[0.06] dark:text-gray-400"><TagIcon className="h-3 w-3" /> {task.category}</span>
            </div>

            <h2 className={`mt-5 font-outfit text-2xl font-black leading-tight tracking-tight ${task.completed ? 'text-gray-500 line-through' : 'text-black dark:text-white'}`}>{task.title}</h2>

            <div className="mt-7">
                <div className="mb-2 flex items-center justify-between text-xs font-semibold">
                    <span className="text-gray-500 dark:text-gray-400">Quest progress</span>
                    <span className={task.completed ? 'text-green-600 dark:text-green-400' : 'text-blue-600 dark:text-blue-400'}>{task.completedDays || 0} of {task.totalDays || 1} days</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                    <div className={`h-full rounded-full transition-[width] duration-500 ${task.completed ? 'bg-green-500' : 'bg-blue-600 dark:bg-blue-500'}`} style={{ width: `${progress}%` }} />
                </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-5 dark:border-white/10">
                <div className="flex gap-2">
                    <button onClick={handleEditDays} className="ui-focus grid h-11 w-11 place-items-center rounded-xl bg-black/[0.04] text-gray-500 transition-colors hover:bg-black/[0.08] hover:text-black dark:bg-white/[0.06] dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white" aria-label={`Edit duration for ${task.title}`}><Edit2Icon className="h-4 w-4" /></button>
                    <button onClick={() => onDuplicate(task)} className="ui-focus grid h-11 w-11 place-items-center rounded-xl bg-black/[0.04] text-gray-500 transition-colors hover:bg-black/[0.08] hover:text-black dark:bg-white/[0.06] dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white" aria-label={`Duplicate ${task.title}`}><CopyIcon className="h-4 w-4" /></button>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => onDelete(task._id)} className="ui-focus grid h-11 w-11 place-items-center rounded-xl text-red-500 transition-colors hover:bg-red-500/10" aria-label={`Delete ${task.title}`}><Trash2Icon className="h-5 w-5" /></button>
                    {!task.completed && <button onClick={() => onComplete(task._id)} className="ui-focus flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-bold text-white shadow-md shadow-blue-500/20 transition-colors hover:bg-blue-700" aria-label={`Mark ${task.title} complete`}><CheckIcon className="h-5 w-5" /> Complete</button>}
                </div>
            </div>
        </article>
    );
};

export default TaskCard;
