import { useState } from 'react';
import BottomNav from './components/BottomNav';
import Dashboard from './pages/Dashboard';
import WorkoutSchedule from './pages/WorkoutSchedule';
import Progress from './pages/Progress';
import Tips from './pages/Tips';
import ActiveWorkout from './pages/ActiveWorkout';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeWorkout, setActiveWorkout] = useState(null);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [completionData, setCompletionData] = useState(null);

  const handleStartWorkout = (workout) => {
    setActiveWorkout(workout);
  };

  const handleExitWorkout = () => {
    setActiveWorkout(null);
  };


  const handleCompleteWorkout = (data) => {
    setCompletionData(data);
    setShowCompletionModal(true);
    setActiveWorkout(null);
  };

  const closeCompletionModal = () => {
    setShowCompletionModal(false);
    setCompletionData(null);
    setActiveTab('home');
  };

  // Show Active Workout screen when a workout is in progress
  if (activeWorkout) {
    return (
      <ActiveWorkout
        workout={activeWorkout}
        onComplete={handleCompleteWorkout}
        onExit={handleExitWorkout}
      />
    );
  }

  return (
    <div className="min-h-screen bg-dark-950">
      {/* Page Content */}
      <main>
        {activeTab === 'home' && (
          <Dashboard
            onStartWorkout={handleStartWorkout}
            onNavigate={setActiveTab}
          />
        )}
        {activeTab === 'workouts' && (
          <WorkoutSchedule onStartWorkout={handleStartWorkout} />
        )}
        {activeTab === 'progress' && (
          <Progress />
        )}
        {activeTab === 'tips' && (
          <Tips />
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Workout Completion Modal */}
      {showCompletionModal && completionData && (
        <div className="fixed inset-0 z-50 bg-dark-950/95 backdrop-blur-lg flex items-center justify-center p-6">
          <div className="w-full max-w-sm glass-card p-8 text-center animate-scale-in">
            {/* Celebration Icon */}
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-accent-purple/20 to-accent-pink/20 flex items-center justify-center">
              <span className="text-5xl">🎉</span>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-white mb-2">Workout Complete!</h2>
            <p className="text-dark-400 mb-6">Amazing work! You crushed it! 💪</p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-dark-800/50 border border-dark-700">
                <p className="text-2xl font-bold text-accent-purple">{completionData.duration}</p>
                <p className="text-xs text-dark-400">Minutes</p>
              </div>
              <div className="p-4 rounded-xl bg-dark-800/50 border border-dark-700">
                <p className="text-2xl font-bold text-accent-cyan">{completionData.completedExercises}</p>
                <p className="text-xs text-dark-400">Exercises</p>
              </div>
            </div>

            {/* Workout Name */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-accent-purple/10 to-accent-pink/10 border border-accent-purple/20 mb-6">
              <p className="text-sm text-dark-400 mb-1">Completed</p>
              <p className="text-lg font-semibold text-white">{completionData.workout.name}</p>
            </div>

            {/* Close Button */}
            <button
              onClick={closeCompletionModal}
              className="w-full py-4 bg-gradient-to-r from-accent-purple to-accent-pink text-white 
                        font-bold text-lg rounded-xl shadow-lg shadow-accent-purple/25 
                        hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
