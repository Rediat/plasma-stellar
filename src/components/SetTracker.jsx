import { useState } from 'react';

export default function SetTracker({
    totalSets,
    completedSets,
    currentSet,
    onSetComplete,
    onSetClick
}) {
    return (
        <div className="flex items-center justify-center gap-3">
            {Array.from({ length: totalSets }, (_, i) => {
                const setNumber = i + 1;
                const isCompleted = setNumber <= completedSets;
                const isCurrent = setNumber === currentSet;

                return (
                    <button
                        key={i}
                        onClick={() => onSetClick?.(setNumber)}
                        className={`
              w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg
              transition-all duration-300 
              ${isCompleted
                                ? 'bg-accent-emerald/20 text-accent-emerald border-2 border-accent-emerald/50'
                                : isCurrent
                                    ? 'bg-accent-purple/20 text-accent-purple border-2 border-accent-purple animate-pulse-slow shadow-lg shadow-accent-purple/20'
                                    : 'bg-dark-800/50 text-dark-400 border-2 border-dark-700 hover:border-dark-500'
                            }
            `}
                    >
                        {isCompleted ? (
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        ) : (
                            setNumber
                        )}
                    </button>
                );
            })}
        </div>
    );
}

export function SetLogger({
    setNumber,
    onLog,
    lastWeight = null,
    weightUnit = 'kg'
}) {
    const [weight, setWeight] = useState(lastWeight || '');
    const [reps, setReps] = useState('');

    const handleLog = () => {
        if (weight && reps) {
            onLog({
                set: setNumber,
                weight: parseFloat(weight),
                reps: parseInt(reps),
            });
            setReps('');
        }
    };

    return (
        <div className="p-4 rounded-xl bg-dark-800/50 border border-dark-700">
            <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-medium text-dark-300">Set {setNumber}</span>
                {lastWeight && (
                    <span className="text-xs text-dark-500">
                        (Last: {lastWeight} {weightUnit})
                    </span>
                )}
            </div>

            <div className="flex items-center gap-3">
                <div className="flex-1">
                    <label className="text-xs text-dark-400 mb-1 block">Weight ({weightUnit})</label>
                    <input
                        type="number"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        placeholder="0"
                        className="w-full px-3 py-2 bg-dark-900/50 border border-dark-600 rounded-lg text-white text-center
                      focus:outline-none focus:border-accent-purple/50 transition-colors"
                    />
                </div>
                <div className="flex-1">
                    <label className="text-xs text-dark-400 mb-1 block">Reps</label>
                    <input
                        type="number"
                        value={reps}
                        onChange={(e) => setReps(e.target.value)}
                        placeholder="0"
                        className="w-full px-3 py-2 bg-dark-900/50 border border-dark-600 rounded-lg text-white text-center
                      focus:outline-none focus:border-accent-purple/50 transition-colors"
                    />
                </div>
                <button
                    onClick={handleLog}
                    disabled={!weight || !reps}
                    className="mt-5 px-4 py-2 bg-accent-emerald text-white rounded-lg font-medium
                    disabled:opacity-50 disabled:cursor-not-allowed
                    transition-all duration-200 hover:bg-accent-emerald/80 active:scale-95"
                >
                    Log
                </button>
            </div>
        </div>
    );
}
