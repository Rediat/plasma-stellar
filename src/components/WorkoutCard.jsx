const colorClasses = {
    green: 'from-green-400/20 to-green-500/10 border-green-500/30 hover:border-green-500/50',
    cyan: 'from-cyan-400/20 to-teal-400/10 border-cyan-400/30 hover:border-cyan-400/50',
    emerald: 'from-emerald-400/20 to-teal-400/10 border-emerald-400/30 hover:border-emerald-400/50',
    orange: 'from-orange-400/20 to-amber-500/10 border-orange-400/30 hover:border-orange-400/50',
    purple: 'from-purple-400/20 to-pink-400/10 border-purple-400/30 hover:border-purple-400/50',
};

const iconBgClasses = {
    green: 'bg-green-400/20',
    cyan: 'bg-cyan-400/20',
    emerald: 'bg-emerald-400/20',
    orange: 'bg-orange-400/20',
    purple: 'bg-purple-400/20',
};

export default function WorkoutCard({
    workout,
    onStart,
    isToday = false,
    isCompleted = false,
    dayLabel = null
}) {
    const { name, subtitle, icon, color, exercises, estimatedDuration, muscleGroups } = workout;
    // Default to green if color not found
    const cardColor = colorClasses[color] || colorClasses.green;
    const iconBg = iconBgClasses[color] || iconBgClasses.green;

    return (
        <div
            className={`relative overflow-hidden rounded-2xl border backdrop-blur-lg
                  bg-gradient-to-br ${cardColor}
                  transition-all duration-300 hover:scale-[1.02] hover:shadow-xl
                  ${isCompleted ? 'opacity-60' : ''}`}
        >
            {/* Today badge */}
            {isToday && !isCompleted && (
                <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-400/20 text-green-400 border border-green-400/30">
                        Today
                    </span>
                </div>
            )}

            {/* Completed overlay */}
            {isCompleted && (
                <div className="absolute top-3 right-3">
                    <span className="flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full bg-green-400/20 text-green-400 border border-green-400/30">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Done
                    </span>
                </div>
            )}

            <div className="p-5">
                {/* Day label */}
                {dayLabel && (
                    <p className="text-xs text-neutral-500 mb-2 uppercase tracking-wide font-medium">
                        {dayLabel}
                    </p>
                )}

                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center text-2xl`}>
                        {icon}
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-white">{name}</h3>
                        <p className="text-sm text-neutral-400">{subtitle}</p>
                    </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-4 text-sm text-neutral-500">
                    <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{estimatedDuration} min</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                        </svg>
                        <span>{exercises.length} exercises</span>
                    </div>
                </div>

                {/* Muscle groups */}
                <div className="flex flex-wrap gap-2 mb-5">
                    {muscleGroups.map((muscle) => (
                        <span
                            key={muscle}
                            className="px-2.5 py-1 text-xs font-medium rounded-full bg-neutral-800/50 text-neutral-400 border border-neutral-700"
                        >
                            {muscle}
                        </span>
                    ))}
                </div>

                {/* Start button - Green */}
                <button
                    onClick={() => onStart(workout)}
                    disabled={isCompleted}
                    className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 
                     ${isCompleted
                            ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                            : 'bg-gradient-to-r from-green-400 to-green-500 text-neutral-900 shadow-lg shadow-green-500/25 hover:shadow-xl hover:scale-[1.02] active:scale-95'
                        }`}
                >
                    {isCompleted ? 'Completed' : isToday ? 'Start Workout' : 'Preview Workout'}
                </button>
            </div>
        </div>
    );
}
