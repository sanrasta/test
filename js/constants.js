// Application Constants

// Workout Types
export const WORKOUT_TYPES = {
  STRENGTH: 'strength',
  CARDIO: 'cardio',
  FLEXIBILITY: 'flexibility',
  SPORTS: 'sports',
  CUSTOM: 'custom'
};

// Exercise Categories
export const EXERCISE_CATEGORIES = {
  STRENGTH: 'strength',
  CARDIO: 'cardio',
  FLEXIBILITY: 'flexibility',
  BALANCE: 'balance',
  PLYOMETRICS: 'plyometrics'
};

// Muscle Groups
export const MUSCLE_GROUPS = {
  CHEST: 'chest',
  BACK: 'back',
  SHOULDERS: 'shoulders',
  BICEPS: 'biceps',
  TRICEPS: 'triceps',
  FOREARMS: 'forearms',
  ABS: 'abs',
  OBLIQUES: 'obliques',
  QUADS: 'quads',
  HAMSTRINGS: 'hamstrings',
  GLUTES: 'glutes',
  CALVES: 'calves',
  FULL_BODY: 'full_body'
};

// Difficulty Levels
export const DIFFICULTY_LEVELS = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced'
};

// Fitness Levels
export const FITNESS_LEVELS = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced'
};

// Goal Types
export const GOAL_TYPES = {
  WEIGHT: 'weight',
  STRENGTH: 'strength',
  ENDURANCE: 'endurance',
  FLEXIBILITY: 'flexibility',
  CUSTOM: 'custom'
};

// Units
export const UNITS = {
  METRIC: 'metric',
  IMPERIAL: 'imperial'
};

// Weight Units
export const WEIGHT_UNITS = {
  KG: 'kg',
  LBS: 'lbs'
};

// Distance Units
export const DISTANCE_UNITS = {
  METERS: 'meters',
  KILOMETERS: 'kilometers',
  MILES: 'miles',
  YARDS: 'yards'
};

// Time Units
export const TIME_UNITS = {
  SECONDS: 'seconds',
  MINUTES: 'minutes',
  HOURS: 'hours'
};

// Calorie Calculation Factors (MET values)
export const MET_VALUES = {
  // Strength Training
  STRENGTH_LIGHT: 3.5,
  STRENGTH_MODERATE: 5.0,
  STRENGTH_VIGOROUS: 6.0,
  STRENGTH_INTENSE: 8.0,
  
  // Cardio
  WALKING_SLOW: 2.5,
  WALKING_MODERATE: 3.5,
  WALKING_BRISK: 4.5,
  JOGGING: 7.0,
  RUNNING_MODERATE: 9.8,
  RUNNING_FAST: 11.5,
  CYCLING_LIGHT: 4.0,
  CYCLING_MODERATE: 8.0,
  CYCLING_VIGOROUS: 12.0,
  SWIMMING_LIGHT: 6.0,
  SWIMMING_MODERATE: 8.0,
  SWIMMING_VIGOROUS: 10.0,
  ROWING_MODERATE: 7.0,
  ROWING_VIGOROUS: 12.0,
  ELLIPTICAL: 5.0,
  STAIR_CLIMBING: 8.0,
  JUMP_ROPE: 12.3,
  
  // Sports
  BASKETBALL: 6.5,
  SOCCER: 7.0,
  TENNIS: 7.3,
  BOXING: 12.8,
  MARTIAL_ARTS: 10.3,
  
  // Flexibility
  YOGA_LIGHT: 2.5,
  YOGA_MODERATE: 3.0,
  PILATES: 3.0,
  STRETCHING: 2.3
};

// Calorie calculation formula: calories = MET * weight(kg) * duration(hours)
export const CALORIE_CALCULATION = {
  FORMULA: 'MET * weight_kg * duration_hours',
  DEFAULT_MET: 5.0
};

// Time Periods
export const TIME_PERIODS = {
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  YEARLY: 'yearly',
  ALL_TIME: 'all_time'
};

// Chart Time Ranges
export const CHART_RANGES = {
  WEEK: '7d',
  MONTH: '30d',
  THREE_MONTHS: '90d',
  SIX_MONTHS: '180d',
  YEAR: '365d'
};

// Default Values
export const DEFAULTS = {
  REST_PERIOD: 60, // seconds
  SETS: 3,
  REPS: 10,
  WORKOUT_DURATION: 45, // minutes
  WEIGHT_UNIT: WEIGHT_UNITS.KG,
  DISTANCE_UNIT: DISTANCE_UNITS.KILOMETERS,
  THEME: 'light'
};

// Validation Constraints
export const VALIDATION = {
  MIN_WEIGHT: 0.5,
  MAX_WEIGHT: 500,
  MIN_REPS: 1,
  MAX_REPS: 1000,
  MIN_SETS: 1,
  MAX_SETS: 100,
  MIN_DURATION: 1, // seconds
  MAX_DURATION: 86400, // 24 hours in seconds
  MIN_REST_PERIOD: 0,
  MAX_REST_PERIOD: 600, // 10 minutes
  MIN_DISTANCE: 0.01,
  MAX_DISTANCE: 1000,
  MIN_CALORIES: 0,
  MAX_CALORIES: 10000,
  MIN_AGE: 13,
  MAX_AGE: 120,
  MIN_HEIGHT: 50, // cm
  MAX_HEIGHT: 300, // cm
  MIN_BODY_WEIGHT: 20, // kg
  MAX_BODY_WEIGHT: 500 // kg
};

// Local Storage Keys
export const STORAGE_KEYS = {
  USER: 'mr_coach_user',
  WORKOUTS: 'mr_coach_workouts',
  EXERCISES: 'mr_coach_exercises',
  PROGRESS: 'mr_coach_progress',
  GOALS: 'mr_coach_goals',
  SETTINGS: 'mr_coach_settings',
  THEME: 'mr_coach_theme',
  AUTH_TOKEN: 'mr_coach_auth_token'
};

// API Endpoints (for future backend integration)
export const API_ENDPOINTS = {
  BASE_URL: '/api/v1',
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh'
  },
  WORKOUTS: {
    LIST: '/workouts',
    CREATE: '/workouts',
    GET: '/workouts/:id',
    UPDATE: '/workouts/:id',
    DELETE: '/workouts/:id'
  },
  EXERCISES: {
    LIST: '/exercises',
    GET: '/exercises/:id'
  },
  PROGRESS: {
    LIST: '/progress',
    CREATE: '/progress',
    GET: '/progress/:id',
    UPDATE: '/progress/:id',
    DELETE: '/progress/:id'
  },
  GOALS: {
    LIST: '/goals',
    CREATE: '/goals',
    GET: '/goals/:id',
    UPDATE: '/goals/:id',
    DELETE: '/goals/:id'
  },
  USER: {
    PROFILE: '/user/profile',
    UPDATE: '/user/profile',
    SETTINGS: '/user/settings'
  }
};

// Notification Types
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
};

// Animation Durations (ms)
export const ANIMATION_DURATIONS = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500
};

// Breakpoints (px)
export const BREAKPOINTS = {
  MOBILE: 640,
  TABLET: 1024,
  DESKTOP: 1440
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100]
};

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM DD, YYYY',
  FULL: 'MMMM DD, YYYY',
  SHORT: 'MM/DD/YYYY',
  ISO: 'YYYY-MM-DD',
  TIME: 'HH:mm',
  DATETIME: 'MMM DD, YYYY HH:mm'
};

// Achievement Badges
export const ACHIEVEMENTS = {
  FIRST_WORKOUT: 'first_workout',
  WEEK_STREAK: 'week_streak',
  MONTH_STREAK: 'month_streak',
  TEN_WORKOUTS: 'ten_workouts',
  FIFTY_WORKOUTS: 'fifty_workouts',
  HUNDRED_WORKOUTS: 'hundred_workouts',
  THOUSAND_CALORIES: 'thousand_calories',
  GOAL_ACHIEVED: 'goal_achieved'
};

// Equipment Types
export const EQUIPMENT = {
  NONE: 'none',
  BARBELL: 'barbell',
  DUMBBELL: 'dumbbell',
  KETTLEBELL: 'kettlebell',
  RESISTANCE_BAND: 'resistance_band',
  CABLE: 'cable',
  MACHINE: 'machine',
  BODYWEIGHT: 'bodyweight',
  BENCH: 'bench',
  PULL_UP_BAR: 'pull_up_bar',
  YOGA_MAT: 'yoga_mat',
  FOAM_ROLLER: 'foam_roller',
  MEDICINE_BALL: 'medicine_ball',
  EXERCISE_BALL: 'exercise_ball',
  JUMP_ROPE: 'jump_rope',
  TREADMILL: 'treadmill',
  BIKE: 'bike',
  ROWING_MACHINE: 'rowing_machine',
  ELLIPTICAL: 'elliptical'
};

// Gender Options
export const GENDER = {
  MALE: 'male',
  FEMALE: 'female',
  OTHER: 'other',
  PREFER_NOT_TO_SAY: 'prefer_not_to_say'
};

// App Configuration
export const APP_CONFIG = {
  NAME: 'Mr. Coach',
  VERSION: '1.0.0',
  DESCRIPTION: 'Your Personal Fitness Dashboard',
  AUTHOR: 'Mr. Coach Team',
  SUPPORT_EMAIL: 'support@mrcoach.app'
};
