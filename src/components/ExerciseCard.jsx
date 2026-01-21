export default function ExerciseCard({
    exercise,
    onClick,
    isActive = false,
    isCompleted = false,
    compact = false
}) {
    const { name, sets, reps, restSeconds, muscleGroup, notes } = exercise;

    if (compact) {
        return (
            <button
                onClick={() => onClick?.(exercise)}
                className={`w-full p-4 rounded-xl text-left transition-all duration-300
                   ${isActive
                        ? 'bg-accent-purple/20 border-2 border-accent-purple/50'
                        : isCompleted
                            ? 'bg-dark-800/30 border border-dark-700/50 opacity-60'
                            : 'bg-dark-800/50 border border-dark-700 hover:bg-dark-700/50 hover:border-dark-600'
                    }`}
            >
                <div className="flex items-center gap-3">
                    {/* Status indicator */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                          ${isCompleted
                            ? 'bg-accent-emerald/20 text-accent-emerald'
                            : isActive
                                ? 'bg-accent-purple/20 text-accent-purple animate-pulse'
                                : 'bg-dark-700 text-dark-400'}`}>
                        {isCompleted ? (
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        ) : (
                            <span className="text-xs font-semibold">{sets}</span>
                        )}
                    </div>

                    <div className="flex-1 min-w-0">
                        <h4 className={`font-medium truncate ${isCompleted ? 'text-dark-400' : 'text-white'}`}>
                            {name}
                        </h4>
                        <p className="text-sm text-dark-400">
                            {sets} × {reps}
                        </p>
                    </div>

                    {isActive && (
                        <svg className="w-5 h-5 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    )}
                </div>
            </button>
        );
    }

    return (
        <div
            onClick={() => onClick?.(exercise)}
            className={`p-5 rounded-2xl transition-all duration-300 cursor-pointer
                 ${isActive
                    ? 'bg-gradient-to-br from-accent-purple/20 to-accent-pink/10 border-2 border-accent-purple/50 shadow-lg shadow-accent-purple/10'
                    : isCompleted
                        ? 'bg-dark-800/30 border border-dark-700/50'
                        : 'bg-dark-800/50 border border-dark-700 hover:bg-dark-700/50 hover:border-dark-600'
                }`}
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <div>
                    <h3 className={`text-lg font-semibold ${isCompleted ? 'text-dark-400' : 'text-white'}`}>
                        {name}
                    </h3>
                    <p className="text-sm text-dark-400">{muscleGroup}</p>
                </div>
                {isCompleted && (
                    <div className="w-8 h-8 rounded-full bg-accent-emerald/20 text-accent-emerald flex items-center justify-center">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    </div>
                )}
            </div>

            {/* Sets and Reps */}
            <div className="flex items-center gap-6 mb-4">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-accent-purple/10 flex items-center justify-center">
                        <span className="text-lg font-bold text-accent-purple">{sets}</span>
                    </div>
                    <div className="text-sm">
                        <p className="text-dark-400">Sets</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 flex items-center justify-center">
                        <span className="text-lg font-bold text-accent-cyan">{reps}</span>
                    </div>
                    <div className="text-sm">
                        <p className="text-dark-400">Reps</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-accent-emerald/10 flex items-center justify-center">
                        <span className="text-lg font-bold text-accent-emerald">{restSeconds}s</span>
                    </div>
                    <div className="text-sm">
                        <p className="text-dark-400">Rest</p>
                    </div>
                </div>
            </div>

            {/* Notes */}
            {notes && (
                <div className="p-3 rounded-xl bg-dark-900/50 border border-dark-700">
                    <p className="text-sm text-dark-300">
                        <span className="text-accent-purple">💡</span> {notes}
                    </p>
                </div>
            )}
        </div>
    );
}
