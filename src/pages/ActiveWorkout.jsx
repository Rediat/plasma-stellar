import { useState, useEffect } from 'react';
import ExerciseCard from '../components/ExerciseCard';
import SetTracker from '../components/SetTracker';
import Timer from '../components/Timer';
import ProgressRing from '../components/ProgressRing';
import VideoModal from '../components/VideoModal';
import { useWorkoutHistory, useExerciseProgress } from '../hooks/useLocalStorage';

export default function ActiveWorkout({ workout, onComplete, onExit }) {
    const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
    const [completedExercises, setCompletedExercises] = useState([]);
    const [currentSetIndex, setCurrentSetIndex] = useState(1);
    const [completedSets, setCompletedSets] = useState(0);
    const [showTimer, setShowTimer] = useState(false);
    const [sessionStartTime] = useState(Date.now());
    const [showExerciseList, setShowExerciseList] = useState(false);
    const [showExitModal, setShowExitModal] = useState(false);
    const [showVideo, setShowVideo] = useState(false);


    const { addWorkout } = useWorkoutHistory();
    const { logSet, getLastWeight } = useExerciseProgress();

    const exercises = workout.exercises;
    const currentExercise = exercises[currentExerciseIndex];
    const totalExercises = exercises.length;
    const overallProgress = ((completedExercises.length) / totalExercises) * 100;

    const handleSetComplete = () => {
        if (completedSets < currentExercise.sets - 1) {
            setCompletedSets(prev => prev + 1);
            setCurrentSetIndex(prev => prev + 1);
            setShowTimer(true);
        } else {
            // Exercise complete
            handleExerciseComplete();
        }
    };

    const handleExerciseComplete = () => {
        setCompletedExercises(prev => [...prev, currentExercise.id]);

        if (currentExerciseIndex < totalExercises - 1) {
            setCurrentExerciseIndex(prev => prev + 1);
            setCurrentSetIndex(1);
            setCompletedSets(0);
            setShowTimer(false);
        } else {
            // Workout complete!
            handleWorkoutComplete();
        }
    };

    const handleWorkoutComplete = () => {
        const duration = Math.round((Date.now() - sessionStartTime) / 1000 / 60);

        addWorkout({
            workoutId: workout.id,
            workoutName: workout.name,
            duration,
            exercisesCompleted: completedExercises.length + 1,
            totalExercises: totalExercises,
        });

        onComplete?.({
            workout,
            duration,
            completedExercises: completedExercises.length + 1,
        });
    };

    const handleExerciseSelect = (index) => {
        setCurrentExerciseIndex(index);
        setCurrentSetIndex(1);
        setCompletedSets(0);
        setShowTimer(false);
        setShowExerciseList(false);
    };

    const skipExercise = () => {
        if (currentExerciseIndex < totalExercises - 1) {
            setCurrentExerciseIndex(prev => prev + 1);
            setCurrentSetIndex(1);
            setCompletedSets(0);
            setShowTimer(false);
        }
    };

    const formatDuration = (ms) => {
        const minutes = Math.floor(ms / 1000 / 60);
        const seconds = Math.floor((ms / 1000) % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setElapsed(Date.now() - sessionStartTime);
        }, 1000);
        return () => clearInterval(interval);
    }, [sessionStartTime]);

    return (
        <div className="min-h-screen bg-dark-950">
            {/* Header */}
            <header className="sticky top-0 z-40 bg-dark-950/90 backdrop-blur-lg border-b border-dark-800 px-4 py-4 safe-top">
                <div className="flex items-center justify-between mb-3">
                    <button
                        onClick={() => setShowExitModal(true)}
                        className="p-2 rounded-xl bg-dark-800/50 border border-dark-700 text-dark-300 hover:text-white transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <div className="text-center">
                        <h1 className="text-lg font-bold text-white">{workout.name}</h1>
                        <p className="text-xs text-dark-400">{formatDuration(elapsed)} elapsed</p>
                    </div>

                    <button
                        onClick={() => setShowExerciseList(!showExerciseList)}
                        className="p-2 rounded-xl bg-dark-800/50 border border-dark-700 text-dark-300 hover:text-white transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>

                {/* Progress bar */}
                <div className="progress-bar">
                    <div
                        className="progress-bar-fill"
                        style={{ width: `${overallProgress}%` }}
                    />
                </div>
                <div className="flex justify-between mt-2 text-xs text-dark-400">
                    <span>Exercise {currentExerciseIndex + 1} of {totalExercises}</span>
                    <span>{Math.round(overallProgress)}% complete</span>
                </div>
            </header>

            {/* Exercise List Drawer */}
            {showExerciseList && (
                <div className="fixed inset-0 z-50 bg-dark-950/80 backdrop-blur-sm" onClick={() => setShowExerciseList(false)}>
                    <div
                        className="absolute right-0 top-0 bottom-0 w-80 bg-dark-900 border-l border-dark-700 p-4 overflow-y-auto"
                        onClick={e => e.stopPropagation()}
                    >
                        <h3 className="text-lg font-bold text-white mb-4">Exercises</h3>
                        <div className="space-y-2">
                            {exercises.map((exercise, index) => (
                                <ExerciseCard
                                    key={exercise.id}
                                    exercise={exercise}
                                    compact
                                    isActive={index === currentExerciseIndex}
                                    isCompleted={completedExercises.includes(exercise.id)}
                                    onClick={() => handleExerciseSelect(index)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="px-4 py-6">
                {showTimer ? (
                    /* Timer View */
                    <div className="flex flex-col items-center justify-center min-h-[60vh]">
                        <p className="text-dark-400 mb-2">Rest before next set</p>
                        <h2 className="text-xl font-bold text-white mb-8">Set {currentSetIndex} of {currentExercise.sets}</h2>

                        <Timer
                            initialSeconds={currentExercise.restSeconds}
                            onComplete={() => setShowTimer(false)}
                            autoStart
                        />

                        <button
                            onClick={() => setShowTimer(false)}
                            className="mt-8 px-6 py-3 bg-dark-800 text-white rounded-xl border border-dark-600 
                        hover:bg-dark-700 transition-colors"
                        >
                            Skip Rest
                        </button>
                    </div>
                ) : (
                    /* Exercise View */
                    <div className="animate-fade-in">
                        {/* Current Exercise */}
                        <div className="mb-4">
                            <ExerciseCard exercise={currentExercise} isActive />
                        </div>

                        {/* Watch Video Button */}
                        <button
                            onClick={() => setShowVideo(true)}
                            className="w-full mb-6 py-3 flex items-center justify-center gap-3 rounded-xl 
                                       bg-gradient-to-r from-red-500/20 to-red-600/20 
                                       border border-red-500/30 text-red-400
                                       hover:from-red-500/30 hover:to-red-600/30 transition-all"
                        >
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                            </svg>
                            <span className="font-semibold">Watch Demo Video</span>
                        </button>

                        {/* Set Tracker */}
                        <div className="mb-8">
                            <h3 className="text-sm font-medium text-dark-400 mb-4 text-center">Track Your Sets</h3>
                            <SetTracker
                                totalSets={currentExercise.sets}
                                completedSets={completedSets}
                                currentSet={currentSetIndex}
                                onSetClick={(set) => {
                                    if (set <= completedSets + 1) {
                                        setCurrentSetIndex(set);
                                    }
                                }}
                            />
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-3">
                            <button
                                onClick={handleSetComplete}
                                className="w-full py-4 bg-gradient-to-r from-accent-purple to-accent-pink text-white 
                          font-bold text-lg rounded-xl shadow-lg shadow-accent-purple/25 
                          hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
                            >
                                {completedSets < currentExercise.sets - 1
                                    ? `Complete Set ${currentSetIndex}`
                                    : 'Finish Exercise ✓'}
                            </button>

                            <div className="flex gap-3">
                                <button
                                    onClick={skipExercise}
                                    disabled={currentExerciseIndex >= totalExercises - 1}
                                    className="flex-1 py-3 bg-dark-800 text-dark-300 rounded-xl border border-dark-700
                            hover:bg-dark-700 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed
                            transition-all"
                                >
                                    Skip Exercise
                                </button>
                                <button
                                    onClick={() => setShowTimer(true)}
                                    className="flex-1 py-3 bg-dark-800 text-dark-300 rounded-xl border border-dark-700
                            hover:bg-dark-700 hover:text-white transition-all flex items-center justify-center gap-2"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Timer
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* Bottom Stats */}
            <div className="fixed bottom-0 left-0 right-0 bg-dark-900/90 backdrop-blur-lg border-t border-dark-800 px-4 py-4 safe-bottom">
                <div className="flex items-center justify-around">
                    <div className="text-center">
                        <p className="text-lg font-bold text-accent-purple">{completedExercises.length}</p>
                        <p className="text-xs text-dark-400">Completed</p>
                    </div>
                    <ProgressRing progress={overallProgress} size={50} strokeWidth={4} color="purple">
                        <span className="text-xs font-bold text-white">{Math.round(overallProgress)}%</span>
                    </ProgressRing>
                    <div className="text-center">
                        <p className="text-lg font-bold text-accent-cyan">{totalExercises - completedExercises.length}</p>
                        <p className="text-xs text-dark-400">Remaining</p>
                    </div>
                </div>
            </div>

            {/* Exit Confirmation Modal */}
            {showExitModal && (
                <div className="fixed inset-0 z-50 bg-dark-950/90 backdrop-blur-lg flex items-center justify-center p-6">
                    <div className="w-full max-w-sm glass-card p-6 text-center animate-scale-in">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent-orange/20 flex items-center justify-center">
                            <svg className="w-8 h-8 text-accent-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Exit Workout?</h3>
                        <p className="text-dark-400 mb-6">Your progress will be lost. Are you sure you want to exit?</p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowExitModal(false)}
                                className="flex-1 py-3 bg-dark-800 text-white rounded-xl border border-dark-600 hover:bg-dark-700 transition-all"
                            >
                                Continue
                            </button>
                            <button
                                onClick={onExit}
                                className="flex-1 py-3 bg-accent-orange text-white rounded-xl hover:bg-accent-orange/80 transition-all"
                            >
                                Exit
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Video Modal */}
            {showVideo && (
                <VideoModal
                    exerciseId={currentExercise.id}
                    exerciseName={currentExercise.name}
                    onClose={() => setShowVideo(false)}
                />
            )}
        </div>
    );
}


