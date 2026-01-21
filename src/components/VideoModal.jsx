import { useState } from 'react';
import { getVideoUrl, getVideoThumbnail } from '../data/exerciseVideos';

export default function VideoModal({ exerciseId, exerciseName, onClose }) {
    const [isLoading, setIsLoading] = useState(true);
    const videoUrl = getVideoUrl(exerciseId);
    const thumbnailUrl = getVideoThumbnail(exerciseId);

    if (!videoUrl) {
        return (
            <div className="fixed inset-0 z-50 bg-dark-950/95 backdrop-blur-lg flex items-center justify-center p-6">
                <div className="w-full max-w-lg glass-card p-6 text-center">
                    <div className="text-5xl mb-4">🎬</div>
                    <h3 className="text-xl font-bold text-white mb-2">Video Not Available</h3>
                    <p className="text-dark-400 mb-6">Demo video for this exercise is coming soon!</p>
                    <button
                        onClick={onClose}
                        className="px-6 py-3 bg-accent-purple text-white rounded-xl font-medium"
                    >
                        Close
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-50 bg-dark-950/95 backdrop-blur-lg flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-dark-800">
                <h3 className="text-lg font-bold text-white truncate pr-4">{exerciseName}</h3>
                <button
                    onClick={onClose}
                    className="w-10 h-10 rounded-xl bg-dark-800 border border-dark-700 flex items-center justify-center text-dark-400 hover:text-white transition-colors flex-shrink-0"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* Video Container */}
            <div className="flex-1 flex items-center justify-center p-4">
                <div className="w-full max-w-3xl aspect-video relative rounded-2xl overflow-hidden bg-dark-800">
                    {isLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-dark-800">
                            <div className="text-center">
                                <div className="animate-spin w-12 h-12 border-4 border-accent-purple border-t-transparent rounded-full mx-auto mb-4"></div>
                                <p className="text-dark-400">Loading video...</p>
                            </div>
                        </div>
                    )}
                    <iframe
                        src={videoUrl}
                        title={exerciseName}
                        className="w-full h-full"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        onLoad={() => setIsLoading(false)}
                    />
                </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-dark-800">
                <p className="text-center text-dark-400 text-sm">
                    Watch the demonstration and follow along for proper form
                </p>
            </div>
        </div>
    );
}
