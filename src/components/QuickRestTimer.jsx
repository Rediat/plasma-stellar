import { useState, useEffect, useRef } from 'react';

export default function QuickRestTimer({ onComplete }) {
    const [isActive, setIsActive] = useState(false);
    const [seconds, setSeconds] = useState(90);
    const [selectedPreset, setSelectedPreset] = useState(90);
    const intervalRef = useRef(null);

    const presets = [
        { label: '1:00', seconds: 60 },
        { label: '1:30', seconds: 90 },
        { label: '2:00', seconds: 120 },
        { label: '3:00', seconds: 180 },
    ];

    const formatTime = (secs) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const startTimer = (preset) => {
        setSelectedPreset(preset);
        setSeconds(preset);
        setIsActive(true);
    };

    useEffect(() => {
        if (isActive && seconds > 0) {
            intervalRef.current = setInterval(() => {
                setSeconds((prev) => prev - 1);
            }, 1000);
        } else if (seconds === 0 && isActive) {
            setIsActive(false);
            if (navigator.vibrate) {
                navigator.vibrate([200, 100, 200]);
            }
            onComplete?.();
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isActive, seconds, onComplete]);

    const skipRest = () => {
        setIsActive(false);
        setSeconds(selectedPreset);
    };

    if (isActive) {
        return (
            <div className="fixed inset-0 z-50 bg-dark-950 flex flex-col">
                {/* Close Button */}
                <div className="p-4 flex justify-end">
                    <button
                        onClick={skipRest}
                        className="w-10 h-10 rounded-xl bg-dark-800 border border-dark-700 flex items-center justify-center text-dark-400 hover:text-white transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Timer Display */}
                <div className="flex-1 flex flex-col items-center justify-center">
                    <div className="flex items-center gap-2 text-dark-400 mb-4 animate-pulse">
                        <span className="text-2xl">💤</span>
                        <span className="uppercase tracking-wider font-medium">Rest Time</span>
                    </div>

                    <div className="text-7xl font-bold bg-gradient-to-r from-accent-purple to-accent-pink bg-clip-text text-transparent font-mono">
                        {formatTime(seconds)}
                    </div>

                    <p className="text-dark-400 mt-4">Get ready for the next set!</p>
                </div>

                {/* Skip Button */}
                <div className="p-6 safe-bottom">
                    <button
                        onClick={skipRest}
                        className="w-full py-4 bg-gradient-to-r from-accent-purple to-accent-pink text-white font-bold rounded-xl"
                    >
                        Skip Rest →
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="glass-card p-5">
            <div className="mb-4">
                <h3 className="font-semibold text-white">Quick Rest Timer</h3>
                <p className="text-sm text-dark-400">Tap to start rest between sets</p>
            </div>

            <div className="grid grid-cols-4 gap-2">
                {presets.map(({ label, seconds: secs }) => (
                    <button
                        key={secs}
                        onClick={() => startTimer(secs)}
                        className="py-3 px-2 rounded-xl bg-dark-800/50 border border-dark-700 text-dark-300 font-medium
                      hover:bg-dark-700 hover:text-white hover:border-dark-600 transition-all active:scale-95"
                    >
                        {label}
                    </button>
                ))}
            </div>
        </div>
    );
}
