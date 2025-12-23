/**
 * Workout Tracker Module
 * Manages workout data, tracking completed workouts, and updating workout counters
 */

class WorkoutTracker {
  constructor() {
    this.workouts = this.loadWorkouts();
    this.currentWorkout = null;
    this.workoutStartTime = null;
  }

  /**
   * Load workouts from localStorage
   */
  loadWorkouts() {
    try {
      const stored = localStorage.getItem('workouts');
      return stored ? JSON.parse(stored) : [];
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
      localStorage.setItem('workouts', JSON.stringify(this.workouts));
    } catch (error) {
      console.error('Error saving workouts:', error);
    }
  }

  /**
   * Start a new workout session
   */
  startWorkout(workoutName = 'Workout') {
    this.currentWorkout = {
      id: Date.now().toString(),
      name: workoutName,
      date: new Date().toISOString(),
      exercises: [],
      duration: 0,
      caloriesBurned: 0,
      status: 'in-progress'
    };
    this.workoutStartTime = Date.now();
    return this.currentWorkout;
  }

  /**
   * Add an exercise to the current workout
   */
  addExerciseToWorkout(exercise) {
    if (!this.currentWorkout) {
      throw new Error('No active workout. Start a workout first.');
    }

    const exerciseData = {
      id: Date.now().toString(),
      name: exercise.name,
      category: exercise.category,
      sets: exercise.sets || [],
      notes: exercise.notes || '',
      timestamp: new Date().toISOString()
    };

    this.currentWorkout.exercises.push(exerciseData);
    return exerciseData;
  }

  /**
   * Update an exercise in the current workout
   */
  updateExercise(exerciseId, updates) {
    if (!this.currentWorkout) {
      throw new Error('No active workout.');
    }

    const exerciseIndex = this.currentWorkout.exercises.findIndex(
      ex => ex.id === exerciseId
    );

    if (exerciseIndex === -1) {
      throw new Error('Exercise not found in current workout.');
    }

    this.currentWorkout.exercises[exerciseIndex] = {
      ...this.currentWorkout.exercises[exerciseIndex],
      ...updates
    };

    return this.currentWorkout.exercises[exerciseIndex];
  }

  /**
   * Remove an exercise from the current workout
   */
  removeExercise(exerciseId) {
    if (!this.currentWorkout) {
      throw new Error('No active workout.');
    }

    this.currentWorkout.exercises = this.currentWorkout.exercises.filter(
      ex => ex.id !== exerciseId
    );
  }

  /**
   * Calculate workout duration and calories
   */
  calculateWorkoutMetrics() {
    if (!this.currentWorkout || !this.workoutStartTime) {
      return { duration: 0, calories: 0 };
    }

    const duration = Math.floor((Date.now() - this.workoutStartTime) / 1000);
    
    // Simple calorie calculation based on exercise count and duration
    // More sophisticated calculation can be implemented based on exercise type and intensity
    const exerciseCount = this.currentWorkout.exercises.length;
    const calories = Math.floor((duration / 60) * exerciseCount * 5);

    return { duration, calories };
  }

  /**
   * Complete and save the current workout
   */
  completeWorkout() {
    if (!this.currentWorkout) {
      throw new Error('No active workout to complete.');
    }

    const metrics = this.calculateWorkoutMetrics();
    this.currentWorkout.duration = metrics.duration;
    this.currentWorkout.caloriesBurned = metrics.calories;
    this.currentWorkout.status = 'completed';
    this.currentWorkout.completedAt = new Date().toISOString();

    this.workouts.unshift(this.currentWorkout);
    this.saveWorkouts();

    const completedWorkout = { ...this.currentWorkout };
    this.currentWorkout = null;
    this.workoutStartTime = null;

    return completedWorkout;
  }

  /**
   * Cancel the current workout without saving
   */
  cancelWorkout() {
    this.currentWorkout = null;
    this.workoutStartTime = null;
  }

  /**
   * Get the current active workout
   */
  getCurrentWorkout() {
    return this.currentWorkout;
  }

  /**
   * Get all workouts
   */
  getAllWorkouts() {
    return this.workouts;
  }

  /**
   * Get workouts filtered by date range
   */
  getWorkoutsByDateRange(startDate, endDate) {
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();

    return this.workouts.filter(workout => {
      const workoutDate = new Date(workout.date).getTime();
      return workoutDate >= start && workoutDate <= end;
    });
  }

  /**
   * Get workout by ID
   */
  getWorkoutById(workoutId) {
    return this.workouts.find(workout => workout.id === workoutId);
  }

  /**
   * Delete a workout
   */
  deleteWorkout(workoutId) {
    this.workouts = this.workouts.filter(workout => workout.id !== workoutId);
    this.saveWorkouts();
  }

  /**
   * Update an existing workout
   */
  updateWorkout(workoutId, updates) {
    const workoutIndex = this.workouts.findIndex(w => w.id === workoutId);
    
    if (workoutIndex === -1) {
      throw new Error('Workout not found.');
    }

    this.workouts[workoutIndex] = {
      ...this.workouts[workoutIndex],
      ...updates
    };

    this.saveWorkouts();
    return this.workouts[workoutIndex];
  }

  /**
   * Get total workout count
   */
  getTotalWorkoutCount() {
    return this.workouts.length;
  }

  /**
   * Get workout count for a specific time period
   */
  getWorkoutCountByPeriod(period = 'week') {
    const now = new Date();
    let startDate;

    switch (period) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    }

    return this.getWorkoutsByDateRange(startDate, now).length;
  }

  /**
   * Get total calories burned
   */
  getTotalCaloriesBurned() {
    return this.workouts.reduce((total, workout) => {
      return total + (workout.caloriesBurned || 0);
    }, 0);
  }

  /**
   * Get total workout duration in seconds
   */
  getTotalDuration() {
    return this.workouts.reduce((total, workout) => {
      return total + (workout.duration || 0);
    }, 0);
  }

  /**
   * Get active days count (days with at least one workout)
   */
  getActiveDaysCount(period = 'month') {
    const now = new Date();
    let startDate;

    switch (period) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    }

    const workoutsInPeriod = this.getWorkoutsByDateRange(startDate, now);
    const uniqueDays = new Set();

    workoutsInPeriod.forEach(workout => {
      const dateStr = new Date(workout.date).toDateString();
      uniqueDays.add(dateStr);
    });

    return uniqueDays.size;
  }

  /**
   * Get workout statistics
   */
  getWorkoutStats() {
    return {
      totalWorkouts: this.getTotalWorkoutCount(),
      weeklyWorkouts: this.getWorkoutCountByPeriod('week'),
      monthlyWorkouts: this.getWorkoutCountByPeriod('month'),
      totalCalories: this.getTotalCaloriesBurned(),
      totalDuration: this.getTotalDuration(),
      activeDays: this.getActiveDaysCount('month'),
      averageWorkoutDuration: this.workouts.length > 0 
        ? Math.floor(this.getTotalDuration() / this.workouts.length)
        : 0
    };
  }

  /**
   * Get recent workouts
   */
  getRecentWorkouts(limit = 5) {
    return this.workouts.slice(0, limit);
  }

  /**
   * Get workout activity by day for charts
   */
  getWorkoutActivityByDay(days = 7) {
    const activity = [];
    const now = new Date();

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);

      const nextDate = new Date(date);
      nextDate.setDate(nextDate.getDate() + 1);

      const workoutsOnDay = this.workouts.filter(workout => {
        const workoutDate = new Date(workout.date);
        return workoutDate >= date && workoutDate < nextDate;
      });

      activity.push({
        date: date.toISOString().split('T')[0],
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        count: workoutsOnDay.length,
        duration: workoutsOnDay.reduce((sum, w) => sum + (w.duration || 0), 0),
        calories: workoutsOnDay.reduce((sum, w) => sum + (w.caloriesBurned || 0), 0)
      });
    }

    return activity;
  }

  /**
   * Export all workout data
   */
  exportData() {
    return {
      workouts: this.workouts,
      stats: this.getWorkoutStats(),
      exportDate: new Date().toISOString()
    };
  }

  /**
   * Import workout data
   */
  importData(data) {
    if (data && Array.isArray(data.workouts)) {
      this.workouts = data.workouts;
      this.saveWorkouts();
      return true;
    }
    return false;
  }

  /**
   * Clear all workout data
   */
  clearAllData() {
    this.workouts = [];
    this.currentWorkout = null;
    this.workoutStartTime = null;
    this.saveWorkouts();
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = WorkoutTracker;
}