import { useState, useMemo } from 'react';
import { useWorkoutHistory } from '../hooks/useLocalStorage';
import ProgressRing from '../components/ProgressRing';

export default function Progress() {
    const { history, getTotalWorkouts, getCurrentStreak, getWorkoutsByType, clearHistory } = useWorkoutHistory();
    const [showResetConfirm, setShowResetConfirm] = useState(false);

    const totalWorkouts = getTotalWorkouts();
    const currentStreak = getCurrentStreak();

    // Calculate stats
    const stats = useMemo(() => {
        if (history.length === 0) {
            return {
                totalHours: 0,
                avgDuration: 0,
                pushCount: 0,
                pullCount: 0,
                legsCount: 0,
                thisMonth: 0,
                lastMonth: 0,
                totalExercises: 0,
            };
        }

        const totalMinutes = history.reduce((sum, w) => sum + (w.duration || 0), 0);
        const totalExercises = history.reduce((sum, w) => sum + (w.exercisesCompleted || 0), 0);
        const pushWorkouts = getWorkoutsByType('push');
        const pullWorkouts = getWorkoutsByType('pull');
        const legsWorkouts = getWorkoutsByType('legs');

        const now = new Date();
        const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);

        const thisMonthWorkouts = history.filter(w => new Date(w.date) >= thisMonthStart);
        const lastMonthWorkouts = history.filter(w => {
            const d = new Date(w.date);
            return d >= lastMonthStart && d < thisMonthStart;
        });

        return {
            totalHours: Math.round(totalMinutes / 60),
            avgDuration: Math.round(totalMinutes / history.length),
            pushCount: pushWorkouts.length,
            pullCount: pullWorkouts.length,
            legsCount: legsWorkouts.length,
            thisMonth: thisMonthWorkouts.length,
            lastMonth: lastMonthWorkouts.length,
            totalExercises,
        };
    }, [history]);

    // Generate this week grid (M-T-W-T-F-S-S)
    const weekGridData = useMemo(() => {
        const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
        const workoutDays = [0, 2, 4]; // Monday, Wednesday, Friday (0-indexed from Monday)
        const now = new Date();
        const currentDayOfWeek = now.getDay(); // 0 = Sunday
        const adjustedToday = currentDayOfWeek === 0 ? 6 : currentDayOfWeek - 1; // Convert to 0=Monday

        // Get start of week (Monday)
        const weekStart = new Date(now);
        weekStart.setDate(now.getDate() - adjustedToday);
        weekStart.setHours(0, 0, 0, 0);

        return days.map((dayLabel, index) => {
            const dayDate = new Date(weekStart);
            dayDate.setDate(weekStart.getDate() + index);

            const isWorkoutDay = workoutDays.includes(index);
            const isToday = index === adjustedToday;
            const isPast = index < adjustedToday;

            // Check if there's a workout on this day
            const hasWorkout = history.some(w => {
                const workoutDate = new Date(w.date);
                workoutDate.setHours(0, 0, 0, 0);
                return workoutDate.getTime() === dayDate.getTime();
            });

            return {
                label: dayLabel,
                isWorkoutDay,
                isToday,
                isPast,
                isCompleted: hasWorkout,
            };
        });
    }, [history]);

    // Weekly progress percentage
    const weeklyProgress = useMemo(() => {
        const completedThisWeek = weekGridData.filter(d => d.isCompleted).length;
        return Math.min((completedThisWeek / 3) * 100, 100);
    }, [weekGridData]);

    // Handle reset
    const handleReset = () => {
        clearHistory();
        setShowResetConfirm(false);
    };

    return (
        <div className="min-h-screen pb-24 px-4 pt-6 safe-top">
            {/* Header */}
            <header className="mb-6">
                <h1 className="text-2xl font-bold text-white mb-1">Your Progress</h1>
                <p className="text-dark-400">Track your fitness journey</p>
            </header>

            {/* Streak Banner */}
            <div className="rounded-2xl p-5 bg-gradient-to-r from-accent-orange to-yellow-500 mb-6">
                <div className="flex items-center gap-4">
                    <span className="text-4xl">🔥</span>
                    <div>
                        <p className="text-2xl font-bold text-white">{currentStreak} Week Streak</p>
                        <p className="text-white/80 text-sm">Keep it up! Consistency is key.</p>
                    </div>
                </div>
            </div>

            {/* Weekly Progress Ring */}
            <section className="mb-8">
                <h2 className="section-title">Weekly Progress</h2>
                <div className="glass-card p-6">
                    <div className="flex flex-col items-center mb-6">
                        <ProgressRing progress={weeklyProgress} size={140} strokeWidth={10} color="purple">
                            <div className="text-center">
                                <span className="text-3xl font-bold text-white">{Math.round(weeklyProgress)}%</span>
                                <p className="text-xs text-dark-400">Complete</p>
                            </div>
                        </ProgressRing>
                    </div>

                    {/* Week Grid */}
                    <div className="grid grid-cols-7 gap-2">
                        {weekGridData.map((day, index) => (
                            <div
                                key={index}
                                className={`aspect-square rounded-xl flex flex-col items-center justify-center text-xs border-2 transition-all
                  ${day.isToday ? 'border-accent-purple bg-accent-purple/10' :
                                        day.isCompleted ? 'border-accent-emerald bg-accent-emerald/10' :
                                            day.isWorkoutDay && !day.isPast ? 'border-dark-600 bg-dark-800' :
                                                !day.isWorkoutDay ? 'border-dark-700 bg-dark-800/50' :
                                                    'border-dark-700 bg-dark-800/50'
                                    }`}
                            >
                                <span className="text-lg mb-0.5">
                                    {day.isCompleted ? '✓' : day.isWorkoutDay ? '🏋️' : '😴'}
                                </span>
                                <span className={`font-medium ${day.isToday ? 'text-accent-purple' :
                                    day.isCompleted ? 'text-accent-emerald' : 'text-dark-400'
                                    }`}>
                                    {day.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Grid */}
            <section className="mb-8">
                <h2 className="section-title">Statistics</h2>
                <div className="grid grid-cols-2 gap-3">
                    <div className="glass-card p-4 text-center">
                        <span className="text-2xl mb-2 block">🏋️</span>
                        <p className="text-2xl font-bold text-white">{totalWorkouts}</p>
                        <p className="text-xs text-dark-400">Total Workouts</p>
                    </div>
                    <div className="glass-card p-4 text-center">
                        <span className="text-2xl mb-2 block">⏱️</span>
                        <p className="text-2xl font-bold text-white">{stats.totalHours}h</p>
                        <p className="text-xs text-dark-400">Total Time</p>
                    </div>
                    <div className="glass-card p-4 text-center">
                        <span className="text-2xl mb-2 block">✅</span>
                        <p className="text-2xl font-bold text-white">{stats.totalExercises}</p>
                        <p className="text-xs text-dark-400">Exercises Done</p>
                    </div>
                    <div className="glass-card p-4 text-center">
                        <span className="text-2xl mb-2 block">📅</span>
                        <p className="text-2xl font-bold text-white">{stats.thisMonth}/12</p>
                        <p className="text-xs text-dark-400">This Month</p>
                    </div>
                </div>
            </section>

            {/* Workout Breakdown */}
            <section className="mb-8">
                <h2 className="section-title">Workout Breakdown</h2>
                <div className="glass-card p-5">
                    <div className="flex items-center justify-around">
                        <div className="text-center">
                            <ProgressRing
                                progress={totalWorkouts > 0 ? (stats.pushCount / totalWorkouts) * 100 : 0}
                                size={70}
                                strokeWidth={5}
                                color="purple"
                            >
                                <span className="text-lg font-bold text-white">{stats.pushCount}</span>
                            </ProgressRing>
                            <p className="text-sm text-dark-400 mt-2">Push</p>
                        </div>
                        <div className="text-center">
                            <ProgressRing
                                progress={totalWorkouts > 0 ? (stats.pullCount / totalWorkouts) * 100 : 0}
                                size={70}
                                strokeWidth={5}
                                color="cyan"
                            >
                                <span className="text-lg font-bold text-white">{stats.pullCount}</span>
                            </ProgressRing>
                            <p className="text-sm text-dark-400 mt-2">Pull</p>
                        </div>
                        <div className="text-center">
                            <ProgressRing
                                progress={totalWorkouts > 0 ? (stats.legsCount / totalWorkouts) * 100 : 0}
                                size={70}
                                strokeWidth={5}
                                color="emerald"
                            >
                                <span className="text-lg font-bold text-white">{stats.legsCount}</span>
                            </ProgressRing>
                            <p className="text-sm text-dark-400 mt-2">Legs</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Monthly Comparison */}
            <section className="mb-8">
                <h2 className="section-title">Monthly Stats</h2>
                <div className="glass-card p-5">
                    <div className="flex items-center justify-between">
                        <div className="text-center flex-1">
                            <p className="text-3xl font-bold text-white">{stats.thisMonth}</p>
                            <p className="text-sm text-dark-400">This Month</p>
                        </div>
                        <div className="w-px h-12 bg-dark-700" />
                        <div className="text-center flex-1">
                            <p className="text-3xl font-bold text-dark-400">{stats.lastMonth}</p>
                            <p className="text-sm text-dark-400">Last Month</p>
                        </div>
                    </div>
                    {stats.thisMonth > stats.lastMonth && (
                        <div className="mt-4 p-3 rounded-xl bg-accent-emerald/10 border border-accent-emerald/20 text-center">
                            <span className="text-accent-emerald text-sm">
                                🎉 You're {stats.thisMonth - stats.lastMonth} workout{stats.thisMonth - stats.lastMonth > 1 ? 's' : ''} ahead of last month!
                            </span>
                        </div>
                    )}
                </div>
            </section>

            {/* Reset Progress */}
            <section>
                <button
                    onClick={() => setShowResetConfirm(true)}
                    className="w-full py-4 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl font-medium
                    hover:bg-red-500/20 transition-all"
                >
                    Reset All Progress
                </button>
            </section>

            {/* Reset Confirmation Modal */}
            {showResetConfirm && (
                <div className="fixed inset-0 z-50 bg-dark-950/90 backdrop-blur-lg flex items-center justify-center p-6">
                    <div className="w-full max-w-sm glass-card p-6 text-center animate-scale-in">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                            <span className="text-3xl">⚠️</span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Reset All Progress?</h3>
                        <p className="text-dark-400 mb-6">This will permanently delete all your workout history and cannot be undone.</p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowResetConfirm(false)}
                                className="flex-1 py-3 bg-dark-800 text-white rounded-xl border border-dark-600 hover:bg-dark-700 transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleReset}
                                className="flex-1 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all"
                            >
                                Reset
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
