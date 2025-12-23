/**
 * Calorie Tracker Module
 * Handles tracking and calculating calories burned with data persistence
 */

class CalorieTracker {
  constructor() {
    this.storageKey = 'mrcoach_calories';
    this.data = this.loadData();
  }

  /**
   * Load calorie data from localStorage
   * @returns {Object} Calorie tracking data
   */
  loadData() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading calorie data:', error);
    }
    return {
      dailyEntries: {},
      totalCalories: 0,
      weeklyGoal: 2000,
      lastUpdated: new Date().toISOString()
    };
  }

  /**
   * Save calorie data to localStorage
   */
  saveData() {
    try {
      this.data.lastUpdated = new Date().toISOString();
      localStorage.setItem(this.storageKey, JSON.stringify(this.data));
    } catch (error) {
      console.error('Error saving calorie data:', error);
    }
  }

  /**
   * Calculate calories burned based on exercise type, duration, and user weight
   * @param {string} exerciseType - Type of exercise
   * @param {number} duration - Duration in minutes
   * @param {number} weight - User weight in kg (default: 70)
   * @returns {number} Estimated calories burned
   */
  calculateCalories(exerciseType, duration, weight = 70) {
    // MET (Metabolic Equivalent of Task) values for different exercises
    const metValues = {
      // Cardio
      'running': 9.8,
      'jogging': 7.0,
      'walking': 3.8,
      'cycling': 7.5,
      'swimming': 8.0,
      'rowing': 6.0,
      'jumping_rope': 12.3,
      'elliptical': 5.0,
      'stair_climbing': 8.8,
      'hiking': 6.0,
      
      // Strength Training
      'weight_lifting': 6.0,
      'bodyweight': 5.0,
      'circuit_training': 8.0,
      'crossfit': 10.0,
      'powerlifting': 6.0,
      
      // Sports
      'basketball': 6.5,
      'soccer': 7.0,
      'tennis': 7.3,
      'boxing': 9.0,
      'martial_arts': 10.3,
      'volleyball': 4.0,
      
      // Low Impact
      'yoga': 2.5,
      'pilates': 3.0,
      'stretching': 2.3,
      'tai_chi': 3.0,
      
      // Default
      'general': 5.0
    };

    const met = metValues[exerciseType.toLowerCase()] || metValues['general'];
    
    // Formula: Calories = MET × weight (kg) × duration (hours)
    const calories = met * weight * (duration / 60);
    
    return Math.round(calories);
  }

  /**
   * Log calories burned for a workout
   * @param {Object} workout - Workout object
   * @returns {number} Calories burned
   */
  logWorkout(workout) {
    const { exercises, duration, date, userId } = workout;
    let totalCalories = 0;

    // Get user weight from profile or use default
    const userWeight = this.getUserWeight(userId);

    if (exercises && exercises.length > 0) {
      // Calculate calories for each exercise
      exercises.forEach(exercise => {
        const exerciseDuration = exercise.duration || (duration / exercises.length);
        const calories = this.calculateCalories(
          exercise.category || 'general',
          exerciseDuration,
          userWeight
        );
        totalCalories += calories;
      });
    } else {
      // If no exercises specified, use general calculation
      totalCalories = this.calculateCalories('general', duration, userWeight);
    }

    // Store the entry
    this.addEntry(date, totalCalories, workout);

    return totalCalories;
  }

  /**
   * Add a calorie entry for a specific date
   * @param {Date|string} date - Date of the entry
   * @param {number} calories - Calories burned
   * @param {Object} workout - Associated workout data
   */
  addEntry(date, calories, workout = null) {
    const dateKey = this.getDateKey(date);
    
    if (!this.data.dailyEntries[dateKey]) {
      this.data.dailyEntries[dateKey] = {
        date: dateKey,
        totalCalories: 0,
        workouts: []
      };
    }

    this.data.dailyEntries[dateKey].totalCalories += calories;
    
    if (workout) {
      this.data.dailyEntries[dateKey].workouts.push({
        id: workout.id,
        name: workout.name,
        calories: calories,
        timestamp: new Date().toISOString()
      });
    }

    this.data.totalCalories += calories;
    this.saveData();
  }

  /**
   * Get calories burned for a specific date
   * @param {Date|string} date - Date to query
   * @returns {number} Calories burned on that date
   */
  getCaloriesForDate(date) {
    const dateKey = this.getDateKey(date);
    return this.data.dailyEntries[dateKey]?.totalCalories || 0;
  }

  /**
   * Get calories burned for the current week
   * @returns {number} Total calories this week
   */
  getWeeklyCalories() {
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay()); // Start of week (Sunday)
    weekStart.setHours(0, 0, 0, 0);

    let weeklyTotal = 0;
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + i);
      weeklyTotal += this.getCaloriesForDate(date);
    }

    return weeklyTotal;
  }

  /**
   * Get calories burned for the current month
   * @returns {number} Total calories this month
   */
  getMonthlyCalories() {
    const today = new Date();
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    let monthlyTotal = 0;
    
    for (let d = new Date(monthStart); d <= monthEnd; d.setDate(d.getDate() + 1)) {
      monthlyTotal += this.getCaloriesForDate(d);
    }

    return monthlyTotal;
  }

  /**
   * Get calorie data for a date range
   * @param {Date} startDate - Start date
   * @param {Date} endDate - End date
   * @returns {Array} Array of daily calorie entries
   */
  getCaloriesForRange(startDate, endDate) {
    const entries = [];
    const start = new Date(startDate);
    const end = new Date(endDate);

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const dateKey = this.getDateKey(d);
      entries.push({
        date: dateKey,
        calories: this.getCaloriesForDate(d),
        workouts: this.data.dailyEntries[dateKey]?.workouts || []
      });
    }

    return entries;
  }

  /**
   * Get weekly calorie breakdown (last 7 days)
   * @returns {Array} Array of daily totals
   */
  getWeeklyBreakdown() {
    const breakdown = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      
      breakdown.push({
        date: this.getDateKey(date),
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        calories: this.getCaloriesForDate(date)
      });
    }

    return breakdown;
  }

  /**
   * Set weekly calorie goal
   * @param {number} goal - Target calories per week
   */
  setWeeklyGoal(goal) {
    this.data.weeklyGoal = goal;
    this.saveData();
  }

  /**
   * Get weekly goal
   * @returns {number} Weekly calorie goal
   */
  getWeeklyGoal() {
    return this.data.weeklyGoal;
  }

  /**
   * Calculate progress towards weekly goal
   * @returns {Object} Progress data
   */
  getWeeklyProgress() {
    const current = this.getWeeklyCalories();
    const goal = this.data.weeklyGoal;
    const percentage = goal > 0 ? Math.round((current / goal) * 100) : 0;

    return {
      current,
      goal,
      percentage,
      remaining: Math.max(0, goal - current),
      achieved: current >= goal
    };
  }

  /**
   * Get total calories burned all time
   * @returns {number} Total calories
   */
  getTotalCalories() {
    return this.data.totalCalories;
  }

  /**
   * Get average daily calories
   * @param {number} days - Number of days to average (default: 30)
   * @returns {number} Average calories per day
   */
  getAverageDailyCalories(days = 30) {
    const today = new Date();
    let total = 0;
    let daysWithData = 0;

    for (let i = 0; i < days; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const calories = this.getCaloriesForDate(date);
      
      if (calories > 0) {
        total += calories;
        daysWithData++;
      }
    }

    return daysWithData > 0 ? Math.round(total / daysWithData) : 0;
  }

  /**
   * Get user weight from profile
   * @param {string} userId - User ID
   * @returns {number} User weight in kg
   */
  getUserWeight(userId) {
    try {
      const profileKey = `mrcoach_profile_${userId}`;
      const profile = JSON.parse(localStorage.getItem(profileKey) || '{}');
      return profile.weight || 70; // Default 70kg
    } catch (error) {
      return 70;
    }
  }

  /**
   * Convert date to storage key format (YYYY-MM-DD)
   * @param {Date|string} date - Date to convert
   * @returns {string} Date key
   */
  getDateKey(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  /**
   * Clear all calorie data
   */
  clearAllData() {
    this.data = {
      dailyEntries: {},
      totalCalories: 0,
      weeklyGoal: 2000,
      lastUpdated: new Date().toISOString()
    };
    this.saveData();
  }

  /**
   * Export calorie data
   * @returns {Object} All calorie data
   */
  exportData() {
    return JSON.parse(JSON.stringify(this.data));
  }

  /**
   * Import calorie data
   * @param {Object} data - Data to import
   */
  importData(data) {
    if (data && typeof data === 'object') {
      this.data = {
        dailyEntries: data.dailyEntries || {},
        totalCalories: data.totalCalories || 0,
        weeklyGoal: data.weeklyGoal || 2000,
        lastUpdated: new Date().toISOString()
      };
      this.saveData();
    }
  }
}

// Export singleton instance
const calorieTracker = new CalorieTracker();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = calorieTracker;
}