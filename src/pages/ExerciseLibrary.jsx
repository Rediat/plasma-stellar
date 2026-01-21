import { useState, useMemo } from 'react';
import { exercises, muscleGroups, searchExercises, getExercisesByCategory } from '../data/exercises';

const categoryColors = {
    'Chest': 'purple',
    'Back': 'cyan',
    'Shoulders': 'pink',
    'Biceps': 'orange',
    'Triceps': 'emerald',
    'Legs': 'cyan',
    'Calves': 'emerald',
    'Chest/Triceps': 'purple',
};

const colorClasses = {
    purple: 'bg-accent-purple/20 text-accent-purple border-accent-purple/30',
    cyan: 'bg-accent-cyan/20 text-accent-cyan border-accent-cyan/30',
    pink: 'bg-accent-pink/20 text-accent-pink border-accent-pink/30',
    orange: 'bg-accent-orange/20 text-accent-orange border-accent-orange/30',
    emerald: 'bg-accent-emerald/20 text-accent-emerald border-accent-emerald/30',
};

export default function ExerciseLibrary() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedExercise, setSelectedExercise] = useState(null);

    const categories = ['All', ...muscleGroups];

    const filteredExercises = useMemo(() => {
        let result = exercises;

        if (searchQuery) {
            result = searchExercises(searchQuery);
        }

        if (selectedCategory !== 'All') {
            result = result.filter(e =>
                e.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
                e.primaryMuscles.some(m => m.toLowerCase().includes(selectedCategory.toLowerCase()))
            );
        }

        return result;
    }, [searchQuery, selectedCategory]);

    return (
        <div className="min-h-screen pb-24 px-4 pt-6 safe-top">
            {/* Header */}
            <header className="mb-6">
                <h1 className="text-2xl font-bold text-white mb-1">Exercise Library</h1>
                <p className="text-dark-400">{exercises.length} exercises with form tips</p>
            </header>

            {/* Search */}
            <div className="relative mb-4">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                    type="text"
                    placeholder="Search exercises..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-field pl-12"
                />
            </div>

            {/* Category Filters */}
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all
              ${selectedCategory === category
                                ? 'bg-accent-purple text-white shadow-lg shadow-accent-purple/25'
                                : 'bg-dark-800/50 text-dark-300 border border-dark-700 hover:bg-dark-700'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Results Count */}
            <p className="text-sm text-dark-400 mb-4">
                Showing {filteredExercises.length} exercise{filteredExercises.length !== 1 ? 's' : ''}
            </p>

            {/* Exercise List */}
            <div className="space-y-3">
                {filteredExercises.map((exercise) => {
                    const color = categoryColors[exercise.category] || 'purple';
                    return (
                        <button
                            key={exercise.id}
                            onClick={() => setSelectedExercise(exercise)}
                            className="w-full p-4 rounded-xl bg-dark-800/50 border border-dark-700 
                        hover:bg-dark-700/50 hover:border-dark-600 transition-all text-left"
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg
                              ${colorClasses[color]?.split(' ')[0] || 'bg-accent-purple/20'}`}>
                                    <span>🏋️</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-white truncate">{exercise.name}</h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${colorClasses[color]}`}>
                                            {exercise.category}
                                        </span>
                                        <span className="text-xs text-dark-400">{exercise.difficulty}</span>
                                    </div>
                                </div>
                                <svg className="w-5 h-5 text-dark-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Exercise Detail Modal */}
            {selectedExercise && (
                <div
                    className="fixed inset-0 z-50 bg-dark-950/90 backdrop-blur-sm flex items-end justify-center"
                    onClick={() => setSelectedExercise(null)}
                >
                    <div
                        className="w-full max-h-[85vh] bg-dark-900 rounded-t-3xl border-t border-dark-700 overflow-y-auto animate-slide-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Handle */}
                        <div className="flex justify-center pt-3 pb-2">
                            <div className="w-10 h-1 rounded-full bg-dark-600" />
                        </div>

                        <div className="px-6 pb-8">
                            {/* Header */}
                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <h2 className="text-xl font-bold text-white mb-1">{selectedExercise.name}</h2>
                                    <div className="flex items-center gap-2">
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium border 
                                   ${colorClasses[categoryColors[selectedExercise.category] || 'purple']}`}>
                                            {selectedExercise.category}
                                        </span>
                                        <span className="text-sm text-dark-400">{selectedExercise.difficulty}</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedExercise(null)}
                                    className="p-2 rounded-xl bg-dark-800 border border-dark-700 text-dark-400 hover:text-white"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            {/* Muscles */}
                            <div className="mb-6">
                                <h3 className="text-sm font-medium text-dark-400 mb-3">Target Muscles</h3>
                                <div className="flex flex-wrap gap-2">
                                    {selectedExercise.primaryMuscles.map((muscle) => (
                                        <span key={muscle} className="badge-purple">{muscle}</span>
                                    ))}
                                    {selectedExercise.secondaryMuscles.map((muscle) => (
                                        <span key={muscle} className="badge bg-dark-700 text-dark-300">{muscle}</span>
                                    ))}
                                </div>
                            </div>

                            {/* Equipment */}
                            <div className="mb-6">
                                <h3 className="text-sm font-medium text-dark-400 mb-3">Equipment</h3>
                                <div className="flex flex-wrap gap-2">
                                    {selectedExercise.equipment.map((item) => (
                                        <span key={item} className="px-3 py-1 rounded-full text-sm bg-dark-800 text-dark-200 border border-dark-700">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Instructions */}
                            <div className="mb-6">
                                <h3 className="text-sm font-medium text-dark-400 mb-3">How To Perform</h3>
                                <ol className="space-y-3">
                                    {selectedExercise.instructions.map((step, index) => (
                                        <li key={index} className="flex gap-3">
                                            <span className="w-6 h-6 rounded-full bg-accent-purple/20 text-accent-purple text-sm font-bold flex items-center justify-center flex-shrink-0">
                                                {index + 1}
                                            </span>
                                            <span className="text-dark-200">{step}</span>
                                        </li>
                                    ))}
                                </ol>
                            </div>

                            {/* Tips */}
                            <div className="mb-6">
                                <h3 className="text-sm font-medium text-dark-400 mb-3">💡 Pro Tips</h3>
                                <ul className="space-y-2">
                                    {selectedExercise.tips.map((tip, index) => (
                                        <li key={index} className="flex gap-2 text-dark-200">
                                            <span className="text-accent-emerald">•</span>
                                            {tip}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Common Mistakes */}
                            <div>
                                <h3 className="text-sm font-medium text-dark-400 mb-3">⚠️ Common Mistakes</h3>
                                <ul className="space-y-2">
                                    {selectedExercise.commonMistakes.map((mistake, index) => (
                                        <li key={index} className="flex gap-2 text-dark-200">
                                            <span className="text-accent-orange">•</span>
                                            {mistake}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
