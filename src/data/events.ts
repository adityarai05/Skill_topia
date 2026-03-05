import { Competition, Task } from "@/types/database";

export type { Competition, Task };

export interface Workshop {
  id: string;
  title: string;
  slug: string;
  description: string;
  grades: string;
  batchSize: number;
  city: string;
  venue: string;
  date: string;
  price: number;
  seatsAvailable: number;
}

// Workshop details with full information
export interface WorkshopDetails extends Workshop {
  icon: string; // lucide icon name
  steps: string[];
  benefits: string[];
  materials?: string[];
  duration: string;
}

// Sample tasks for different competition types
const spellingTasks: Task[] = [
  {
    id: "spell-1",
    title: "Round 1: Easy Words",
    description: "Spell the given word correctly",
    type: "short-answer",
    points: 10,
    timeLimit: 2,
    content: { question: "Spell: C A T", correctAnswer: "cat" }
  },
  {
    id: "spell-2",
    title: "Round 2: Medium Words",
    description: "Spell the given word correctly",
    type: "short-answer",
    points: 15,
    timeLimit: 3,
    content: { question: "Spell: B E A U T I F U L", correctAnswer: "beautiful" }
  },
  {
    id: "spell-3",
    title: "Round 3: Hard Words",
    description: "Spell the given word correctly",
    type: "short-answer",
    points: 20,
    timeLimit: 4,
    content: { question: "Spell: A C C O M M O D A T I O N", correctAnswer: "accommodation" }
  }
];

const mathQuizTasks: Task[] = [
  {
    id: "math-1",
    title: "Question 1: Arithmetic",
    description: "Solve the math problem",
    type: "multiple-choice",
    points: 10,
    timeLimit: 2,
    content: {
      question: "What is 15 + 27?",
      options: ["42", "40", "45", "38"],
      correctAnswer: "42"
    }
  },
  {
    id: "math-2",
    title: "Question 2: Algebra",
    description: "Solve for x",
    type: "multiple-choice",
    points: 15,
    timeLimit: 3,
    content: {
      question: "If 2x + 5 = 15, what is x?",
      options: ["5", "10", "7", "4"],
      correctAnswer: "5"
    }
  },
  {
    id: "math-3",
    title: "Question 3: Word Problem",
    description: "Solve the word problem",
    type: "multiple-choice",
    points: 20,
    timeLimit: 5,
    content: {
      question: "A train travels 60 km in 1 hour. How far will it travel in 3 hours?",
      options: ["120 km", "180 km", "200 km", "150 km"],
      correctAnswer: "180 km"
    }
  }
];

const puzzleTasks: Task[] = [
  {
    id: "puzzle-1",
    title: "Pattern Recognition",
    description: "Find the next number in the sequence",
    type: "multiple-choice",
    points: 15,
    timeLimit: 3,
    content: {
      question: "What comes next: 2, 4, 8, 16, ?",
      options: ["24", "32", "20", "28"],
      correctAnswer: "32"
    }
  },
  {
    id: "puzzle-2",
    title: "Logic Puzzle",
    description: "Solve the logic puzzle",
    type: "multiple-choice",
    points: 20,
    timeLimit: 5,
    content: {
      question: "If all roses are flowers and some flowers fade quickly, then:",
      options: [
        "All roses fade quickly",
        "Some roses might fade quickly",
        "No roses fade quickly",
        "Roses never fade"
      ],
      correctAnswer: "Some roses might fade quickly"
    }
  }
];

const drawingTasks: Task[] = [
  {
    id: "draw-1",
    title: "Theme: My Dream House",
    description: "Draw your dream house using the canvas provided",
    type: "drawing",
    points: 50,
    timeLimit: 30,
    content: {
      question: "Draw your dream house with at least 3 rooms, a garden, and a sky"
    }
  },
  {
    id: "draw-2",
    title: "Theme: Underwater World",
    description: "Create an underwater scene",
    type: "drawing",
    points: 50,
    timeLimit: 30,
    content: {
      question: "Draw an underwater scene with sea creatures, plants, and coral"
    }
  }
];

const storytellingTasks: Task[] = [
  {
    id: "story-1",
    title: "Story Starter",
    description: "Write a story based on the prompt",
    type: "text",
    points: 50,
    timeLimit: 20,
    content: {
      question: "Write a story (100-200 words) starting with: 'One day, I found a mysterious key under my bed...'",
      placeholder: "Once upon a time...",
      maxLength: 500
    }
  }
];

const codingTasks: Task[] = [
  {
    id: "code-1",
    title: "Hello World",
    description: "Write a program to print Hello World",
    type: "code",
    points: 20,
    timeLimit: 10,
    content: {
      question: "Write a program that prints 'Hello World' to the console",
      language: "javascript"
    }
  },
  {
    id: "code-2",
    title: "Sum of Numbers",
    description: "Write a function to calculate sum",
    type: "code",
    points: 30,
    timeLimit: 15,
    content: {
      question: "Write a function that takes an array of numbers and returns their sum",
      language: "javascript"
    }
  }
];

const talentTasks: Task[] = [
  {
    id: "talent-1",
    title: "Show Your Talent",
    description: "Demonstrate your special talent",
    type: "video",
    points: 100,
    timeLimit: 5,
    content: {
      question: "Record a video (up to 2 minutes) showing your unique talent"
    }
  }
];

const videoTasks: Task[] = [
  {
    id: "video-1",
    title: "Science Experiment",
    description: "Record a simple science experiment",
    type: "video",
    points: 50,
    timeLimit: 10,
    content: {
      question: "Record a video explaining and demonstrating a simple science experiment"
    }
  }
];

// Tasks for Just A Minute (JAM)
const jamTasks: Task[] = [
  {
    id: "jam-1",
    title: "Round 1: Speaking Exercise",
    description: "Speak on a given topic for 1 minute",
    type: "text",
    points: 30,
    timeLimit: 1,
    content: {
      question: "Topic will be given on the spot. Speak for 1 minute with clarity and confidence."
    }
  }
];

// Tasks for Red Light Green Light
const redLightGreenLightTasks: Task[] = [
  {
    id: "rlgl-1",
    title: "Math Race",
    description: "Answer math questions correctly to move forward",
    type: "multiple-choice",
    points: 50,
    timeLimit: 20,
    content: {
      question: "Answer math questions correctly to win!"
    }
  }
];

// Tasks for Junk to Genius
const junkToGeniusTasks: Task[] = [
  {
    id: "jtg-1",
    title: "Creative Innovation",
    description: "Create something useful from junk materials",
    type: "drawing",
    points: 100,
    timeLimit: 45,
    content: {
      question: "Design and build a useful object using provided waste materials"
    }
  }
];

// Tasks for Art Attack
const artAttackTasks: Task[] = [
  {
    id: "art-1",
    title: "Theme-Based Drawing",
    description: "Create artwork based on given topic",
    type: "drawing",
    points: 50,
    timeLimit: 30,
    content: {
      question: "Draw creative artwork on a topic given during the event"
    }
  }
];

export const competitions: Competition[] = [
  {
    id: "1",
    title: "Just A Minute – Speak with Confidence",
    slug: "just-a-minute-jam",
    description: "Students speak for one minute on a general topic given on the spot. They are allowed 20–30 seconds to think before speaking.",
    rules: "**How It Works:**\n• Student receives a topic\n• 20–30 seconds thinking time\n• 1 minute speaking time\n• Judged on clarity, confidence, and fluency\n• No reading allowed\n• Judge's decision is final\n\n**Evaluation Criteria:**\n• Confidence\n• Clarity of speech\n• Creativity of ideas\n• Body language\n\n**Learning Outcomes:**\n• Builds public speaking skills\n• Reduces stage fear\n• Improves thinking speed",
    grades: "Grade 3–7",
    duration: "1 hour",
    city: "Bangalore",
    venue: "St. Joseph's College",
    date: "2026-03-15",
    price: 399,
    seatsTotal: 50,
    seatsAvailable: 38,
    type: "language",
    image: "",
    ageCategories: [
      { minGrade: 3, maxGrade: 7, label: "Grade 3-7" }
    ],
    startDate: "2026-03-15T10:00:00",
    endDate: "2026-03-15T11:00:00",
    status: "upcoming",
    tasks: jamTasks,
    maxScore: 30
  },
  {
    id: "2",
    title: "Red Light Green Light – Math Race",
    slug: "red-light-green-light",
    description: "A fun math-based activity where students stand in a line. Each correct answer allows the student to step forward. The first student to reach the finish line wins.",
    rules: "**How It Works:**\n• Teacher asks math questions\n• Correct answer = one step forward\n• Incorrect answer = stay in position\n• First to reach finish line wins\n• No calculators allowed\n\n**Evaluation Criteria:**\n• Accuracy\n• Speed\n• Participation\n\n**Learning Outcomes:**\n• Makes math fun\n• Improves mental calculation\n• Encourages healthy competition",
    grades: "Grade 1–5",
    duration: "45 minutes",
    city: "Hyderabad",
    venue: "Loyola Academy",
    date: "2026-03-22",
    price: 349,
    seatsTotal: 40,
    seatsAvailable: 32,
    type: "quiz",
    image: "",
    ageCategories: [
      { minGrade: 1, maxGrade: 5, label: "Grade 1-5" }
    ],
    startDate: "2026-03-22T09:00:00",
    endDate: "2026-03-22T09:45:00",
    status: "upcoming",
    tasks: redLightGreenLightTasks,
    maxScore: 50
  },
  {
    id: "3",
    title: "Spell Bee – Word Power Challenge",
    slug: "spell-bee",
    description: "First round begins with dictation. The best-performing students advance to the spelling quiz round.",
    rules: "**Round Structure:**\n\n**Round 1 – Dictation Round**\n• Students write words dictated by the teacher\n• Top scorers advance\n\n**Round 2 – Spelling Quiz**\n• Oral spelling questions\n• Increasing difficulty level\n\n**Evaluation Criteria:**\n• Spelling accuracy\n• Pronunciation\n• Vocabulary strength\n\n**Learning Outcomes:**\n• Improves vocabulary\n• Enhances listening skills\n• Builds language confidence",
    grades: "Grade 2–7",
    duration: "1.5 hours",
    city: "Chennai",
    venue: "Madras Christian College",
    date: "2026-04-05",
    price: 499,
    seatsTotal: 60,
    seatsAvailable: 45,
    type: "language",
    image: "",
    ageCategories: [
      { minGrade: 2, maxGrade: 7, label: "Grade 2-7" }
    ],
    startDate: "2026-04-05T10:00:00",
    endDate: "2026-04-05T11:30:00",
    status: "upcoming",
    tasks: spellingTasks,
    maxScore: 45
  },
  {
    id: "4",
    title: "Junk to Genius – Creative Innovation Challenge",
    slug: "junk-to-genius",
    description: "Students create something useful or creative using waste or junk materials provided on the table.",
    rules: "**How It Works:**\n• Materials provided (bottles, paper, cardboard, etc.)\n• Students design and build a useful object\n• Present their creation\n• Time limit: 45 minutes\n\n**Evaluation Criteria:**\n• Creativity\n• Utility\n• Presentation\n• Innovation\n\n**Learning Outcomes:**\n• Encourages creative thinking\n• Promotes sustainability awareness\n• Develops problem-solving skills",
    grades: "Grade 3–7",
    duration: "1 hour",
    city: "Bangalore",
    venue: "Mount Carmel College",
    date: "2026-04-10",
    price: 449,
    seatsTotal: 45,
    seatsAvailable: 40,
    type: "practical",
    image: "",
    ageCategories: [
      { minGrade: 3, maxGrade: 7, label: "Grade 3-7" }
    ],
    startDate: "2026-04-10T14:00:00",
    endDate: "2026-04-10T15:00:00",
    status: "upcoming",
    tasks: junkToGeniusTasks,
    maxScore: 100
  },
  {
    id: "5",
    title: "Art Attack – Creative Drawing Competition",
    slug: "art-attack",
    description: "Students create creative drawings or visual artwork based on topics provided during the event.",
    rules: "**How It Works:**\n• Topic given on the spot\n• Time limit: 30 minutes\n• Students create artwork\n• Judging based on creativity and presentation\n• Original work only\n\n**Evaluation Criteria:**\n• Creativity\n• Neatness\n• Color usage\n• Theme relevance\n\n**Learning Outcomes:**\n• Boosts imagination\n• Enhances artistic skills\n• Encourages self-expression",
    grades: "Grade 1–7",
    duration: "45 minutes",
    city: "Hyderabad",
    venue: "Loyola Academy",
    date: "2026-04-15",
    price: 399,
    seatsTotal: 55,
    seatsAvailable: 48,
    type: "drawing",
    image: "",
    ageCategories: [
      { minGrade: 1, maxGrade: 7, label: "Grade 1-7" }
    ],
    startDate: "2026-04-15T10:00:00",
    endDate: "2026-04-15T10:45:00",
    status: "upcoming",
    tasks: artAttackTasks,
    maxScore: 50
  },
];

export const workshops: Workshop[] = [
  {
    id: "w1",
    title: "Handwriting Improvement",
    slug: "handwriting",
    description: "A mini workshop-cum-competition that improves handwriting, presentation, focus, and discipline.",
    grades: "Grade 1–5",
    batchSize: 20,
    city: "Bangalore",
    venue: "St. Joseph's College",
    date: "2026-03-16",
    price: 699,
    seatsAvailable: 14,
  },
  {
    id: "w2",
    title: "Handwriting Improvement",
    slug: "handwriting",
    description: "A mini workshop-cum-competition that improves handwriting, presentation, focus, and discipline.",
    grades: "Grade 1–5",
    batchSize: 20,
    city: "Hyderabad",
    venue: "Loyola Academy",
    date: "2026-03-23",
    price: 699,
    seatsAvailable: 20,
  },
  {
    id: "w3",
    title: "Public Speaking & Confidence Building",
    slug: "public-speaking",
    description: "A confidence-boosting workshop designed to help students overcome stage fear and communicate effectively. Includes ice-breaking activities, voice & posture training, speech practice, and group presentations.",
    grades: "Grade 1–8",
    batchSize: 20,
    city: "Bangalore",
    venue: "Mount Carmel College",
    date: "2026-04-01",
    price: 899,
    seatsAvailable: 18,
  },
  {
    id: "w4",
    title: "Creative Writing & Storytelling",
    slug: "creative-writing",
    description: "A guided workshop that enhances imagination and storytelling ability. Features brainstorming sessions, story structure explanation, character creation exercises, and guided story writing with feedback.",
    grades: "Grade 2–8",
    batchSize: 20,
    city: "Hyderabad",
    venue: "Loyola Academy",
    date: "2026-04-08",
    price: 849,
    seatsAvailable: 16,
  },
  {
    id: "w5",
    title: "Memory & Focus Mastery",
    slug: "memory-focus",
    description: "Brain exercises designed to improve memory retention and focus. Includes memory techniques, visualization exercises, recall challenges, focus training games, and reflection sessions.",
    grades: "Grade 3–8",
    batchSize: 25,
    city: "Chennai",
    venue: "Madras Christian College",
    date: "2026-04-15",
    price: 949,
    seatsAvailable: 20,
  },
];

// Comprehensive workshop details with steps and benefits
export const workshopDetails: WorkshopDetails[] = [
  {
    id: "w1",
    title: "Handwriting Improvement",
    slug: "handwriting",
    description: "A mini workshop-cum-competition that improves handwriting, presentation, focus, and discipline.",
    grades: "Grade 1–5",
    batchSize: 20,
    city: "Bangalore",
    venue: "St. Joseph's College",
    date: "2026-03-16",
    price: 699,
    seatsAvailable: 14,
    duration: "60 Minutes",
    icon: "PenTool",
    steps: [
      "10-minute demo on posture, pen grip & basic strokes",
      "Guided practice session with worksheets",
      "Final writing task under timed conditions",
      "Evaluation by trained assessors",
    ],
    benefits: [
      "Clarity of letters",
      "Consistent spacing",
      "Neatness & alignment",
      "Overall presentation",
    ],
    materials: ["Notebook & Pen"],
  },
  {
    id: "w2",
    title: "Handwriting Improvement (Hyderabad)",
    slug: "handwriting",
    description: "A mini workshop-cum-competition that improves handwriting, presentation, focus, and discipline.",
    grades: "Grade 1–5",
    batchSize: 20,
    city: "Hyderabad",
    venue: "Loyola Academy",
    date: "2026-03-23",
    price: 699,
    seatsAvailable: 20,
    duration: "60 Minutes",
    icon: "PenTool",
    steps: [
      "10-minute demo on posture, pen grip & basic strokes",
      "Guided practice session with worksheets",
      "Final writing task under timed conditions",
      "Evaluation by trained assessors",
    ],
    benefits: [
      "Clarity of letters",
      "Consistent spacing",
      "Neatness & alignment",
      "Overall presentation",
    ],
    materials: ["Notebook & Pen"],
  },
  {
    id: "w3",
    title: "Public Speaking & Confidence Building",
    slug: "public-speaking",
    description: "A confidence-boosting workshop designed to help students overcome stage fear and communicate effectively.",
    grades: "Grade 1–8",
    batchSize: 20,
    city: "Bangalore",
    venue: "Mount Carmel College",
    date: "2026-04-01",
    price: 899,
    seatsAvailable: 18,
    duration: "120 Minutes",
    icon: "Mic2",
    steps: [
      "Ice-breaking activities & comfort building",
      "Voice & posture training techniques",
      "Short speech practice & feedback",
      "Group presentation activity",
      "Reflection & confidence assessment",
    ],
    benefits: [
      "Public speaking confidence",
      "Clear communication skills",
      "Body language awareness",
      "Stage presence & eye contact",
      "Reduced stage fright",
    ],
    materials: ["Notebook & Pen"],
  },
  {
    id: "w4",
    title: "Creative Writing & Storytelling",
    slug: "creative-writing",
    description: "A guided workshop that enhances imagination and storytelling ability with hands-on exercises.",
    grades: "Grade 2–8",
    batchSize: 20,
    city: "Hyderabad",
    venue: "Loyola Academy",
    date: "2026-04-08",
    price: 849,
    seatsAvailable: 16,
    duration: "90 Minutes",
    icon: "BookOpen",
    steps: [
      "Brainstorming session for story ideas",
      "Story structure explanation (beginning, middle, end)",
      "Character creation exercise & development",
      "Guided story writing with prompts",
      "Peer review & constructive feedback",
    ],
    benefits: [
      "Enhanced creativity & imagination",
      "Structured writing skills",
      "Vocabulary improvement",
      "Expressive thinking",
      "Narrative confidence",
    ],
    materials: ["Notebook & Pen", "Printing paper"],
  },
  {
    id: "w5",
    title: "Memory & Focus Mastery",
    slug: "memory-focus",
    description: "Brain exercises designed to improve memory retention, focus, and cognitive performance.",
    grades: "Grade 3–8",
    batchSize: 25,
    city: "Chennai",
    venue: "Madras Christian College",
    date: "2026-04-15",
    price: 949,
    seatsAvailable: 20,
    duration: "120 Minutes",
    icon: "Brain",
    steps: [
      "Memory techniques introduction (mnemonics, chunking)",
      "Visualization exercises for retention",
      "Recall challenges with multiplying difficulty",
      "Focus training games & concentration drills",
      "Reflection session & personal action plan",
    ],
    benefits: [
      "Stronger memory retention",
      "Better academic performance",
      "Increased attention span",
      "Mental clarity & focus",
      "Cognitive skill enhancement",
    ],
    materials: ["Memory worksheets", "Puzzle cards"],
  },
];

export const cities = ["All Cities", "Bangalore", "Hyderabad", "Chennai"];
export const gradeFilters = ["All Grades", "Grade 1–5", "Grade 2–7", "Grade 3–7", "Grade 1–7"];

export const testimonials = [
  {
    name: "Priya Sharma",
    role: "Parent",
    text: "My daughter gained so much confidence after the Spell Bee. The structured rounds and supportive environment made all the difference.",
  },
  {
    name: "Rahul Menon",
    role: "Parent",
    text: "The Math Quiz Challenge was well-organized with transparent evaluation. My son loved the competitive yet fair atmosphere.",
  },
  {
    name: "Ananya Rao",
    role: "Student, Grade 7",
    text: "The Board Games Championship taught me patience and strategy. I can't wait for the next edition!",
  },
];

export const faqs = [
  {
    q: "Who can participate in SkillArena competitions?",
    a: "Students from Grade 1 to Grade 8 can participate. Each competition specifies the eligible grade range.",
  },
  {
    q: "Where are the competitions held?",
    a: "All competitions are conducted in reputed college campuses across multiple cities for a safe and professional environment.",
  },
  {
    q: "How many students per batch?",
    a: "We maintain a strict limit of 20 students per batch to ensure personalized attention and quality evaluation.",
  },
  {
    q: "Is parent observation allowed?",
    a: "Yes, parents are welcome to observe the rounds. We believe in transparent evaluation.",
  },
  {
    q: "What do participants receive?",
    a: "All participants receive certificates. Top performers get trophies, medals, and detailed scorecards with feedback.",
  },
  {
    q: "How do I register and pay?",
    a: "Simply fill out the registration form on our website, choose your event, and complete payment securely via Stripe.",
  },
];
