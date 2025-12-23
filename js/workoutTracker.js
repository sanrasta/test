/**
 * Workout Tracker Module
 * Handles CRUD operations for workout completion data
 */

class WorkoutTracker {
  constructor() {
    this.storageKey = 'mrcoach_workouts';
    this.workouts = this.loadWorkouts();
  }

  /**
   * Load workouts from localStorage
   * @returns {Array} Array of workout objects
   */
  loadWorkouts() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading workouts:', error);
      return [];
    }
  }

  /**
   * Save workouts to localStorage
   */
  saveWorkouts() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.workouts));
    } catch (error) {
      console.error('Error saving workouts:', error);
    }
  }

  /**
   * Generate a unique ID
   * @returns {string} Unique identifier
   */
  generateId() {
    return `workout_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Create a new workout
   * @param {Object} workoutData - Workout data
   * @returns {Object} Created workout object
   */
  createWorkout(workoutData) {
    const workout = {
      id: this.generateId(),
      userId: workoutData.userId || 'default_user',
      name: workoutData.name || 'Untitled Workout',
      date: workoutData.date || new Date().toISOString(),
      duration: workoutData.duration || 0,
      exercises: workoutData.exercises || [],
      notes: workoutData.notes || '',
      caloriesBurned: workoutData.caloriesBurned || 0,
      completed: workoutData.completed !== undefined ? workoutData.completed : true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.workouts.push(workout);
    this.saveWorkouts();
    return workout;
  }

  /**
   * Get all workouts
   * @param {Object} filters - Optional filters
   * @returns {Array} Array of workouts
   */
  getAllWorkouts(filters = {}) {
    let filteredWorkouts = [...this.workouts];

    if (filters.userId) {
      filteredWorkouts = filteredWorkouts.filter(w => w.userId === filters.userId);
    }

    if (filters.completed !== undefined) {
      filteredWorkouts = filteredWorkouts.filter(w => w.completed === filters.completed);
    }

    if (filters.startDate) {
      filteredWorkouts = filteredWorkouts.filter(w => new Date(w.date) >= new Date(filters.startDate));
    }

    if (filters.endDate) {
      filteredWorkouts = filteredWorkouts.filter(w => new Date(w.date) <= new Date(filters.endDate));
    }

    if (filters.name) {
      filteredWorkouts = filteredWorkouts.filter(w => 
        w.name.toLowerCase().includes(filters.name.toLowerCase())
      );
    }

    return filteredWorkouts.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  /**
   * Get a workout by ID
   * @param {string} id - Workout ID
   * @returns {Object|null} Workout object or null
   */
  getWorkoutById(id) {
    return this.workouts.find(w => w.id === id) || null;
  }

  /**
   * Update a workout
   * @param {string} id - Workout ID
   * @param {Object} updates - Updated fields
   * @returns {Object|null} Updated workout or null
   */
  updateWorkout(id, updates) {
    const index = this.workouts.findIndex(w => w.id === id);
    
    if (index === -1) {
      console.error('Workout not found:', id);
      return null;
    }

    this.workouts[index] = {
      ...this.workouts[index],
      ...updates,
      id: this.workouts[index].id,
      createdAt: this.workouts[index].createdAt,
      updatedAt: new Date().toISOString()
    };

    this.saveWorkouts();
    return this.workouts[index];
  }

  /**
   * Delete a workout
   * @param {string} id - Workout ID
   * @returns {boolean} Success status
   */
  deleteWorkout(id) {
    const index = this.workouts.findIndex(w => w.id === id);
    
    if (index === -1) {
      console.error('Workout not found:', id);
      return false;
    }

    this.workouts.splice(index, 1);
    this.saveWorkouts();
    return true;
  }

  /**
   * Get workout statistics
   * @param {string} userId - User ID
   * @param {Object} options - Options for date range
   * @returns {Object} Statistics object
   */
  getWorkoutStats(userId = 'default_user', options = {}) {
    const userWorkouts = this.getAllWorkouts({ userId, completed: true });
    
    let filteredWorkouts = userWorkouts;
    
    if (options.startDate) {
      filteredWorkouts = filteredWorkouts.filter(w => 
        new Date(w.date) >= new Date(options.startDate)
      );
    }
    
    if (options.endDate) {
      filteredWorkouts = filteredWorkouts.filter(w => 
        new Date(w.date) <= new Date(options.endDate)
      );
    }

    const totalWorkouts = filteredWorkouts.length;
    const totalDuration = filteredWorkouts.reduce((sum, w) => sum + (w.duration || 0), 0);
    const totalCalories = filteredWorkouts.reduce((sum, w) => sum + (w.caloriesBurned || 0), 0);
    const totalExercises = filteredWorkouts.reduce((sum, w) => sum + (w.exercises?.length || 0), 0);

    return {
      totalWorkouts,
      totalDuration,
      totalCalories,
      totalExercises,
      averageDuration: totalWorkouts > 0 ? Math.round(totalDuration / totalWorkouts) : 0,
      averageCalories: totalWorkouts > 0 ? Math.round(totalCalories / totalWorkouts) : 0
    };
  }

  /**
   * Get current workout streak
   * @param {string} userId - User ID
   * @returns {number} Streak count in days
   */
  getWorkoutStreak(userId = 'default_user') {
    const userWorkouts = this.getAllWorkouts({ userId, completed: true });
    
    if (userWorkouts.length === 0) return 0;

    const workoutDates = userWorkouts
      .map(w => new Date(w.date).toDateString())
      .filter((date, index, self) => self.indexOf(date) === index)
      .sort((a, b) => new Date(b) - new Date(a));

    let streak = 0;
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();

    let checkDate = workoutDates[0] === today ? today : yesterday;
    
    if (workoutDates[0] !== today && workoutDates[0] !== yesterday) {
      return 0;
    }

    for (const dateStr of workoutDates) {
      if (dateStr === checkDate) {
        streak++;
        const prevDate = new Date(checkDate);
        prevDate.setDate(prevDate.getDate() - 1);
        checkDate = prevDate.toDateString();
      } else {
        break;
      }
    }

    return streak;
  }

  /**
   * Get workouts by date range
   * @param {string} startDate - Start date ISO string
   * @param {string} endDate - End date ISO string
   * @param {string} userId - User ID
   * @returns {Array} Workouts in date range
   */
  getWorkoutsByDateRange(startDate, endDate, userId = 'default_user') {
    return this.getAllWorkouts({
      userId,
      startDate,
      endDate
    });
  }

  /**
   * Get recent workouts
   * @param {number} limit - Number of workouts to return
   * @param {string} userId - User ID
   * @returns {Array} Recent workouts
   */
  getRecentWorkouts(limit = 5, userId = 'default_user') {
    return this.getAllWorkouts({ userId }).slice(0, limit);
  }

  /**
   * Clear all workouts (use with caution)
   * @returns {boolean} Success status
   */
  clearAllWorkouts() {
    this.workouts = [];
    this.saveWorkouts();
    return true;
  }

  /**
   * Export workouts as JSON
   * @param {string} userId - User ID
   * @returns {string} JSON string of workouts
   */
  exportWorkouts(userId = 'default_user') {
    const userWorkouts = this.getAllWorkouts({ userId });
    return JSON.stringify(userWorkouts, null, 2);
  }

  /**
   * Import workouts from JSON
   * @param {string} jsonData - JSON string of workouts
   * @returns {boolean} Success status
   */
  importWorkouts(jsonData) {
    try {
      const importedWorkouts = JSON.parse(jsonData);
      
      if (!Array.isArray(importedWorkouts)) {
        throw new Error('Invalid data format');
      }

      importedWorkouts.forEach(workout => {
        if (!this.getWorkoutById(workout.id)) {
          this.workouts.push(workout);
        }
      });

      this.saveWorkouts();
      return true;
    } catch (error) {
      console.error('Error importing workouts:', error);
      return false;
    }
  }
}

// Create and export singleton instance
const workoutTracker = new WorkoutTracker();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = workoutTracker;
}