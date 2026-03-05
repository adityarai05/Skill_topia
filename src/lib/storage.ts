import { Registration, Progress, User, Competition } from "@/types/database";

// Re-export types for convenience
export type { User, Registration, Progress, Competition };

// Storage keys
const STORAGE_KEYS = {
  REGISTRATIONS: "skillspark_registrations",
  PROGRESS: "skillspark_progress",
  USERS: "skillspark_users", // Changed from USER to USERS (array)
  CURRENT_USER: "skillspark_current_user", // Current logged in user
  COMPETITIONS: "skillspark_competitions",
  WORDS: "skillspark_words",
  LEADERBOARD: "skillspark_leaderboard",
};

// Simple password hashing (for demo - use crypto library in production)
const hashPassword = (password: string): string => {
  // For demo purposes, using simple base64 encoding
  // In production, use bcrypt or similar
  return btoa(password);
};

const verifyPassword = (password: string, hash: string): boolean => {
  return btoa(password) === hash;
};

// Initialize default data
const initializeStorage = () => {
  if (typeof window === "undefined") return;

  // Initialize users array if not exists
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]));
  }

  // Initialize empty arrays if not exists
  if (!localStorage.getItem(STORAGE_KEYS.REGISTRATIONS)) {
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify([]));
  }

  if (!localStorage.getItem(STORAGE_KEYS.PROGRESS)) {
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify([]));
  }
};

// Authentication functions
export const getAllUsers = (): User[] => {
  if (typeof window === "undefined") return [];
  initializeStorage();
  const data = localStorage.getItem(STORAGE_KEYS.USERS);
  return data ? JSON.parse(data) : [];
};

export const signUp = (userData: {
  name: string;
  email: string;
  password: string;
  grade: string;
  school?: string;
  parentContact?: string;
}): User | null => {
  if (typeof window === "undefined") return null;
  
  const users = getAllUsers();
  
  // Check if email already exists
  if (users.some(u => u.email === userData.email)) {
    throw new Error("Email already registered");
  }

  const newUser: User = {
    id: `user-${Date.now()}`,
    name: userData.name,
    email: userData.email,
    password: hashPassword(userData.password),
    grade: userData.grade,
    school: userData.school || "",
    parentContact: userData.parentContact || "",
    appliedCompetitions: [],
    appliedWorkshops: [],
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  
  // Automatically log in after sign up
  setCurrentUser(newUser);
  
  return newUser;
};

export const login = (email: string, password: string): User | null => {
  if (typeof window === "undefined") return null;
  
  const users = getAllUsers();
  const user = users.find(u => u.email === email);
  
  if (!user || !verifyPassword(password, user.password)) {
    throw new Error("Invalid email or password");
  }

  setCurrentUser(user);
  return user;
};

export const logout = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
};

export const getCurrentUser = (): User | null => {
  if (typeof window === "undefined") return null;
  initializeStorage();
  const userData = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return userData ? JSON.parse(userData) : null;
};

export const setCurrentUser = (user: User | null): void => {
  if (typeof window === "undefined") return;
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
};

// Helper to update user profile
export const updateUser = (updates: Partial<User>): User | null => {
  if (typeof window === "undefined") return null;
  
  const currentUser = getCurrentUser();
  if (!currentUser) return null;
  
  // Find and update in users list
  const users = getAllUsers();
  const userIndex = users.findIndex(u => u.id === currentUser.id);
  
  if (userIndex < 0) return null;
  
  const updated = { ...users[userIndex], ...updates };
  users[userIndex] = updated;
  
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  setCurrentUser(updated);
  
  return updated;
};

// Add competition to user's applied list
export const registerUserForCompetition = (
  competitionId: string,
  competitionName: string,
  date: string,
  payment: {
    amountPaid: number;
    paymentId: string;
    paymentMethod: "card" | "upi" | "netbanking";
    paymentStatus: "pending" | "completed" | "failed";
  }
): User | null => {
  const user = getCurrentUser();
  if (!user) return null;

  // Prevent duplicate registration
  if (user.appliedCompetitions.some(c => c.competitionId === competitionId)) {
    throw new Error("Already registered for this competition");
  }

  user.appliedCompetitions.push({
    competitionId,
    competitionName,
    date,
    amountPaid: payment.amountPaid,
    paymentId: payment.paymentId,
    paymentMethod: payment.paymentMethod,
    paymentStatus: payment.paymentStatus,
    status: "Registered",
    registeredAt: new Date().toISOString(),
  });

  return updateUser({ appliedCompetitions: user.appliedCompetitions });
};

// Add workshop to user's applied list
export const registerUserForWorkshop = (
  workshopId: string,
  workshopName: string,
  date: string,
  time: string,
  payment: {
    amountPaid: number;
    paymentId: string;
    paymentMethod: "card" | "upi" | "netbanking";
    paymentStatus: "pending" | "completed" | "failed";
  }
): User | null => {
  const user = getCurrentUser();
  if (!user) return null;

  // Prevent duplicate registration
  if (user.appliedWorkshops.some(w => w.workshopId === workshopId)) {
    throw new Error("Already registered for this workshop");
  }

  user.appliedWorkshops.push({
    workshopId,
    workshopName,
    date,
    time,
    amountPaid: payment.amountPaid,
    paymentId: payment.paymentId,
    paymentMethod: payment.paymentMethod,
    paymentStatus: payment.paymentStatus,
    status: "Registered",
    registeredAt: new Date().toISOString(),
  });

  return updateUser({ appliedWorkshops: user.appliedWorkshops });
};

// Registration functions
export const getRegistrations = (): Registration[] => {
  if (typeof window === "undefined") return [];
  initializeStorage();
  const data = localStorage.getItem(STORAGE_KEYS.REGISTRATIONS);
  return data ? JSON.parse(data) : [];
};

export const saveRegistration = (registration: Registration): Registration[] => {
  if (typeof window === "undefined") return [];
  initializeStorage();
  
  const registrations = getRegistrations();
  const existingIndex = registrations.findIndex(r => 
    r.competitionId === registration.competitionId && r.userId === registration.userId
  );
  
  if (existingIndex >= 0) {
    registrations[existingIndex] = registration;
  } else {
    registrations.push(registration);
  }
  
  localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(registrations));
  return registrations;
};

export const getRegistration = (competitionId: string, userId: string): Registration | null => {
  const registrations = getRegistrations();
  return registrations.find(r => r.competitionId === competitionId && r.userId === userId) || null;
};

export const isRegistered = (competitionId: string, userId: string): boolean => {
  return getRegistration(competitionId, userId) !== null;
};

export const getUserRegistrations = (userId: string): Registration[] => {
  const registrations = getRegistrations();
  return registrations.filter(r => r.userId === userId);
};

// Progress functions
export const getProgress = (competitionId: string, userId: string): Progress | null => {
  if (typeof window === "undefined") return null;
  initializeStorage();
  const data = localStorage.getItem(STORAGE_KEYS.PROGRESS);
  const progressList: Progress[] = data ? JSON.parse(data) : [];
  return progressList.find(p => p.competitionId === competitionId && p.userId === userId) || null;
};

export const saveProgress = (progress: Progress): Progress => {
  if (typeof window === "undefined") return progress;
  initializeStorage();
  
  const data = localStorage.getItem(STORAGE_KEYS.PROGRESS);
  const progressList: Progress[] = data ? JSON.parse(data) : [];
  
  const existingIndex = progressList.findIndex(p => 
    p.competitionId === progress.competitionId && p.userId === progress.userId
  );
  
  if (existingIndex >= 0) {
    progressList[existingIndex] = progress;
  } else {
    progressList.push(progress);
  }
  
  localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progressList));
  return progress;
};

export const getAllProgress = (userId: string): Progress[] => {
  if (typeof window === "undefined") return [];
  initializeStorage();
  const data = localStorage.getItem(STORAGE_KEYS.PROGRESS);
  const progressList: Progress[] = data ? JSON.parse(data) : [];
  return progressList.filter(p => p.userId === userId);
};

// Generate unique ID
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Clear all data (for testing/reset)
export const clearAllData = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEYS.REGISTRATIONS);
  localStorage.removeItem(STORAGE_KEYS.PROGRESS);
  localStorage.removeItem(STORAGE_KEYS.USERS);
  initializeStorage();
};

// WORDS & LEADERBOARD storage for Spell Bee

// Initialize words and leaderboard if not present
const initializeWordsAndLeaderboard = () => {
  if (typeof window === "undefined") return;
  if (!localStorage.getItem(STORAGE_KEYS.WORDS)) {
    // Seed some sample words for each grade band
    const seed = [
      { id: "w-1", word: "cat", gradeLevel: "1-2", meaning: "a small domesticated carnivorous mammal", exampleSentence: "The cat chased the ball.", difficultyLevel: "easy", pronunciationAudioURL: null },
      { id: "w-2", word: "apple", gradeLevel: "1-2", meaning: "a fruit", exampleSentence: "I ate an apple.", difficultyLevel: "easy", pronunciationAudioURL: null },
      { id: "w-3", word: "elephant", gradeLevel: "3-5", meaning: "a very large mammal", exampleSentence: "The elephant has a long trunk.", difficultyLevel: "medium", pronunciationAudioURL: null },
      { id: "w-4", word: "beautiful", gradeLevel: "3-5", meaning: "pleasing the senses or mind", exampleSentence: "The garden looked beautiful.", difficultyLevel: "medium", pronunciationAudioURL: null },
      { id: "w-5", word: "accommodation", gradeLevel: "6-7", meaning: "a room or building where someone may live", exampleSentence: "We booked accommodation for our trip.", difficultyLevel: "hard", pronunciationAudioURL: null },
      { id: "w-6", word: "miscellaneous", gradeLevel: "6-7", meaning: "consisting of different kinds", exampleSentence: "A box of miscellaneous items.", difficultyLevel: "hard", pronunciationAudioURL: null }
    ];
    localStorage.setItem(STORAGE_KEYS.WORDS, JSON.stringify(seed));
  }
  if (!localStorage.getItem(STORAGE_KEYS.LEADERBOARD)) {
    localStorage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify([]));
  }
};

export const getAllWords = () => {
  if (typeof window === "undefined") return [];
  initializeWordsAndLeaderboard();
  const data = localStorage.getItem(STORAGE_KEYS.WORDS);
  return data ? JSON.parse(data) : [];
};

export const saveWord = (word: any) => {
  if (typeof window === "undefined") return null;
  initializeWordsAndLeaderboard();
  const words = getAllWords();
  const idx = words.findIndex((w: any) => w.id === word.id);
  if (idx >= 0) words[idx] = word; else words.push(word);
  localStorage.setItem(STORAGE_KEYS.WORDS, JSON.stringify(words));
  return word;
};

export const deleteWord = (id: string) => {
  if (typeof window === "undefined") return [];
  initializeWordsAndLeaderboard();
  const words = getAllWords().filter((w: any) => w.id !== id);
  localStorage.setItem(STORAGE_KEYS.WORDS, JSON.stringify(words));
  return words;
};

export const getWordsByGrade = (gradeLevel: string) => {
  const words = getAllWords();
  return words.filter((w: any) => w.gradeLevel === gradeLevel);
};

// Get randomized words for a round (count). Ensures no hardcoding.
export const getWordsForRound = (gradeLevel: string, count: number) => {
  const words = getWordsByGrade(gradeLevel);
  // shuffle
  for (let i = words.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [words[i], words[j]] = [words[j], words[i]];
  }
  return words.slice(0, count);
};

export const getLeaderboard = () => {
  if (typeof window === "undefined") return [];
  initializeWordsAndLeaderboard();
  const data = localStorage.getItem(STORAGE_KEYS.LEADERBOARD);
  return data ? JSON.parse(data) : [];
};

export const saveLeaderboardEntry = (entry: any) => {
  if (typeof window === "undefined") return null;
  initializeWordsAndLeaderboard();
  const board = getLeaderboard();
  board.push(entry);
  localStorage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify(board));
  return entry;
};

export const getLeaderboardForGrade = (competitionId: string, grade: string) => {
  const board = getLeaderboard();
  return board
    .filter((e: any) => e.competitionId === competitionId && e.grade === grade)
    .sort((a: any, b: any) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.completionTimeMs - b.completionTimeMs;
    });
};
