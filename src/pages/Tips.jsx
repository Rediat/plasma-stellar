export default function Tips() {
    const quotes = [
        { quote: "The only bad workout is the one that didn't happen.", author: "Unknown" },
        { quote: "Your body can stand almost anything. It's your mind you have to convince.", author: "Unknown" },
        { quote: "The pain you feel today will be the strength you feel tomorrow.", author: "Arnold Schwarzenegger" },
        { quote: "Discipline is doing what needs to be done, even if you don't want to.", author: "Unknown" },
        { quote: "Success isn't always about greatness. It's about consistency.", author: "Dwayne Johnson" },
        { quote: "The body achieves what the mind believes.", author: "Napoleon Hill" },
        { quote: "Wake up with determination. Go to bed with satisfaction.", author: "Unknown" },
        { quote: "No pain, no gain. Shut up and train.", author: "Unknown" },
    ];

    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

    return (
        <div className="min-h-screen pb-24 px-4 pt-6 safe-top">
            {/* Header */}
            <header className="mb-6">
                <h1 className="text-2xl font-bold text-white mb-1">Tips & Guidelines</h1>
                <p className="text-dark-400">Essential knowledge for beginners</p>
            </header>

            {/* Daily Quote */}
            <div className="glass-card p-6 text-center mb-6">
                <div className="text-3xl mb-4">💬</div>
                <p className="text-lg font-medium italic text-white mb-3">
                    "{randomQuote.quote}"
                </p>
                <p className="text-sm text-dark-400">— {randomQuote.author}</p>
            </div>

            {/* Guidelines Section */}
            <h2 className="section-title">Beginner Guidelines</h2>

            {/* Nutrition Card */}
            <div className="rounded-2xl p-6 mb-4 bg-gradient-to-br from-accent-emerald to-green-600">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                    <span>🍎</span> Nutrition Basics
                </h3>
                <ul className="space-y-2 text-white/90 text-sm">
                    <li>• Eat 1.6-2.2g protein per kg bodyweight daily</li>
                    <li>• Consume protein within 2 hours post-workout</li>
                    <li>• Stay hydrated: 3-4 liters water daily</li>
                    <li>• Eat complex carbs for sustained energy</li>
                </ul>
            </div>

            {/* Recovery Card */}
            <div className="rounded-2xl p-6 mb-4 bg-gradient-to-br from-accent-purple to-accent-pink">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                    <span>😴</span> Recovery Tips
                </h3>
                <ul className="space-y-2 text-white/90 text-sm">
                    <li>• Sleep 7-9 hours per night for muscle growth</li>
                    <li>• Take rest days seriously — muscles grow during rest</li>
                    <li>• Stretch for 5-10 min after every workout</li>
                    <li>• Listen to your body and avoid overtraining</li>
                </ul>
            </div>

            {/* Progress Card */}
            <div className="rounded-2xl p-6 mb-4 bg-gradient-to-br from-accent-orange to-yellow-500">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                    <span>📈</span> Progress Tips
                </h3>
                <ul className="space-y-2 text-white/90 text-sm">
                    <li>• Focus on form before adding weight</li>
                    <li>• Progress slowly: 5-10% increase per week</li>
                    <li>• Warm up 5-10 min before every session</li>
                    <li>• Keep a workout log to track progress</li>
                </ul>
            </div>

            {/* Safety Card */}
            <div className="rounded-2xl p-6 mb-6 bg-gradient-to-br from-red-500 to-red-600">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                    <span>⚠️</span> Safety First
                </h3>
                <ul className="space-y-2 text-white/90 text-sm">
                    <li>• Always warm up properly before lifting</li>
                    <li>• Use a spotter for heavy compound lifts</li>
                    <li>• Don't ego lift — use appropriate weight</li>
                    <li>• Stop immediately if you feel sharp pain</li>
                </ul>
            </div>

            {/* Weekly Schedule */}
            <h2 className="section-title">Weekly Schedule</h2>
            <div className="glass-card p-5">
                <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center">
                        <span className="font-semibold text-white">Monday</span>
                        <span className="text-dark-300">Push Day (Chest, Shoulders, Triceps)</span>
                    </div>
                    <div className="border-t border-dark-700" />
                    <div className="flex justify-between items-center">
                        <span className="font-medium text-dark-500">Tuesday</span>
                        <span className="text-dark-500">Rest / Light Cardio</span>
                    </div>
                    <div className="border-t border-dark-700" />
                    <div className="flex justify-between items-center">
                        <span className="font-semibold text-white">Wednesday</span>
                        <span className="text-dark-300">Pull Day (Back, Biceps)</span>
                    </div>
                    <div className="border-t border-dark-700" />
                    <div className="flex justify-between items-center">
                        <span className="font-medium text-dark-500">Thursday</span>
                        <span className="text-dark-500">Rest / Light Cardio</span>
                    </div>
                    <div className="border-t border-dark-700" />
                    <div className="flex justify-between items-center">
                        <span className="font-semibold text-white">Friday</span>
                        <span className="text-dark-300">Leg Day (Quads, Hams, Calves)</span>
                    </div>
                    <div className="border-t border-dark-700" />
                    <div className="flex justify-between items-center">
                        <span className="font-medium text-dark-500">Weekend</span>
                        <span className="text-dark-500">Rest / Active Recovery</span>
                    </div>
                </div>
            </div>

            {/* Rest Time Guide */}
            <h2 className="section-title mt-6">Rest Time Guide</h2>
            <div className="glass-card p-5">
                <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                        <div className="w-16 h-8 rounded-lg bg-accent-cyan/20 flex items-center justify-center text-accent-cyan font-bold text-xs">
                            60-90s
                        </div>
                        <p className="text-dark-300 flex-1">Isolation exercises, light sets</p>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="w-16 h-8 rounded-lg bg-accent-purple/20 flex items-center justify-center text-accent-purple font-bold text-xs">
                            2-3min
                        </div>
                        <p className="text-dark-300 flex-1">Compound movements (Bench, Squat, Deadlift)</p>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="w-16 h-8 rounded-lg bg-accent-orange/20 flex items-center justify-center text-accent-orange font-bold text-xs">
                            3-5min
                        </div>
                        <p className="text-dark-300 flex-1">Heavy strength sets, max effort</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
