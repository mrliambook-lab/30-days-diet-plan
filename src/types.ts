export interface UserProfile {
  uid: string;
  name: string;
  currentWeight: number;
  targetWeight: number;
  height: number;
  dailyCalorieGoal: number;
  dailyWaterGoal: number;
  createdAt: string;
}

export interface DailyLog {
  userId: string;
  date: string; // YYYY-MM-DD
  caloriesConsumed: number;
  caloriesBurned: number;
  waterIntake: number; // in ml
  weight?: number;
  completedTasks: string[];
}

export interface Recipe {
  name: string;
  ingredients: string[];
  steps: string[];
  calories: number;
  benefits: string[];
  prepTime: string;
}

export interface DayPlan {
  day: number;
  morningDrink: Recipe;
  breakfast: Recipe;
  snack1: Recipe;
  lunch: Recipe;
  snack2: Recipe;
  dinner: Recipe;
  totalCalories: number;
}

export interface HealthStats {
  steps: number;
  caloriesBurned: number;
  activeMinutes: number;
  waterIntake: number;
  weight: number;
}

export interface DayMetric {
  date: string; // YYYY-MM-DD
  steps: number;
  caloriesBurned: number;
  caloriesConsumed: number;
  weight: number;
}

export interface UserHealthData {
  onboarded: boolean;
  profile: {
    name: string;
    username: string;
    email: string;
    phone: string;
    bio: string;
    photoUrl?: string;
    age: number;
    gender: 'male' | 'female' | 'other';
    height: number; // cm
    weight: number; // kg
    goalWeight: number; // kg
    activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
    fitnessGoal: 'weight-loss' | 'muscle-gain' | 'fitness' | 'health-control';
    medicalConditions: string[];
    foodPreference: 'vegetarian' | 'non-vegetarian' | 'vegan';
  };
  goals: {
    calories: number;
    water: number;
    steps: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  settings: {
    theme: 'light' | 'dark' | 'system';
    language: string;
    fontSize: 'small' | 'medium' | 'large';
    notifications: {
      meals: boolean;
      water: boolean;
      breakfast: boolean;
      lunch: boolean;
      dinner: boolean;
    };
    privacy: {
      privateProfile: boolean;
      dataSync: boolean;
    };
  };
  stats: HealthStats;
  history: DayMetric[];
  achievements: string[];
  progress: UserProgress;
}

export interface UserProgress {
  completedDays: number[];
  currentDay: number;
  lastTimerStart: string | null; // ISO string
}

export type AppTab = 'home' | 'diet' | 'activity' | 'recipes' | 'profile';
