/**
 * LocalStorage utility module for persisting workout and calorie data
 * Provides methods to save, retrieve, and manage fitness data in browser storage
 */

const STORAGE_KEYS = {
  WORKOUTS: 'mrcoach_workouts',
  EXERCISES: 'mrcoach_exercises',
  PROGRESS: 'mrcoach_progress',
  USER_PROFILE: 'mrcoach_user_profile',
  GOALS: 'mrcoach_goals',
  MEASUREMENTS: 'mrcoach_measurements',
  TEMPLATES: 'mrcoach_templates',
  SETTINGS: 'mrcoach_settings'
};

/**
 * Storage utility object
 */
const Storage = {
  /**
   * Save data to localStorage
   * @param {string} key - Storage key
   * @param {any} data - Data to store
   * @returns {boolean} Success status
   */
  save(key, data) {
    try {
      const serialized = JSON.stringify(data);
      localStorage.setItem(key, serialized);
      return true;
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      return false;
    }
  },

  /**
   * Retrieve data from localStorage
   * @param {string} key - Storage key
   * @param {any} defaultValue - Default value if key doesn't exist
   * @returns {any} Retrieved data or default value
   */
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  },

  /**
   * Remove data from localStorage
   * @param {string} key - Storage key
   * @returns {boolean} Success status
   */
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  },

  /**
   * Clear all app data from localStorage
   * @returns {boolean} Success status
   */
  clearAll() {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  },

  /**
   * Check if localStorage is available
   * @returns {boolean} Availability status
   */
  isAvailable() {
    try {
      const testKey = '__storage_test__';
      localStorage.setItem(testKey, 'test');
      localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  },

  /**
   * Get storage size in bytes
   * @returns {number} Storage size
   */
  getStorageSize() {
    let total = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        total += localStorage[key].length + key.length;
      }
    }
    return total;
  },

  /**
   * Export all app data
   * @returns {object} All stored data
   */
  exportData() {
    const data = {};
    Object.entries(STORAGE_KEYS).forEach(([name, key]) => {
      data[name] = this.get(key, null);
    });
    return data;
  },

  /**
   * Import data into storage
   * @param {object} data - Data to import
   * @returns {boolean} Success status
   */
  importData(data) {
    try {
      Object.entries(data).forEach(([name, value]) => {
        if (STORAGE_KEYS[name]) {
          this.save(STORAGE_KEYS[name], value);
        }
      });
      return true;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  }
};

/**
 * Workout-specific storage methods
 */
const WorkoutStorage = {
  /**
   * Get all workouts
   * @returns {Array} Array of workout objects
   */
  getAll() {
    return Storage.get(STORAGE_KEYS.WORKOUTS, []);
  },

  /**
   * Save a new workout
   * @param {object} workout - Workout data
   * @returns {object} Saved workout with ID
   */
  save(workout) {
    const workouts = this.getAll();
    const newWorkout = {
      ...workout,
      id: workout.id || Date.now().toString(),
      createdAt: workout.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    workouts.push(newWorkout);
    Storage.save(STORAGE_KEYS.WORKOUTS, workouts);
    return newWorkout;
  },

  /**
   * Update an existing workout
   * @param {string} id - Workout ID
   * @param {object} updates - Updated workout data
   * @returns {object|null} Updated workout or null
   */
  update(id, updates) {
    const workouts = this.getAll();
    const index = workouts.findIndex(w => w.id === id);
    if (index !== -1) {
      workouts[index] = {
        ...workouts[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      Storage.save(STORAGE_KEYS.WORKOUTS, workouts);
      return workouts[index];
    }
    return null;
  },

  /**
   * Delete a workout
   * @param {string} id - Workout ID
   * @returns {boolean} Success status
   */
  delete(id) {
    const workouts = this.getAll();
    const filtered = workouts.filter(w => w.id !== id);
    return Storage.save(STORAGE_KEYS.WORKOUTS, filtered);
  },

  /**
   * Get a single workout by ID
   * @param {string} id - Workout ID
   * @returns {object|null} Workout or null
   */
  getById(id) {
    const workouts = this.getAll();
    return workouts.find(w => w.id === id) || null;
  },

  /**
   * Get workouts within a date range
   * @param {Date} startDate - Start date
   * @param {Date} endDate - End date
   * @returns {Array} Filtered workouts
   */
  getByDateRange(startDate, endDate) {
    const workouts = this.getAll();
    return workouts.filter(w => {
      const workoutDate = new Date(w.date || w.createdAt);
      return workoutDate >= startDate && workoutDate <= endDate;
    });
  }
};

/**
 * Progress-specific storage methods
 */
const ProgressStorage = {
  /**
   * Get all progress entries
   * @returns {Array} Array of progress objects
   */
  getAll() {
    return Storage.get(STORAGE_KEYS.PROGRESS, []);
  },

  /**
   * Save a progress entry
   * @param {object} entry - Progress data
   * @returns {object} Saved entry
   */
  save(entry) {
    const progress = this.getAll();
    const newEntry = {
      ...entry,
      id: entry.id || Date.now().toString(),
      date: entry.date || new Date().toISOString()
    };
    progress.push(newEntry);
    Storage.save(STORAGE_KEYS.PROGRESS, progress);
    return newEntry;
  },

  /**
   * Get latest progress entry
   * @returns {object|null} Latest entry or null
   */
  getLatest() {
    const progress = this.getAll();
    return progress.length > 0 ? progress[progress.length - 1] : null;
  }
};

/**
 * User profile storage methods
 */
const UserStorage = {
  /**
   * Get user profile
   * @returns {object} User profile data
   */
  getProfile() {
    return Storage.get(STORAGE_KEYS.USER_PROFILE, {
      name: '',
      age: null,
      height: null,
      weight: null,
      goal: '',
      createdAt: new Date().toISOString()
    });
  },

  /**
   * Update user profile
   * @param {object} profile - Profile data
   * @returns {boolean} Success status
   */
  updateProfile(profile) {
    const current = this.getProfile();
    const updated = {
      ...current,
      ...profile,
      updatedAt: new Date().toISOString()
    };
    return Storage.save(STORAGE_KEYS.USER_PROFILE, updated);
  }
};

/**
 * Initialize storage with default data if needed
 */
function initializeStorage() {
  if (!Storage.isAvailable()) {
    console.warn('localStorage is not available');
    return false;
  }

  // Initialize with empty arrays if not exists
  if (!Storage.get(STORAGE_KEYS.WORKOUTS)) {
    Storage.save(STORAGE_KEYS.WORKOUTS, []);
  }
  if (!Storage.get(STORAGE_KEYS.EXERCISES)) {
    Storage.save(STORAGE_KEYS.EXERCISES, []);
  }
  if (!Storage.get(STORAGE_KEYS.PROGRESS)) {
    Storage.save(STORAGE_KEYS.PROGRESS, []);
  }

  return true;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    Storage,
    WorkoutStorage,
    ProgressStorage,
    UserStorage,
    STORAGE_KEYS,
    initializeStorage
  };
}