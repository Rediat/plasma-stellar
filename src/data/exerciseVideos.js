// Exercise video mapping - YouTube video IDs for exercise demonstrations
// These are popular fitness channel tutorial videos

export const exerciseVideos = {
    // Chest exercises
    'bench-press': 'rT7DgCr-3pg',           // Bench Press tutorial
    'incline-db-press': '8iPEnn-ltC8',      // Incline DB Press (ScottHermanFitness)

    // Shoulder exercises  
    'overhead-press': 'QAQ64hK4Xxs',        // Overhead Press
    'lateral-raises': 'PzsMitRdI_8',        // Lateral Raises

    // Tricep exercises
    'tricep-pushdowns': '2-LAMcpzODU',      // Tricep Pushdowns
    'overhead-tricep': 'YbX7Wd8jQ-Q',       // Overhead Tricep Extension
    'dips': 'wjUmnZH528Y',                   // Dips

    // Back exercises
    'deadlifts': 'op9kVnSso6Q',             // Deadlift tutorial
    'pullups': 'eGo4IYlbE5g',               // Pull-ups
    'barbell-rows': 'kBWAon7ItDw',          // Barbell Rows
    'cable-rows': 'GZbfZ033f74',            // Seated Cable Rows
    'face-pulls': 'rep-qVOkqgk',            // Face Pulls

    // Bicep exercises
    'barbell-curls': 'kwG2ipFRgfo',         // Barbell Curls
    'hammer-curls': 'TwD-YGVP4Bk',          // Hammer Curls

    // Leg exercises
    'squats': 'Dy28eq2PjcM',                // Barbell Squats
    'leg-press': 'IZxyjW7MPJQ',             // Leg Press
    'romanian-deadlifts': 'JCXUYuzwNrM',    // Romanian Deadlifts
    'leg-curls': 'ELOCsoDSmrg',             // Leg Curls
    'leg-extensions': 'YyvSfVjQeL0',        // Leg Extensions

    // Calf exercises
    'standing-calf-raises': 'gwLzBJYoWlI',  // Standing Calf Raises
    'seated-calf-raises': 'JbyjNymZOt0',    // Seated Calf Raises
};

export const getVideoUrl = (exerciseId) => {
    const videoId = exerciseVideos[exerciseId];
    if (!videoId) return null;
    return `https://www.youtube.com/embed/${videoId}`;
};

export const getVideoThumbnail = (exerciseId) => {
    const videoId = exerciseVideos[exerciseId];
    if (!videoId) return null;
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
};
