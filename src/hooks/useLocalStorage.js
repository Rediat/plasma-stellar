import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
    // Get stored value or use initial value
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(`Error reading localStorage key "${key}":`, error);
            return initialValue;
        }
    });

    // Update localStorage when state changes
    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.error(`Error setting localStorage key "${key}":`, error);
        }
    }, [key, storedValue]);

    return [storedValue, setStoredValue];
}

// Helper hook for workout history
export function useWorkoutHistory() {
    const [history, setHistory] = useLocalStorage('workout_history', []);

    const addWorkout = (workout) => {
        const newEntry = {
            id: Date.now(),
            date: new Date().toISOString(),
            ...workout,
        };
        setHistory((prev) => [newEntry, ...prev]);
        return newEntry;
    };

    const getRecentWorkouts = (count = 10) => {
        return history.slice(0, count);
    };

    const getWorkoutsByType = (workoutId) => {
        return history.filter((w) => w.workoutId === workoutId);
    };

    const getTotalWorkouts = () => history.length;

    const getCurrentStreak = () => {
        if (history.length === 0) return 0;

        let streak = 0;
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Check if there's a workout today or yesterday to start the streak
        const lastWorkout = new Date(history[0].date);
        lastWorkout.setHours(0, 0, 0, 0);

        const diffDays = Math.floor((today - lastWorkout) / (1000 * 60 * 60 * 24));
        if (diffDays > 1) return 0; // Streak is broken

        // Count consecutive workout days (considering rest days)
        const workoutDates = new Set(
            history.map((w) => {
                const d = new Date(w.date);
                d.setHours(0, 0, 0, 0);
                return d.getTime();
            })
        );

        // For a 3-day-per-week program, we check weeks, not days
        const thisWeekStart = new Date(today);
        thisWeekStart.setDate(today.getDate() - today.getDay() + 1); // Monday
        thisWeekStart.setHours(0, 0, 0, 0);

        let weekStart = thisWeekStart;
        while (true) {
            const weekEnd = new Date(weekStart);
            weekEnd.setDate(weekStart.getDate() + 6);

            const workoutsThisWeek = history.filter((w) => {
                const d = new Date(w.date);
                return d >= weekStart && d <= weekEnd;
            });

            if (workoutsThisWeek.length > 0) {
                streak++;
                weekStart.setDate(weekStart.getDate() - 7);
            } else {
                break;
            }
        }

        return streak;
    };

    const clearHistory = () => {
        setHistory([]);
        // Also clear related localStorage items
        localStorage.removeItem('exercise_progress');
    };

    return {
        history,
        addWorkout,
        getRecentWorkouts,
        getWorkoutsByType,
        getTotalWorkouts,
        getCurrentStreak,
        clearHistory,
    };
}


// Helper hook for exercise progress tracking
export function useExerciseProgress() {
    const [progress, setProgress] = useLocalStorage('exercise_progress', {});

    const logSet = (exerciseId, weight, reps, date = new Date().toISOString()) => {
        setProgress((prev) => ({
            ...prev,
            [exerciseId]: [
                ...(prev[exerciseId] || []),
                { weight, reps, date },
            ],
        }));
    };

    const getExerciseHistory = (exerciseId) => {
        return progress[exerciseId] || [];
    };

    const getPersonalRecord = (exerciseId) => {
        const history = progress[exerciseId] || [];
        if (history.length === 0) return null;

        return history.reduce((pr, entry) => {
            const volume = entry.weight * entry.reps;
            const prVolume = pr.weight * pr.reps;
            return volume > prVolume ? entry : pr;
        });
    };

    const getLastWeight = (exerciseId) => {
        const history = progress[exerciseId] || [];
        if (history.length === 0) return null;
        return history[history.length - 1].weight;
    };

    return {
        progress,
        logSet,
        getExerciseHistory,
        getPersonalRecord,
        getLastWeight,
    };
}

// Helper hook for user settings
export function useSettings() {
    const [settings, setSettings] = useLocalStorage('app_settings', {
        defaultRestTime: 90,
        soundEnabled: true,
        vibrationEnabled: true,
        theme: 'dark',
        weightUnit: 'kg',
    });

    const updateSetting = (key, value) => {
        setSettings((prev) => ({ ...prev, [key]: value }));
    };

    return { settings, updateSetting };
}
