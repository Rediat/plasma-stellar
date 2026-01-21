import { workouts, weeklySchedule } from '../data/workouts';
import WorkoutCard from '../components/WorkoutCard';

const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function WorkoutSchedule({ onStartWorkout }) {
    const today = new Date().getDay();
    const todayIndex = today === 0 ? 6 : today - 1; // Convert to Mon = 0

    const getWorkoutForDay = (schedule) => {
        if (schedule.isRestDay) return null;
        return workouts.find(w => w.id === schedule.workout);
    };

    return (
        <div className="min-h-screen pb-24 px-4 pt-6 safe-top">
            {/* Header */}
            <header className="mb-6">
                <h1 className="text-2xl font-bold text-white mb-1">Workout Schedule</h1>
                <p className="text-dark-400">Your 3-day Push/Pull/Legs split</p>
            </header>

            {/* Week Overview */}
            <div className="flex justify-between mb-8 px-2">
                {weeklySchedule.map((schedule, index) => {
                    const isToday = index === todayIndex;
                    const isWorkoutDay = !schedule.isRestDay;

                    return (
                        <div
                            key={schedule.day}
                            className={`flex flex-col items-center ${isToday ? 'scale-110' : ''} transition-transform`}
                        >
                            <span className={`text-xs font-medium mb-2 ${isToday ? 'text-accent-purple' : 'text-dark-400'}`}>
                                {dayNames[index]}
                            </span>
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all
                  ${isToday
                                        ? 'bg-accent-purple text-white shadow-lg shadow-accent-purple/30'
                                        : isWorkoutDay
                                            ? 'bg-dark-700 text-white border border-dark-600'
                                            : 'bg-dark-800/50 text-dark-500 border border-dark-700'
                                    }`}
                            >
                                {isWorkoutDay ? (
                                    <span className="text-lg">
                                        {workouts.find(w => w.id === schedule.workout)?.icon}
                                    </span>
                                ) : (
                                    <span className="text-xs">🛌</span>
                                )}
                            </div>
                            {isToday && (
                                <div className="w-1.5 h-1.5 rounded-full bg-accent-purple mt-2" />
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Program Info */}
            <div className="glass-card p-5 mb-8">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-purple/20 to-accent-pink/20 flex items-center justify-center">
                        <span className="text-2xl">💪</span>
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-white">Beginner PPL Split</h2>
                        <p className="text-sm text-dark-400">Push • Pull • Legs</p>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-3 rounded-xl bg-dark-800/50">
                        <p className="text-xl font-bold text-accent-purple">3</p>
                        <p className="text-xs text-dark-400">Days/Week</p>
                    </div>
                    <div className="p-3 rounded-xl bg-dark-800/50">
                        <p className="text-xl font-bold text-accent-cyan">2</p>
                        <p className="text-xs text-dark-400">Hours/Session</p>
                    </div>
                    <div className="p-3 rounded-xl bg-dark-800/50">
                        <p className="text-xl font-bold text-accent-emerald">21</p>
                        <p className="text-xs text-dark-400">Exercises</p>
                    </div>
                </div>
            </div>

            {/* Workout Days */}
            <h2 className="section-title">This Week's Workouts</h2>
            <div className="space-y-4">
                {weeklySchedule.map((schedule, index) => {
                    if (schedule.isRestDay) return null;

                    const workout = getWorkoutForDay(schedule);
                    if (!workout) return null;

                    const isToday = index === todayIndex;
                    const isPast = index < todayIndex;

                    return (
                        <WorkoutCard
                            key={schedule.day}
                            workout={workout}
                            onStart={onStartWorkout}
                            isToday={isToday}
                            dayLabel={schedule.day}
                        />
                    );
                })}
            </div>

            {/* Rest Days Info */}
            <div className="mt-8 p-5 rounded-2xl bg-dark-800/30 border border-dark-700">
                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-dark-700 flex items-center justify-center">
                        <span className="text-xl">💤</span>
                    </div>
                    <div>
                        <h3 className="font-semibold text-white mb-1">Rest Days Matter</h3>
                        <p className="text-sm text-dark-400">
                            Your muscles grow during rest. Take your 4 rest days seriously -
                            sleep well, eat protein, and stay hydrated!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
