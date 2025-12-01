import { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

const translations = {
  en: {
    // Navigation
    home: "Home",
    practice: "Practice",
    analytics: "Analytics",
    studyPlan: "Study Plan",
    leaderboard: "Leaderboard",
    profile: "Profile",
    community: "Community",
    tutor: "Tutor",
    login: "Login",
    logout: "Logout",
    register: "Register",
    
    // Auth
    email: "Email",
    password: "Password",
    username: "Username",
    fullName: "Full Name",
    loginTitle: "Login to DSA Duolingo",
    registerTitle: "Create Account",
    
    // Dashboard
    welcome: "Welcome",
    yourStats: "Your Stats",
    totalProblems: "Total Problems",
    solved: "Solved",
    accuracy: "Accuracy",
    currentStreak: "Current Streak",
    xp: "XP",
    level: "Level",
    
    // Practice
    nextProblem: "Next Problem",
    submit: "Submit",
    run: "Run",
    hints: "Hints",
    solution: "Solution",
    testCases: "Test Cases",
    passed: "Passed",
    failed: "Failed",
    
    // Analytics
    topicAnalytics: "Topic Analytics",
    skillProfile: "Skill Profile",
    strongestTopics: "Strongest Topics",
    weakestTopics: "Weakest Topics",
    companyReadiness: "Company Readiness",
    
    // Study Plan
    generatePlan: "Generate Study Plan",
    dailyPlan: "Daily Plan",
    weeklyPlan: "Weekly Plan",
    completed: "Completed",
    pending: "Pending",
    
    // Common
    loading: "Loading...",
    error: "Error",
    success: "Success",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
  },
  hinglish: {
    // Navigation
    home: "Home",
    practice: "Practice",
    analytics: "Analytics",
    studyPlan: "Study Plan",
    leaderboard: "Leaderboard",
    profile: "Profile",
    community: "Community",
    tutor: "Tutor",
    login: "Login",
    logout: "Logout",
    register: "Register",
    
    // Auth
    email: "Email",
    password: "Password",
    username: "Username",
    fullName: "Full Name",
    loginTitle: "DSA Duolingo mein Login karo",
    registerTitle: "Account banao",
    
    // Dashboard
    welcome: "Welcome",
    yourStats: "Tumhare Stats",
    totalProblems: "Total Problems",
    solved: "Solve kiye",
    accuracy: "Accuracy",
    currentStreak: "Current Streak",
    xp: "XP",
    level: "Level",
    
    // Practice
    nextProblem: "Agla Problem",
    submit: "Submit",
    run: "Run",
    hints: "Hints",
    solution: "Solution",
    testCases: "Test Cases",
    passed: "Pass",
    failed: "Fail",
    
    // Analytics
    topicAnalytics: "Topic Analytics",
    skillProfile: "Skill Profile",
    strongestTopics: "Strong Topics",
    weakestTopics: "Weak Topics",
    companyReadiness: "Company Readiness",
    
    // Study Plan
    generatePlan: "Study Plan banao",
    dailyPlan: "Daily Plan",
    weeklyPlan: "Weekly Plan",
    completed: "Complete",
    pending: "Pending",
    
    // Common
    loading: "Loading...",
    error: "Error",
    success: "Success",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(
    localStorage.getItem("language") || "en"
  );

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const t = (key) => {
    return translations[language]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};

