import { workouts, getTodaysWorkout, getNextWorkout } from '../data/workouts';
import { useWorkoutHistory } from '../hooks/useLocalStorage';
import WorkoutCard from '../components/WorkoutCard';
import ProgressRing from '../components/ProgressRing';
import QuickRestTimer from '../components/QuickRestTimer';

const motivationalQuotes = [
    "The only bad workout is the one that didn't happen. 💪",
    "Your body can stand almost anything. It's your mind you have to convince.",
    "Strength doesn't come from what you can do. It comes from overcoming what you thought you couldn't.",
    "The pain you feel today will be the strength you feel tomorrow.",
    "Success is what comes after you stop making excuses.",
    "Don't wish for it, work for it. 🔥",
    "The hard days are the best because that's when champions are made.",
    "Your only limit is you.",
];

export default function Dashboard({ onStartWorkout, onNavigate }) {
    const { getTotalWorkouts, getCurrentStreak, getRecentWorkouts } = useWorkoutHistory();

    const todaysWorkout = getTodaysWorkout();
    const nextWorkout = getNextWorkout();
    const totalWorkouts = getTotalWorkouts();
    const currentStreak = getCurrentStreak();
    const recentWorkouts = getRecentWorkouts(3);

    // Get random quote
    const quote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

    // Calculate weekly progress (3 workouts per week goal)
    const thisWeekWorkouts = recentWorkouts.filter(w => {
        const workoutDate = new Date(w.date);
        const today = new Date();
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - today.getDay() + 1);
        weekStart.setHours(0, 0, 0, 0);
        return workoutDate >= weekStart;
    }).length;
    const weeklyProgress = Math.min((thisWeekWorkouts / 3) * 100, 100);

    const greeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 18) return 'Good afternoon';
        return 'Good evening';
    };

    // Get current date
    const today = new Date();
    const dateString = today.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric'
    });

    return (
        <div className="min-h-screen pb-24 px-4 pt-6 safe-top">
            {/* Header */}
            <header className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center">
                        <span className="text-lg">💪</span>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-white">{greeting()}, Champ!</h1>
                        <p className="text-sm text-dark-400">{dateString}</p>
                    </div>
                </div>
            </header>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                {/* Weekly Progress */}
                <div className="glass-card p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-dark-400 mb-1 uppercase tracking-wide">This Week</p>
                            <p className="stat-value">{thisWeekWorkouts}/3</p>
                            <p className="text-xs text-dark-400 mt-1">Workouts</p>
                        </div>
                        <ProgressRing progress={weeklyProgress} size={60} strokeWidth={5} color="purple">
                            <span className="text-xs font-bold text-accent-purple">{Math.round(weeklyProgress)}%</span>
                        </ProgressRing>
                    </div>
                </div>

                {/* Streak */}
                <div className="glass-card p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-dark-400 mb-1 uppercase tracking-wide">Streak</p>
                            <p className="stat-value">{currentStreak}</p>
                            <p className="text-xs text-dark-400 mt-1">{currentStreak === 1 ? 'Week' : 'Weeks'}</p>
                        </div>
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-orange/20 to-yellow-500/20 flex items-center justify-center">
                            <span className="text-2xl">🔥</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Rest Timer */}
            <section className="mb-6">
                <QuickRestTimer />
            </section>

            {/* Today's Workout or Next Workout */}
            <section className="mb-6">
                <h2 className="section-title">
                    {todaysWorkout ? "Today's Workout" : 'Next Workout'}
                </h2>

                {todaysWorkout ? (
                    <WorkoutCard
                        workout={todaysWorkout}
                        onStart={onStartWorkout}
                        isToday={true}
                    />
                ) : nextWorkout ? (
                    <WorkoutCard
                        workout={nextWorkout.workout}
                        onStart={onStartWorkout}
                        dayLabel={nextWorkout.daysAway === 0 ? 'Today' : `${nextWorkout.dayName} (in ${nextWorkout.daysAway} days)`}
                    />
                ) : (
                    <div className="glass-card p-6 text-center">
                        <span className="text-4xl mb-3 block">🎉</span>
                        <p className="text-lg font-medium text-white">Rest Day!</p>
                        <p className="text-dark-400 text-sm mt-1">Enjoy your recovery time</p>
                    </div>
                )}
            </section>

            {/* Quick Access to All Workouts */}
            <section className="mb-6">
                <h2 className="section-title">All Workouts</h2>
                <div className="space-y-3">
                    {workouts.map((workout) => (
                        <button
                            key={workout.id}
                            onClick={() => onStartWorkout(workout)}
                            className="w-full flex items-center gap-4 p-4 rounded-xl bg-dark-800/50 border border-dark-700 
                        hover:bg-dark-700/50 hover:border-dark-600 transition-all duration-300"
                        >
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl
                            ${workout.color === 'purple' ? 'bg-accent-purple/20' :
                                    workout.color === 'cyan' ? 'bg-accent-cyan/20' : 'bg-accent-emerald/20'}`}>
                                {workout.icon}
                            </div>
                            <div className="flex-1 text-left">
                                <h3 className="font-semibold text-white">{workout.name}</h3>
                                <p className="text-sm text-dark-400">{workout.exercises.length} exercises • {workout.estimatedDuration} min</p>
                            </div>
                            <svg className="w-5 h-5 text-dark-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    ))}
                </div>
            </section>

            {/* Motivational Quote */}
            <section className="mb-6">
                <div className="glass-card p-5 border-l-4 border-accent-purple">
                    <p className="text-dark-200 italic">"{quote}"</p>
                </div>
            </section>

            {/* Total Stats */}
            <section>
                <h2 className="section-title">Your Journey</h2>
                <div className="glass-card p-5">
                    <div className="flex items-center justify-around text-center">
                        <div>
                            <p className="text-3xl font-bold text-gradient">{totalWorkouts}</p>
                            <p className="text-xs text-dark-400 mt-1">Total Workouts</p>
                        </div>
                        <div className="w-px h-12 bg-dark-700" />
                        <div>
                            <p className="text-3xl font-bold text-gradient-gold">{currentStreak}</p>
                            <p className="text-xs text-dark-400 mt-1">Week Streak</p>
                        </div>
                        <div className="w-px h-12 bg-dark-700" />
                        <div>
                            <p className="text-3xl font-bold text-gradient">{totalWorkouts * 2}</p>
                            <p className="text-xs text-dark-400 mt-1">Hours Trained</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
