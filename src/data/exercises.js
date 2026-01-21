// Complete exercise database for the fitness app

export const exercises = [
    // Chest Exercises
    {
        id: "bench-press",
        name: "Barbell Bench Press",
        category: "Chest",
        primaryMuscles: ["Pectoralis Major"],
        secondaryMuscles: ["Anterior Deltoid", "Triceps"],
        equipment: ["Barbell", "Flat Bench"],
        difficulty: "Intermediate",
        instructions: [
            "Lie flat on the bench with eyes under the bar",
            "Grip the bar slightly wider than shoulder-width",
            "Unrack and lower the bar to mid-chest",
            "Press up until arms are extended",
            "Keep feet flat and maintain slight arch in lower back",
        ],
        tips: [
            "Keep your shoulder blades pinched together",
            "Drive your feet into the ground for stability",
            "Don't bounce the bar off your chest",
        ],
        commonMistakes: [
            "Flaring elbows too wide",
            "Lifting hips off the bench",
            "Not touching chest",
        ],
    },
    {
        id: "incline-db-press",
        name: "Incline Dumbbell Press",
        category: "Chest",
        primaryMuscles: ["Upper Pectoralis Major"],
        secondaryMuscles: ["Anterior Deltoid", "Triceps"],
        equipment: ["Dumbbells", "Incline Bench"],
        difficulty: "Beginner",
        instructions: [
            "Set bench to 30-45 degree angle",
            "Hold dumbbells at shoulder level",
            "Press up until arms are extended",
            "Lower slowly to starting position",
        ],
        tips: [
            "Keep wrists straight",
            "Touch dumbbells lightly at the top",
            "Control the eccentric (lowering) phase",
        ],
        commonMistakes: [
            "Setting incline too steep",
            "Not going through full range of motion",
        ],
    },
    // Shoulder Exercises
    {
        id: "overhead-press",
        name: "Overhead Press",
        category: "Shoulders",
        primaryMuscles: ["Anterior Deltoid", "Medial Deltoid"],
        secondaryMuscles: ["Triceps", "Upper Chest", "Core"],
        equipment: ["Barbell"],
        difficulty: "Intermediate",
        instructions: [
            "Stand with feet shoulder-width apart",
            "Grip bar just outside shoulders",
            "Start with bar at collarbone level",
            "Press straight up, moving head back slightly",
            "Lock out overhead, then lower with control",
        ],
        tips: [
            "Squeeze glutes and brace core",
            "Keep the bar path straight",
            "Push your head through at the top",
        ],
        commonMistakes: [
            "Excessive back lean",
            "Pressing the bar forward instead of straight up",
        ],
    },
    {
        id: "lateral-raises",
        name: "Lateral Raises",
        category: "Shoulders",
        primaryMuscles: ["Medial Deltoid"],
        secondaryMuscles: ["Anterior Deltoid", "Trapezius"],
        equipment: ["Dumbbells"],
        difficulty: "Beginner",
        instructions: [
            "Stand with dumbbells at your sides",
            "Slight bend in elbows",
            "Raise arms out to the sides until parallel",
            "Lower slowly back to start",
        ],
        tips: [
            "Lead with your elbows, not your hands",
            "Don't go above shoulder height",
            "Use lighter weight with better form",
        ],
        commonMistakes: [
            "Using momentum to swing",
            "Shrugging shoulders up",
            "Going too heavy",
        ],
    },
    // Tricep Exercises
    {
        id: "tricep-pushdowns",
        name: "Tricep Pushdowns",
        category: "Triceps",
        primaryMuscles: ["Triceps Lateral Head", "Triceps Long Head"],
        secondaryMuscles: [],
        equipment: ["Cable Machine", "Straight Bar or Rope"],
        difficulty: "Beginner",
        instructions: [
            "Stand facing the cable machine",
            "Grip the attachment with palms down",
            "Keep elbows pinned to your sides",
            "Push down until arms are straight",
            "Slowly return to starting position",
        ],
        tips: [
            "Don't let elbows drift forward",
            "Squeeze triceps at the bottom",
            "Keep core engaged",
        ],
        commonMistakes: [
            "Using body momentum",
            "Elbows moving during the movement",
        ],
    },
    {
        id: "overhead-tricep",
        name: "Overhead Tricep Extension",
        category: "Triceps",
        primaryMuscles: ["Triceps Long Head"],
        secondaryMuscles: ["Triceps Lateral Head"],
        equipment: ["Dumbbell", "Cable"],
        difficulty: "Beginner",
        instructions: [
            "Hold weight overhead with arms extended",
            "Lower the weight behind your head",
            "Keep elbows pointed forward and stationary",
            "Extend arms back to start",
        ],
        tips: [
            "Get a full stretch at the bottom",
            "Keep your core tight",
            "Can be done seated or standing",
        ],
        commonMistakes: [
            "Elbows flaring out",
            "Not getting full range of motion",
        ],
    },
    {
        id: "dips",
        name: "Dips",
        category: "Chest/Triceps",
        primaryMuscles: ["Triceps", "Lower Chest"],
        secondaryMuscles: ["Anterior Deltoid"],
        equipment: ["Dip Bars", "Parallel Bars"],
        difficulty: "Intermediate",
        instructions: [
            "Grip the bars and lift yourself up",
            "Lower your body by bending elbows",
            "Go down until upper arms are parallel to ground",
            "Push back up to starting position",
        ],
        tips: [
            "Lean forward for chest emphasis",
            "Stay upright for tricep emphasis",
            "Add weight once bodyweight is easy",
        ],
        commonMistakes: [
            "Going too deep and straining shoulders",
            "Not going deep enough",
        ],
    },
    // Back Exercises
    {
        id: "deadlifts",
        name: "Deadlifts",
        category: "Back",
        primaryMuscles: ["Erector Spinae", "Hamstrings", "Glutes"],
        secondaryMuscles: ["Trapezius", "Lats", "Core"],
        equipment: ["Barbell"],
        difficulty: "Advanced",
        instructions: [
            "Stand with feet hip-width apart, bar over mid-foot",
            "Bend at hips and knees to grip the bar",
            "Keep back straight and chest up",
            "Drive through heels, extending hips and knees",
            "Stand tall, then reverse the motion to lower",
        ],
        tips: [
            "Keep the bar close to your body",
            "Engage your lats before lifting",
            "Don't round your lower back",
        ],
        commonMistakes: [
            "Rounding the back",
            "Starting with bar too far from body",
            "Jerking the weight up",
        ],
    },
    {
        id: "pullups",
        name: "Pull-ups / Lat Pulldown",
        category: "Back",
        primaryMuscles: ["Latissimus Dorsi"],
        secondaryMuscles: ["Biceps", "Rhomboids", "Rear Deltoid"],
        equipment: ["Pull-up Bar", "Lat Pulldown Machine"],
        difficulty: "Intermediate",
        instructions: [
            "Grip bar with hands wider than shoulders",
            "Hang with arms fully extended",
            "Pull yourself up until chin is over bar",
            "Lower with control to full extension",
        ],
        tips: [
            "Initiate the pull by squeezing shoulder blades",
            "Keep core engaged throughout",
            "Use assisted machine if needed",
        ],
        commonMistakes: [
            "Using momentum/kipping",
            "Not getting full range of motion",
            "Pulling with just arms",
        ],
    },
    {
        id: "barbell-rows",
        name: "Barbell Rows",
        category: "Back",
        primaryMuscles: ["Latissimus Dorsi", "Rhomboids"],
        secondaryMuscles: ["Biceps", "Rear Deltoid", "Erector Spinae"],
        equipment: ["Barbell"],
        difficulty: "Intermediate",
        instructions: [
            "Hinge at hips with slight knee bend",
            "Grip bar shoulder-width apart",
            "Pull bar to lower chest/upper abs",
            "Squeeze shoulder blades at the top",
            "Lower with control",
        ],
        tips: [
            "Keep your back flat throughout",
            "Don't use momentum",
            "Pull with your elbows, not hands",
        ],
        commonMistakes: [
            "Standing too upright",
            "Rounding the back",
            "Using too much body English",
        ],
    },
    {
        id: "cable-rows",
        name: "Seated Cable Rows",
        category: "Back",
        primaryMuscles: ["Rhomboids", "Middle Trapezius"],
        secondaryMuscles: ["Latissimus Dorsi", "Biceps"],
        equipment: ["Cable Machine", "V-Bar or Wide Grip"],
        difficulty: "Beginner",
        instructions: [
            "Sit with feet on platform, knees slightly bent",
            "Grip the handle with arms extended",
            "Pull handle to lower chest",
            "Squeeze shoulder blades together",
            "Extend arms back to start with control",
        ],
        tips: [
            "Keep chest up throughout",
            "Don't lean back excessively",
            "Focus on the squeeze at peak contraction",
        ],
        commonMistakes: [
            "Using too much momentum",
            "Rounding shoulders forward",
        ],
    },
    {
        id: "face-pulls",
        name: "Face Pulls",
        category: "Shoulders",
        primaryMuscles: ["Rear Deltoid", "Rhomboids"],
        secondaryMuscles: ["Middle Trapezius", "Rotator Cuff"],
        equipment: ["Cable Machine", "Rope Attachment"],
        difficulty: "Beginner",
        instructions: [
            "Set cable at upper chest or face height",
            "Grip rope with palms facing each other",
            "Pull towards your face, separating the rope",
            "Externally rotate at the end position",
            "Return with control",
        ],
        tips: [
            "Keep elbows high",
            "Focus on the external rotation",
            "Great for shoulder health",
        ],
        commonMistakes: [
            "Pulling too low",
            "Not externally rotating",
            "Using too much weight",
        ],
    },
    // Bicep Exercises
    {
        id: "barbell-curls",
        name: "Barbell Curls",
        category: "Biceps",
        primaryMuscles: ["Biceps Brachii"],
        secondaryMuscles: ["Brachialis", "Forearms"],
        equipment: ["Barbell", "EZ Curl Bar"],
        difficulty: "Beginner",
        instructions: [
            "Stand with feet shoulder-width apart",
            "Grip bar with palms facing up",
            "Curl the weight up, keeping elbows stationary",
            "Squeeze at the top",
            "Lower with control",
        ],
        tips: [
            "Don't swing the weight",
            "Keep elbows pinned to sides",
            "Full range of motion",
        ],
        commonMistakes: [
            "Using momentum",
            "Moving elbows forward",
            "Not lowering all the way",
        ],
    },
    {
        id: "hammer-curls",
        name: "Hammer Curls",
        category: "Biceps",
        primaryMuscles: ["Brachialis", "Brachioradialis"],
        secondaryMuscles: ["Biceps Brachii"],
        equipment: ["Dumbbells"],
        difficulty: "Beginner",
        instructions: [
            "Hold dumbbells with neutral grip (palms facing each other)",
            "Curl dumbbells up while maintaining neutral grip",
            "Squeeze at the top",
            "Lower with control",
        ],
        tips: [
            "Can do alternating or simultaneously",
            "Great for forearm development",
            "Keep wrists straight",
        ],
        commonMistakes: [
            "Rotating wrists during movement",
            "Using momentum",
        ],
    },
    // Leg Exercises
    {
        id: "squats",
        name: "Barbell Squats",
        category: "Legs",
        primaryMuscles: ["Quadriceps", "Glutes"],
        secondaryMuscles: ["Hamstrings", "Core", "Adductors"],
        equipment: ["Barbell", "Squat Rack"],
        difficulty: "Intermediate",
        instructions: [
            "Position bar on upper back (high or low bar)",
            "Feet shoulder-width or slightly wider",
            "Brace core and descend by bending knees and hips",
            "Go to parallel or below",
            "Drive through heels to stand",
        ],
        tips: [
            "Keep chest up and back tight",
            "Knees track over toes",
            "Don't let knees cave in",
        ],
        commonMistakes: [
            "Knees caving inward",
            "Rounding lower back",
            "Not hitting depth",
        ],
    },
    {
        id: "leg-press",
        name: "Leg Press",
        category: "Legs",
        primaryMuscles: ["Quadriceps"],
        secondaryMuscles: ["Glutes", "Hamstrings"],
        equipment: ["Leg Press Machine"],
        difficulty: "Beginner",
        instructions: [
            "Sit with back flat against pad",
            "Place feet shoulder-width on platform",
            "Release the safety and lower the sled",
            "Press through heels until legs are almost extended",
            "Don't lock knees at the top",
        ],
        tips: [
            "Different foot positions target different muscles",
            "Higher = more glutes, Lower = more quads",
            "Keep lower back pressed into pad",
        ],
        commonMistakes: [
            "Locking out knees",
            "Letting lower back round",
            "Not going deep enough",
        ],
    },
    {
        id: "romanian-deadlifts",
        name: "Romanian Deadlifts",
        category: "Legs",
        primaryMuscles: ["Hamstrings", "Glutes"],
        secondaryMuscles: ["Erector Spinae"],
        equipment: ["Barbell", "Dumbbells"],
        difficulty: "Intermediate",
        instructions: [
            "Hold weight in front of thighs",
            "Slight bend in knees throughout",
            "Hinge at hips, pushing them back",
            "Lower until you feel hamstring stretch",
            "Drive hips forward to return",
        ],
        tips: [
            "Keep bar/dumbbells close to legs",
            "Maintain neutral spine",
            "Focus on the stretch in hamstrings",
        ],
        commonMistakes: [
            "Rounding the back",
            "Bending knees too much",
            "Not hinging at hips properly",
        ],
    },
    {
        id: "leg-curls",
        name: "Leg Curls",
        category: "Legs",
        primaryMuscles: ["Hamstrings"],
        secondaryMuscles: [],
        equipment: ["Leg Curl Machine"],
        difficulty: "Beginner",
        instructions: [
            "Adjust machine so pad is above heels",
            "Lie face down or sit depending on machine",
            "Curl heels towards glutes",
            "Squeeze at peak contraction",
            "Lower with control",
        ],
        tips: [
            "Don't let hips lift off the pad",
            "Control the negative portion",
            "Point toes for more hamstring",
        ],
        commonMistakes: [
            "Using momentum",
            "Not getting full contraction",
        ],
    },
    {
        id: "leg-extensions",
        name: "Leg Extensions",
        category: "Legs",
        primaryMuscles: ["Quadriceps"],
        secondaryMuscles: [],
        equipment: ["Leg Extension Machine"],
        difficulty: "Beginner",
        instructions: [
            "Adjust machine so pad is above ankles",
            "Sit with back against pad",
            "Extend legs until straight",
            "Squeeze quads at the top",
            "Lower with control",
        ],
        tips: [
            "Don't use momentum",
            "Full extension at the top",
            "Great finisher exercise",
        ],
        commonMistakes: [
            "Swinging the weight",
            "Not getting full extension",
        ],
    },
    {
        id: "standing-calf-raises",
        name: "Standing Calf Raises",
        category: "Calves",
        primaryMuscles: ["Gastrocnemius"],
        secondaryMuscles: ["Soleus"],
        equipment: ["Calf Raise Machine", "Smith Machine"],
        difficulty: "Beginner",
        instructions: [
            "Position shoulders under pads",
            "Stand on edge of platform with heels hanging off",
            "Lower heels for full stretch",
            "Rise up on toes as high as possible",
            "Pause at top, then lower slowly",
        ],
        tips: [
            "Full range of motion is key",
            "Pause at both top and bottom",
            "Don't bounce",
        ],
        commonMistakes: [
            "Not going through full range",
            "Using momentum",
            "Going too fast",
        ],
    },
    {
        id: "seated-calf-raises",
        name: "Seated Calf Raises",
        category: "Calves",
        primaryMuscles: ["Soleus"],
        secondaryMuscles: ["Gastrocnemius"],
        equipment: ["Seated Calf Raise Machine"],
        difficulty: "Beginner",
        instructions: [
            "Sit with knees under pad",
            "Position balls of feet on platform",
            "Lower heels for stretch",
            "Push through balls of feet to raise",
            "Squeeze at the top",
        ],
        tips: [
            "Slow and controlled",
            "Hits the soleus muscle",
            "Complements standing raises",
        ],
        commonMistakes: [
            "Going too fast",
            "Not enough range of motion",
        ],
    },
];

export const muscleGroups = [
    "Chest",
    "Back",
    "Shoulders",
    "Biceps",
    "Triceps",
    "Legs",
    "Calves",
    "Core",
];

export const getExerciseById = (id) => exercises.find((e) => e.id === id);

export const getExercisesByCategory = (category) =>
    exercises.filter((e) => e.category.toLowerCase() === category.toLowerCase());

export const getExercisesByMuscle = (muscle) =>
    exercises.filter(
        (e) =>
            e.primaryMuscles.some((m) => m.toLowerCase().includes(muscle.toLowerCase())) ||
            e.secondaryMuscles.some((m) => m.toLowerCase().includes(muscle.toLowerCase()))
    );

export const searchExercises = (query) => {
    const lowerQuery = query.toLowerCase();
    return exercises.filter(
        (e) =>
            e.name.toLowerCase().includes(lowerQuery) ||
            e.category.toLowerCase().includes(lowerQuery) ||
            e.primaryMuscles.some((m) => m.toLowerCase().includes(lowerQuery))
    );
};
