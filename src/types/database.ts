// Competition Types
export type CompetitionType = 
  | "quiz" 
  | "drawing" 
  | "storytelling" 
  | "coding" 
  | "talent" 
  | "puzzle" 
  | "video"
  | "language"
  | "logical"
  | "practical";

export type CompetitionStatus = "upcoming" | "active" | "closed" | "completed";

// Age Category
export interface AgeCategory {
  minGrade: number;
  maxGrade: number;
  label: string;
}

// Task Types
export interface Task {
  id: string;
  title: string;
  description: string;
  type: "multiple-choice" | "short-answer" | "drawing" | "code" | "video" | "text";
  points: number;
  timeLimit?: number; // in minutes
  content: {
    question?: string;
    options?: string[];
    correctAnswer?: string | string[];
    placeholder?: string;
    maxLength?: number;
    language?: string;
  };
}

// Competition Interface (extended from events.ts)
export interface Competition {
  id: string;
  title: string;
  slug: string;
  description: string;
  rules: string;
  grades: string;
  duration: string;
  city: string;
  venue: string;
  date: string;
  price: number;
  seatsTotal: number;
  seatsAvailable: number;
  type: CompetitionType;
  image?: string;
  // New fields for interactive competitions
  ageCategories: AgeCategory[];
  startDate: string;
  endDate: string;
  status: CompetitionStatus;
  tasks: Task[];
  maxScore: number;
}

// Registration Interface
export interface Registration {
  id: string;
  competitionId: string;
  competitionSlug: string;
  eventType: "competition" | "workshop";
  userId: string;
  studentName: string;
  grade: string;
  school: string;
  parentName: string;
  phone: string;
  email: string;
  city: string;
  amountPaid: number;
  currency: "INR";
  paymentId: string;
  paymentMethod: "card" | "upi" | "netbanking";
  registeredAt: string;
  unlocked: boolean;
  paymentStatus: "pending" | "completed" | "failed";
}

// Progress Interface
export interface Progress {
  id: string;
  competitionId: string;
  userId: string;
  taskIndex: number;
  answers: Record<string, any>;
  completed: boolean;
  score: number;
  startedAt: string;
  lastUpdatedAt: string;
  completedAt?: string;
}

// User Interface
export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // Hashed password
  grade: string; // Grade 1-8
  school?: string;
  parentContact?: string;
  appliedCompetitions: Array<{
    competitionId: string;
    competitionName: string;
    date: string;
    amountPaid: number;
    paymentId: string;
    paymentMethod: "card" | "upi" | "netbanking";
    paymentStatus: "pending" | "completed" | "failed";
    status: "Registered" | "Upcoming" | "Completed";
    registeredAt: string;
  }>;
  appliedWorkshops: Array<{
    workshopId: string;
    workshopName: string;
    date: string;
    time: string;
    amountPaid: number;
    paymentId: string;
    paymentMethod: "card" | "upi" | "netbanking";
    paymentStatus: "pending" | "completed" | "failed";
    status: "Registered" | "Upcoming" | "Completed";
    registeredAt: string;
  }>;
  createdAt: string;
}

// Submission Interface
export interface Submission {
  id: string;
  competitionId: string;
  userId: string;
  taskId: string;
  answer: any;
  submittedAt: string;
  scored: boolean;
  score?: number;
  feedback?: string;
}

// Word model for Spell Bee
export interface Word {
  id: string;
  word: string;
  gradeLevel: "1-2" | "3-5" | "6-7";
  meaning?: string;
  exampleSentence?: string;
  difficultyLevel?: "easy" | "medium" | "hard";
  pronunciationAudioURL?: string | null;
}

// Leaderboard entry
export interface LeaderboardEntry {
  id: string;
  competitionId: string;
  userId: string;
  studentName: string;
  grade: string;
  score: number;
  completionTimeMs: number;
  recordedAt: string;
}
