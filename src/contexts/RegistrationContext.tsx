import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Registration, Progress, User } from "@/types/database";
import {
  getRegistrations,
  saveRegistration,
  getRegistration,
  isRegistered as checkRegistration,
  getUserRegistrations,
  getProgress,
  saveProgress,
  getCurrentUser,
  signUp,
  login,
  logout,
  updateUser as updateUserInStorage,
  registerUserForCompetition,
  registerUserForWorkshop,
} from "@/lib/storage";

interface SignUpData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  grade: string;
  school?: string;
  parentContact?: string;
}

interface LoginData {
  email: string;
  password: string;
}

type RegisterEvent = {
  id: string;
  title: string;
  slug: string;
  date: string;
  price: number;
  type?: string;
};

interface RegisterFormData {
  parentName?: string;
  phone?: string;
  city?: string;
  payment: {
    status: "pending" | "completed" | "failed";
    paymentId: string;
    paymentMethod: "card" | "upi" | "netbanking";
    transactionRef: string;
  };
}

interface RegistrationContextType {
  user: User | null;
  registrations: Registration[];
  isLoading: boolean;
  isAuthenticated: boolean;
  
  // Auth methods
  handleSignUp: (data: SignUpData) => Promise<User | null>;
  handleLogin: (data: LoginData) => Promise<User | null>;
  handleLogout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<User | null>;
  
  // Registration methods
  register: (event: RegisterEvent, formData: RegisterFormData) => Promise<Registration>;
  isRegistered: (competitionId: string) => boolean;
  getRegistrationForCompetition: (competitionId: string) => Registration | null;
  getUserCompetitionRegistrations: () => Registration[];
  getProgressForCompetition: (competitionId: string) => Progress | null;
  saveCompetitionProgress: (progress: Progress) => Progress;
  refreshData: () => void;
}

const RegistrationContext = createContext<RegistrationContextType | undefined>(undefined);

export const useRegistration = () => {
  const context = useContext(RegistrationContext);
  if (!context) {
    throw new Error("useRegistration must be used within a RegistrationProvider");
  }
  return context;
};

interface RegistrationProviderProps {
  children: ReactNode;
}

export const RegistrationProvider: React.FC<RegistrationProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize data on mount
  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    
    if (currentUser) {
      const userRegistrations = getUserRegistrations(currentUser.id);
      setRegistrations(userRegistrations);
    } else {
      setRegistrations([]);
    }
    
    setIsLoading(false);
  };

  const handleSignUp = async (data: SignUpData): Promise<User | null> => {
    try {
      if (data.password !== data.confirmPassword) {
        throw new Error("Passwords do not match");
      }

      const newUser = signUp({
        name: data.name,
        email: data.email,
        password: data.password,
        grade: data.grade,
        school: data.school,
        parentContact: data.parentContact,
      });

      if (newUser) {
        setUser(newUser);
        refreshData();
      }

      return newUser;
    } catch (error) {
      console.error("Sign up error:", error);
      throw error;
    }
  };

  const handleLogin = async (data: LoginData): Promise<User | null> => {
    try {
      const loggedInUser = login(data.email, data.password);
      
      if (loggedInUser) {
        setUser(loggedInUser);
        refreshData();
      }

      return loggedInUser;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  };

  const handleLogout = () => {
    logout();
    setUser(null);
    setRegistrations([]);
  };

  const updateProfile = async (updates: Partial<User>): Promise<User | null> => {
    try {
      const updated = updateUserInStorage(updates);
      if (updated) {
        setUser(updated);
        refreshData();
      }
      return updated;
    } catch (error) {
      console.error("Profile update error:", error);
      throw error;
    }
  };

  const register = async (event: RegisterEvent, formData: RegisterFormData): Promise<Registration> => {
    if (!user) {
      throw new Error("User not found");
    }

    // Check for duplicate registration
    if (checkRegistration(event.id, user.id)) {
      throw new Error(`Already registered for this ${event.type === undefined ? "workshop" : "competition"}`);
    }

    // Determine if it's a competition or workshop
    // Workshops don't have "type" field, competitions do
    const isWorkshop = event.type === undefined;
    const payment = formData.payment;

    if (!payment || payment.status !== "completed") {
      throw new Error("Payment not completed");
    }

    const paymentRecord = {
      amountPaid: Number(event.price || 0),
      paymentId: payment.paymentId,
      paymentMethod: payment.paymentMethod as "card" | "upi" | "netbanking",
      paymentStatus: payment.status as "pending" | "completed" | "failed",
    };
    
    if (isWorkshop) {
      // Handle workshop registration
      const registeredTime = new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      registerUserForWorkshop(event.id, event.title, event.date, registeredTime, paymentRecord);
    } else {
      // Handle competition registration
      registerUserForCompetition(event.id, event.title, event.date, paymentRecord);
    }

    const registration: Registration = {
      id: `reg-${Date.now()}`,
      competitionId: event.id,
      competitionSlug: event.slug,
      eventType: isWorkshop ? "workshop" : "competition",
      userId: user.id,
      studentName: user.name,
      grade: user.grade,
      school: user.school || "",
      parentName: formData.parentName || "",
      phone: formData.phone || user.parentContact || "",
      email: user.email,
      city: formData.city || "",
      amountPaid: paymentRecord.amountPaid,
      currency: "INR",
      paymentId: paymentRecord.paymentId,
      paymentMethod: paymentRecord.paymentMethod,
      registeredAt: new Date().toISOString(),
      unlocked: true,
      paymentStatus: paymentRecord.paymentStatus
    };

    saveRegistration(registration);
    refreshData();

    // Initialize progress for competitions only
    if (!isWorkshop) {
      const initialProgress: Progress = {
        id: `progress-${Date.now()}`,
        competitionId: event.id,
        userId: user.id,
        taskIndex: 0,
        answers: {},
        completed: false,
        score: 0,
        startedAt: new Date().toISOString(),
        lastUpdatedAt: new Date().toISOString()
      };
      saveProgress(initialProgress);
    }

    return registration;
  };

  const isRegistered = (competitionId: string): boolean => {
    if (!user) return false;
    return checkRegistration(competitionId, user.id);
  };

  const getRegistrationForCompetition = (competitionId: string): Registration | null => {
    if (!user) return null;
    return getRegistration(competitionId, user.id);
  };

  const getUserCompetitionRegistrations = (): Registration[] => {
    return registrations;
  };

  const getProgressForCompetition = (competitionId: string): Progress | null => {
    if (!user) return null;
    return getProgress(competitionId, user.id);
  };

  const saveCompetitionProgress = (progress: Progress): Progress => {
    return saveProgress(progress);
  };

  const value: RegistrationContextType = {
    user,
    registrations,
    isLoading,
    isAuthenticated: !!user,
    handleSignUp,
    handleLogin,
    handleLogout,
    updateProfile,
    register,
    isRegistered,
    getRegistrationForCompetition,
    getUserCompetitionRegistrations,
    getProgressForCompetition,
    saveCompetitionProgress,
    refreshData
  };

  return (
    <RegistrationContext.Provider value={value}>
      {children}
    </RegistrationContext.Provider>
  );
};
