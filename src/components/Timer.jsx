import { useState, useEffect, useCallback, useRef } from 'react';

export default function Timer({ initialSeconds = 90, onComplete, autoStart = false }) {
    const [seconds, setSeconds] = useState(initialSeconds);
    const [isRunning, setIsRunning] = useState(autoStart);
    const [selectedPreset, setSelectedPreset] = useState(initialSeconds);
    const intervalRef = useRef(null);

    const presets = [60, 90, 120, 180];

    const progress = ((initialSeconds - seconds) / initialSeconds) * 100;
    const circumference = 2 * Math.PI * 54;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    const formatTime = (secs) => {
        const mins = Math.floor(secs / 60);
        const remainingSecs = secs % 60;
        return `${mins}:${remainingSecs.toString().padStart(2, '0')}`;
    };

    const start = useCallback(() => {
        setIsRunning(true);
    }, []);

    const pause = useCallback(() => {
        setIsRunning(false);
    }, []);

    const reset = useCallback(() => {
        setIsRunning(false);
        setSeconds(selectedPreset);
    }, [selectedPreset]);

    const selectPreset = (preset) => {
        setSelectedPreset(preset);
        setSeconds(preset);
        setIsRunning(false);
    };

    useEffect(() => {
        if (isRunning && seconds > 0) {
            intervalRef.current = setInterval(() => {
                setSeconds((prev) => prev - 1);
            }, 1000);
        } else if (seconds === 0) {
            setIsRunning(false);
            if (onComplete) {
                onComplete();
            }
            // Vibrate if supported
            if (navigator.vibrate) {
                navigator.vibrate([200, 100, 200]);
            }
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isRunning, seconds, onComplete]);

    return (
        <div className="flex flex-col items-center gap-6">
            {/* Circular Timer */}
            <div className="relative w-36 h-36">
                <svg className="w-full h-full transform -rotate-90">
                    {/* Background circle */}
                    <circle
                        cx="72"
                        cy="72"
                        r="54"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-dark-800"
                    />
                    {/* Progress circle */}
                    <circle
                        cx="72"
                        cy="72"
                        r="54"
                        fill="none"
                        stroke="url(#timerGradient)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        className="transition-all duration-1000 ease-linear"
                    />
                    <defs>
                        <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#a855f7" />
                            <stop offset="100%" stopColor="#ec4899" />
                        </linearGradient>
                    </defs>
                </svg>
                {/* Time display */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-3xl font-bold ${seconds <= 10 ? 'text-accent-pink animate-pulse' : 'text-white'}`}>
                        {formatTime(seconds)}
                    </span>
                    <span className="text-xs text-dark-400 mt-1">
                        {isRunning ? 'Rest Time' : seconds === 0 ? 'Done!' : 'Paused'}
                    </span>
                </div>
            </div>

            {/* Preset buttons */}
            <div className="flex gap-2">
                {presets.map((preset) => (
                    <button
                        key={preset}
                        onClick={() => selectPreset(preset)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200
              ${selectedPreset === preset
                                ? 'bg-accent-purple/20 text-accent-purple border border-accent-purple/50'
                                : 'bg-dark-800/50 text-dark-300 border border-dark-700 hover:bg-dark-700'
                            }`}
                    >
                        {preset}s
                    </button>
                ))}
            </div>

            {/* Control buttons */}
            <div className="flex gap-3">
                {!isRunning ? (
                    <button
                        onClick={start}
                        disabled={seconds === 0}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-purple to-accent-pink 
                       text-white font-semibold rounded-xl shadow-lg shadow-accent-purple/25 
                       transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95
                       disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                        </svg>
                        Start
                    </button>
                ) : (
                    <button
                        onClick={pause}
                        className="flex items-center gap-2 px-6 py-3 bg-dark-700 text-white font-semibold 
                       rounded-xl border border-dark-600 transition-all duration-300 
                       hover:bg-dark-600 active:scale-95"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        Pause
                    </button>
                )}
                <button
                    onClick={reset}
                    className="flex items-center gap-2 px-4 py-3 bg-dark-800/50 text-dark-300 
                     rounded-xl border border-dark-700 transition-all duration-300 
                     hover:bg-dark-700 hover:text-white active:scale-95"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
