import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserHealthData, HealthStats, DayMetric } from '../types';

const STORAGE_KEY = 'vitals_health_data_v2'; // Versioning storage

const DEFAULT_DATA: UserHealthData = {
  onboarded: false,
  profile: {
    name: '',
    username: '',
    email: '',
    phone: '',
    bio: '',
    age: 25,
    gender: 'male',
    height: 170,
    weight: 70,
    goalWeight: 65,
    activityLevel: 'moderate',
    fitnessGoal: 'weight-loss',
    medicalConditions: [],
    foodPreference: 'non-vegetarian'
  },
  goals: {
    calories: 2000,
    water: 2500,
    steps: 8000,
    protein: 150,
    carbs: 250,
    fat: 70
  },
  settings: {
    theme: 'system',
    language: 'English',
    fontSize: 'medium',
    notifications: {
      meals: true,
      water: true,
      breakfast: true,
      lunch: true,
      dinner: true
    },
    privacy: {
      privateProfile: false,
      dataSync: true
    }
  },
  stats: {
    steps: 0,
    caloriesBurned: 0,
    activeMinutes: 0,
    waterIntake: 0,
    weight: 0
  },
  history: [],
  achievements: [],
  progress: {
    completedDays: [],
    currentDay: 1,
    lastTimerStart: null
  }
};

const calculateBMR = (weight: number, height: number, age: number, gender: string) => {
  if (gender === 'male') {
    return (10 * weight) + (6.25 * height) - (5 * age) + 5;
  }
  return (10 * weight) + (6.25 * height) - (5 * age) - 161;
};

const getActivityMultiplier = (level: string) => {
  switch (level) {
    case 'sedentary': return 1.2;
    case 'light': return 1.375;
    case 'moderate': return 1.55;
    case 'active': return 1.725;
    case 'very_active': return 1.9;
    default: return 1.2;
  }
};

import { translations, Language } from '../constants/translations';

interface HealthDataContextType {
  data: UserHealthData;
  t: (key: string, params?: Record<string, any>) => string;
  addMetric: (metric: Partial<DayMetric>) => void;
  addWater: (amount: number) => void;
  completeOnboarding: (profile: UserHealthData['profile']) => void;
  updateProfile: (profile: Partial<UserHealthData['profile']>) => void;
  updateSettings: (settings: Partial<UserHealthData['settings']>) => void;
  updateGoals: (goals: Partial<UserHealthData['goals']>) => void;
  unlockAchievement: (id: string) => void;
  completeDay: (day: number) => void;
  resetData: () => void;
}

const HealthDataContext = createContext<HealthDataContextType | undefined>(undefined);

export function HealthDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<UserHealthData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure progress object exists for legacy data
        if (!parsed.progress) {
          parsed.progress = DEFAULT_DATA.progress;
        }
        return parsed;
      } catch (e) {
        console.error("Error parsing health data", e);
        return DEFAULT_DATA;
      }
    }
    return DEFAULT_DATA;
  });

  const t = (key: string, params?: Record<string, any>) => {
    const lang = (data.settings.language as Language) || 'English';
    let text = translations[lang]?.[key] || translations['English']?.[key] || key;
    
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, v.toString());
      });
    }
    
    return text;
  };

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  // Timer logic for unlocking next day
  useEffect(() => {
    if (!data.progress?.lastTimerStart) return;

    const checkTimer = () => {
      const startTime = new Date(data.progress.lastTimerStart!).getTime();
      const now = new Date().getTime();
      const sixHours = 6 * 60 * 60 * 1000;
      
      if (now - startTime >= sixHours) {
        setData(prev => ({
          ...prev,
          progress: {
            ...prev.progress,
            currentDay: prev.progress.currentDay + 1,
            lastTimerStart: null
          }
        }));
      }
    };

    const interval = setInterval(checkTimer, 1000);
    return () => clearInterval(interval);
  }, [data.progress?.lastTimerStart]);

  const completeOnboarding = (profile: UserHealthData['profile']) => {
    const bmr = calculateBMR(profile.weight, profile.height, profile.age, profile.gender);
    const multiplier = getActivityMultiplier(profile.activityLevel);
    const maintenanceCalories = bmr * multiplier;
    
    // Default deficit/surplus based on goal
    let calorieOffset = -500;
    if (profile.fitnessGoal === 'muscle-gain') calorieOffset = 300;
    if (profile.fitnessGoal === 'fitness') calorieOffset = 0;

    const targetCalories = Math.round(maintenanceCalories + calorieOffset);

    setData(prev => ({
      ...prev,
      onboarded: true,
      profile: { ...prev.profile, ...profile },
      goals: {
        ...prev.goals,
        calories: targetCalories,
        water: Math.round(profile.weight * 35),
        steps: 10000,
        protein: Math.round(profile.weight * 1.8),
        carbs: Math.round(targetCalories * 0.5 / 4),
        fat: Math.round(targetCalories * 0.25 / 9)
      },
      stats: {
        ...prev.stats,
        weight: profile.weight
      }
    }));
  };

  const updateProfile = (profile: Partial<UserHealthData['profile']>) => {
    setData(prev => ({ ...prev, profile: { ...prev.profile, ...profile } }));
  };

  const updateSettings = (settings: Partial<UserHealthData['settings']>) => {
    setData(prev => ({ ...prev, settings: { ...prev.settings, ...settings } }));
  };

  const updateGoals = (goals: Partial<UserHealthData['goals']>) => {
    setData(prev => ({ ...prev, goals: { ...prev.goals, ...goals } }));
  };

  const unlockAchievement = (id: string) => {
    setData(prev => {
      if (prev.achievements.includes(id)) return prev;
      return { ...prev, achievements: [...prev.achievements, id] };
    });
  };

  const addMetric = (metric: Partial<DayMetric>) => {
    const today = new Date().toISOString().split('T')[0];
    setData(prev => {
      const history = [...prev.history];
      const index = history.findIndex(h => h.date === today);
      
      let updatedDay: DayMetric;
      if (index > -1) {
        updatedDay = { ...history[index], ...metric };
        history[index] = updatedDay;
      } else {
        const lastWeight = history.length > 0 ? history[history.length - 1].weight : prev.profile.weight;
        updatedDay = {
          date: today,
          steps: 0,
          caloriesBurned: 0,
          caloriesConsumed: 0,
          weight: lastWeight,
          ...metric
        };
        history.push(updatedDay);
      }

      if (metric.steps && !metric.caloriesBurned) {
        updatedDay.caloriesBurned = Math.round(metric.steps * 0.045);
      }

      // Check for achievements
      const newAchievements = [...prev.achievements];
      if (updatedDay.steps >= prev.goals.steps && !newAchievements.includes('daily-steps')) {
        newAchievements.push('daily-steps');
      }

      return {
        ...prev,
        history,
        achievements: newAchievements,
        stats: {
          ...prev.stats,
          steps: updatedDay.steps,
          caloriesBurned: updatedDay.caloriesBurned,
          weight: updatedDay.weight || prev.stats.weight,
          activeMinutes: Math.floor(updatedDay.steps / 100)
        }
      };
    });
  };

  const addWater = (amount: number) => {
    setData(prev => {
      const newWater = prev.stats.waterIntake + amount;
      const newAchievements = [...prev.achievements];
      if (newWater >= prev.goals.water && !newAchievements.includes('daily-water')) {
        newAchievements.push('daily-water');
      }
      return {
        ...prev,
        achievements: newAchievements,
        stats: {
          ...prev.stats,
          waterIntake: newWater
        }
      };
    });
  };

  const completeDay = (day: number) => {
    setData(prev => {
      if (prev.progress.completedDays.includes(day)) return prev;
      
      const newCompleted = [...prev.progress.completedDays, day];
      // Only start timer if it's the current day being completed
      const isCurrentDay = day === prev.progress.currentDay;
      
      return {
        ...prev,
        progress: {
          ...prev.progress,
          completedDays: newCompleted,
          lastTimerStart: isCurrentDay ? new Date().toISOString() : prev.progress.lastTimerStart
        }
      };
    });
  };

  const resetData = () => {
    setData(DEFAULT_DATA);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <HealthDataContext.Provider value={{ 
      data, 
      t,
      addMetric, 
      addWater, 
      completeOnboarding,
      updateProfile,
      updateSettings,
      updateGoals,
      unlockAchievement,
      completeDay,
      resetData
    }}>
      {children}
    </HealthDataContext.Provider>
  );
}

export function useHealthData() {
  const context = useContext(HealthDataContext);
  if (context === undefined) {
    throw new Error('useHealthData must be used within a HealthDataProvider');
  }
  return context;
}
