// Beginner 3-Day Push/Pull/Legs Workout Program
// Designed for 2-hour sessions, 3 times per week

export const workoutProgram = {
    name: "Beginner PPL",
    description: "A balanced Push/Pull/Legs split perfect for beginners",
    daysPerWeek: 3,
    sessionDuration: 120, // minutes
    restDays: [2, 4, 6, 7], // Tuesday, Thursday, Saturday, Sunday
};

export const workouts = [
    {
        id: "push",
        name: "Push Day",
        subtitle: "Chest, Shoulders & Triceps",
        icon: "💪",
        color: "purple",
        muscleGroups: ["Chest", "Shoulders", "Triceps"],
        estimatedDuration: 120,
        dayOfWeek: 1, // Monday
        exercises: [
            {
                id: "bench-press",
                name: "Barbell Bench Press",
                sets: 4,
                reps: "8-10",
                restSeconds: 120,
                muscleGroup: "Chest",
                equipment: "Barbell, Bench",
                notes: "Keep your feet flat, arch your back slightly, and grip shoulder-width apart.",
            },
            {
                id: "incline-db-press",
                name: "Incline Dumbbell Press",
                sets: 3,
                reps: "10-12",
                restSeconds: 90,
                muscleGroup: "Upper Chest",
                equipment: "Dumbbells, Incline Bench",
                notes: "Set bench to 30-45 degrees. Control the weight on the way down.",
            },
            {
                id: "overhead-press",
                name: "Overhead Press",
                sets: 4,
                reps: "8-10",
                restSeconds: 120,
                muscleGroup: "Shoulders",
                equipment: "Barbell",
                notes: "Keep core tight. Press straight up and slightly back at the top.",
            },
            {
                id: "lateral-raises",
                name: "Lateral Raises",
                sets: 3,
                reps: "12-15",
                restSeconds: 60,
                muscleGroup: "Side Delts",
                equipment: "Dumbbells",
                notes: "Lead with your elbows. Slight bend in arms. Control the movement.",
            },
            {
                id: "tricep-pushdowns",
                name: "Tricep Pushdowns",
                sets: 3,
                reps: "10-12",
                restSeconds: 60,
                muscleGroup: "Triceps",
                equipment: "Cable Machine",
                notes: "Keep elbows pinned to your sides. Squeeze at the bottom.",
            },
            {
                id: "overhead-tricep",
                name: "Overhead Tricep Extension",
                sets: 3,
                reps: "10-12",
                restSeconds: 60,
                muscleGroup: "Triceps",
                equipment: "Dumbbell or Cable",
                notes: "Keep elbows pointed forward. Full stretch at the bottom.",
            },
            {
                id: "dips",
                name: "Dips",
                sets: 2,
                reps: "Max",
                restSeconds: 90,
                muscleGroup: "Chest/Triceps",
                equipment: "Dip Bars",
                notes: "Lean forward for chest focus. Stay upright for tricep focus.",
            },
        ],
    },
    {
        id: "pull",
        name: "Pull Day",
        subtitle: "Back & Biceps",
        icon: "🏋️",
        color: "cyan",
        muscleGroups: ["Back", "Biceps", "Rear Delts"],
        estimatedDuration: 120,
        dayOfWeek: 3, // Wednesday
        exercises: [
            {
                id: "deadlifts",
                name: "Deadlifts",
                sets: 4,
                reps: "6-8",
                restSeconds: 180,
                muscleGroup: "Back/Hamstrings",
                equipment: "Barbell",
                notes: "Keep back straight. Push through heels. Engage lats.",
            },
            {
                id: "pullups",
                name: "Pull-ups / Lat Pulldown",
                sets: 4,
                reps: "8-10",
                restSeconds: 90,
                muscleGroup: "Lats",
                equipment: "Pull-up Bar / Cable Machine",
                notes: "Full stretch at top. Squeeze shoulder blades at bottom.",
            },
            {
                id: "barbell-rows",
                name: "Barbell Rows",
                sets: 4,
                reps: "8-10",
                restSeconds: 90,
                muscleGroup: "Back",
                equipment: "Barbell",
                notes: "Hinge at hips. Row to lower chest. Squeeze at top.",
            },
            {
                id: "cable-rows",
                name: "Seated Cable Rows",
                sets: 3,
                reps: "10-12",
                restSeconds: 60,
                muscleGroup: "Mid Back",
                equipment: "Cable Machine",
                notes: "Keep chest up. Pull to lower chest. Full stretch forward.",
            },
            {
                id: "face-pulls",
                name: "Face Pulls",
                sets: 3,
                reps: "15-20",
                restSeconds: 60,
                muscleGroup: "Rear Delts",
                equipment: "Cable Machine",
                notes: "Pull to face level. External rotate at the end. Squeeze rear delts.",
            },
            {
                id: "barbell-curls",
                name: "Barbell Curls",
                sets: 3,
                reps: "10-12",
                restSeconds: 60,
                muscleGroup: "Biceps",
                equipment: "Barbell or EZ Bar",
                notes: "Keep elbows stationary. Full range of motion.",
            },
            {
                id: "hammer-curls",
                name: "Hammer Curls",
                sets: 3,
                reps: "10-12",
                restSeconds: 60,
                muscleGroup: "Biceps/Forearms",
                equipment: "Dumbbells",
                notes: "Neutral grip. Alternate arms or do together.",
            },
        ],
    },
    {
        id: "legs",
        name: "Legs Day",
        subtitle: "Quads, Hamstrings & Calves",
        icon: "🦵",
        color: "emerald",
        muscleGroups: ["Quads", "Hamstrings", "Glutes", "Calves"],
        estimatedDuration: 120,
        dayOfWeek: 5, // Friday
        exercises: [
            {
                id: "squats",
                name: "Barbell Squats",
                sets: 4,
                reps: "8-10",
                restSeconds: 180,
                muscleGroup: "Quads/Glutes",
                equipment: "Barbell, Squat Rack",
                notes: "Keep chest up. Knees track over toes. Hit parallel or below.",
            },
            {
                id: "leg-press",
                name: "Leg Press",
                sets: 4,
                reps: "10-12",
                restSeconds: 90,
                muscleGroup: "Quads",
                equipment: "Leg Press Machine",
                notes: "Feet shoulder-width. Don't lock knees at top.",
            },
            {
                id: "romanian-deadlifts",
                name: "Romanian Deadlifts",
                sets: 3,
                reps: "10-12",
                restSeconds: 90,
                muscleGroup: "Hamstrings",
                equipment: "Barbell or Dumbbells",
                notes: "Slight knee bend. Hinge at hips. Feel the stretch in hamstrings.",
            },
            {
                id: "leg-curls",
                name: "Leg Curls",
                sets: 3,
                reps: "12-15",
                restSeconds: 60,
                muscleGroup: "Hamstrings",
                equipment: "Leg Curl Machine",
                notes: "Control the negative. Squeeze at peak contraction.",
            },
            {
                id: "leg-extensions",
                name: "Leg Extensions",
                sets: 3,
                reps: "12-15",
                restSeconds: 60,
                muscleGroup: "Quads",
                equipment: "Leg Extension Machine",
                notes: "Full extension at top. Control the movement.",
            },
            {
                id: "standing-calf-raises",
                name: "Standing Calf Raises",
                sets: 4,
                reps: "15-20",
                restSeconds: 45,
                muscleGroup: "Calves",
                equipment: "Calf Raise Machine",
                notes: "Full stretch at bottom. Squeeze at top. Pause at both ends.",
            },
            {
                id: "seated-calf-raises",
                name: "Seated Calf Raises",
                sets: 3,
                reps: "15-20",
                restSeconds: 45,
                muscleGroup: "Calves",
                equipment: "Seated Calf Machine",
                notes: "Targets soleus. Slow and controlled.",
            },
        ],
    },
];

export const weeklySchedule = [
    { day: "Monday", workout: "push", isRestDay: false },
    { day: "Tuesday", workout: null, isRestDay: true },
    { day: "Wednesday", workout: "pull", isRestDay: false },
    { day: "Thursday", workout: null, isRestDay: true },
    { day: "Friday", workout: "legs", isRestDay: false },
    { day: "Saturday", workout: null, isRestDay: true },
    { day: "Sunday", workout: null, isRestDay: true },
];

export const getWorkoutById = (id) => workouts.find((w) => w.id === id);

export const getTodaysWorkout = () => {
    const today = new Date().getDay(); // 0 = Sunday, 1 = Monday, etc.
    const dayIndex = today === 0 ? 6 : today - 1; // Convert to 0 = Monday
    const schedule = weeklySchedule[dayIndex];

    if (schedule.isRestDay) {
        return null;
    }

    return getWorkoutById(schedule.workout);
};

export const getNextWorkout = () => {
    const today = new Date().getDay();
    const dayIndex = today === 0 ? 6 : today - 1;

    for (let i = 0; i < 7; i++) {
        const checkIndex = (dayIndex + i) % 7;
        const schedule = weeklySchedule[checkIndex];

        if (!schedule.isRestDay) {
            return {
                workout: getWorkoutById(schedule.workout),
                daysAway: i,
                dayName: schedule.day,
            };
        }
    }

    return null;
};
