/**
 * LocalStorage utility module for persisting workout and calorie data
 * Provides methods to save, retrieve, and manage fitness data in browser storage
 */

const STORAGE_KEYS = {
  WORKOUTS: 'mrcoach_workouts',
  EXERCISES: 'mrcoach_exercises',
  PROGRESS: 'mrcoach_progress',
  GOALS: 'mrcoach_goals',
  USER_PROFILE: 'mrcoach_user_profile',
  SETTINGS: 'mrcoach_settings',
  STATS: 'mrcoach_stats'
};

/**
 * Storage utility object
 */
const Storage = {
  /**
   * Save data to localStorage
   * @param {string} key - Storage key
   * @param {*} data - Data to store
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
   * @param {*} defaultValue - Default value if key doesn't exist
   * @returns {*} Retrieved data or default value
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
  clear() {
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
   * Check if a key exists in localStorage
   * @param {string} key - Storage key
   * @returns {boolean} True if key exists
   */
  exists(key) {
    return localStorage.getItem(key) !== null;
  },

  // Workout-specific methods
  workouts: {
    getAll() {
      return Storage.get(STORAGE_KEYS.WORKOUTS, []);
    },

    save(workouts) {
      return Storage.save(STORAGE_KEYS.WORKOUTS, workouts);
    },

    add(workout) {
      const workouts = this.getAll();
      workouts.push({
        ...workout,
        id: workout.id || Date.now().toString(),
        createdAt: workout.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      return this.save(workouts);
    },

    update(id, updatedWorkout) {
      const workouts = this.getAll();
      const index = workouts.findIndex(w => w.id === id);
      if (index !== -1) {
        workouts[index] = {
          ...workouts[index],
          ...updatedWorkout,
          updatedAt: new Date().toISOString()
        };
        return this.save(workouts);
      }
      return false;
    },

    delete(id) {
      const workouts = this.getAll();
      const filtered = workouts.filter(w => w.id !== id);
      return this.save(filtered);
    },

    getById(id) {
      const workouts = this.getAll();
      return workouts.find(w => w.id === id);
    },

    getByDateRange(startDate, endDate) {
      const workouts = this.getAll();
      return workouts.filter(w => {
        const workoutDate = new Date(w.date);
        return workoutDate >= startDate && workoutDate <= endDate;
      });
    }
  },

  // Exercise-specific methods
  exercises: {
    getAll() {
      return Storage.get(STORAGE_KEYS.EXERCISES, []);
    },

    save(exercises) {
      return Storage.save(STORAGE_KEYS.EXERCISES, exercises);
    },

    add(exercise) {
      const exercises = this.getAll();
      exercises.push({
        ...exercise,
        id: exercise.id || Date.now().toString()
      });
      return this.save(exercises);
    },

    getByCategory(category) {
      const exercises = this.getAll();
      return exercises.filter(e => e.category === category);
    },

    getByMuscleGroup(muscleGroup) {
      const exercises = this.getAll();
      return exercises.filter(e => 
        e.muscleGroups && e.muscleGroups.includes(muscleGroup)
      );
    }
  },

  // Progress tracking methods
  progress: {
    getAll() {
      return Storage.get(STORAGE_KEYS.PROGRESS, []);
    },

    save(entries) {
      return Storage.save(STORAGE_KEYS.PROGRESS, entries);
    },

    add(entry) {
      const entries = this.getAll();
      entries.push({
        ...entry,
        id: entry.id || Date.now().toString(),
        date: entry.date || new Date().toISOString()
      });
      // Sort by date descending
      entries.sort((a, b) => new Date(b.date) - new Date(a.date));
      return this.save(entries);
    },

    getLatest() {
      const entries = this.getAll();
      return entries.length > 0 ? entries[0] : null;
    },

    getByDateRange(startDate, endDate) {
      const entries = this.getAll();
      return entries.filter(e => {
        const entryDate = new Date(e.date);
        return entryDate >= startDate && entryDate <= endDate;
      });
    }
  },

  // Goals management methods
  goals: {
    getAll() {
      return Storage.get(STORAGE_KEYS.GOALS, []);
    },

    save(goals) {
      return Storage.save(STORAGE_KEYS.GOALS, goals);
    },

    add(goal) {
      const goals = this.getAll();
      goals.push({
        ...goal,
        id: goal.id || Date.now().toString(),
        createdAt: goal.createdAt || new Date().toISOString(),
        completed: goal.completed || false
      });
      return this.save(goals);
    },

    update(id, updatedGoal) {
      const goals = this.getAll();
      const index = goals.findIndex(g => g.id === id);
      if (index !== -1) {
        goals[index] = {
          ...goals[index],
          ...updatedGoal,
          updatedAt: new Date().toISOString()
        };
        return this.save(goals);
      }
      return false;
    },

    delete(id) {
      const goals = this.getAll();
      const filtered = goals.filter(g => g.id !== id);
      return this.save(filtered);
    },

    getActive() {
      const goals = this.getAll();
      return goals.filter(g => !g.completed);
    },

    getCompleted() {
      const goals = this.getAll();
      return goals.filter(g => g.completed);
    }
  },

  // User profile methods
  profile: {
    get() {
      return Storage.get(STORAGE_KEYS.USER_PROFILE, null);
    },

    save(profile) {
      return Storage.save(STORAGE_KEYS.USER_PROFILE, {
        ...profile,
        updatedAt: new Date().toISOString()
      });
    },

    update(updates) {
      const profile = this.get() || {};
      return this.save({
        ...profile,
        ...updates
      });
    }
  },

  // Settings methods
  settings: {
    get() {
      return Storage.get(STORAGE_KEYS.SETTINGS, {
        theme: 'light',
        units: 'metric',
        notifications: true
      });
    },

    save(settings) {
      return Storage.save(STORAGE_KEYS.SETTINGS, settings);
    },

    update(updates) {
      const settings = this.get();
      return this.save({
        ...settings,
        ...updates
      });
    }
  },

  // Statistics methods
  stats: {
    get() {
      return Storage.get(STORAGE_KEYS.STATS, {
        totalWorkouts: 0,
        totalCaloriesBurned: 0,
        totalActiveMinutes: 0,
        currentStreak: 0,
        longestStreak: 0,
        lastWorkoutDate: null
      });
    },

    save(stats) {
      return Storage.save(STORAGE_KEYS.STATS, stats);
    },

    update(updates) {
      const stats = this.get();
      return this.save({
        ...stats,
        ...updates
      });
    },

    incrementWorkout(caloriesBurned = 0, duration = 0) {
      const stats = this.get();
      const today = new Date().toDateString();
      const lastWorkout = stats.lastWorkoutDate ? new Date(stats.lastWorkoutDate).toDateString() : null;
      
      let newStreak = stats.currentStreak;
      if (lastWorkout !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();
        
        if (lastWorkout === yesterdayStr) {
          newStreak++;
        } else if (lastWorkout !== today) {
          newStreak = 1;
        }
      }

      return this.save({
        totalWorkouts: stats.totalWorkouts + 1,
        totalCaloriesBurned: stats.totalCaloriesBurned + caloriesBurned,
        totalActiveMinutes: stats.totalActiveMinutes + duration,
        currentStreak: newStreak,
        longestStreak: Math.max(stats.longestStreak, newStreak),
        lastWorkoutDate: new Date().toISOString()
      });
    }
  },

  /**
   * Export all data as JSON
   * @returns {Object} All stored data
   */
  exportData() {
    return {
      workouts: this.workouts.getAll(),
      exercises: this.exercises.getAll(),
      progress: this.progress.getAll(),
      goals: this.goals.getAll(),
      profile: this.profile.get(),
      settings: this.settings.get(),
      stats: this.stats.get(),
      exportDate: new Date().toISOString()
    };
  },

  /**
   * Import data from JSON
   * @param {Object} data - Data to import
   * @returns {boolean} Success status
   */
  importData(data) {
    try {
      if (data.workouts) this.workouts.save(data.workouts);
      if (data.exercises) this.exercises.save(data.exercises);
      if (data.progress) this.progress.save(data.progress);
      if (data.goals) this.goals.save(data.goals);
      if (data.profile) this.profile.save(data.profile);
      if (data.settings) this.settings.save(data.settings);
      if (data.stats) this.stats.save(data.stats);
      return true;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Storage;
}