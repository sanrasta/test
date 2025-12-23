/**
 * Mr. Coach Fitness Dashboard - Main Application JavaScript
 * Handles initialization, state management, and app coordination
 */

// Application State Management
const AppState = {
  user: null,
  currentPage: 'dashboard',
  workouts: [],
  exercises: [],
  bodyMetrics: [],
  nutritionLogs: [],
  isLoading: false,
  theme: 'light',
  notifications: []
};

// Application Configuration
const AppConfig = {
  apiBaseUrl: '/api',
  storageKey: 'mrcoach_data',
  tokenKey: 'mrcoach_token',
  version: '1.0.0'
};

// Event Emitter for component communication
class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(listener);
  }

  off(event, listenerToRemove) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter(listener => listener !== listenerToRemove);
  }

  emit(event, data) {
    if (!this.events[event]) return;
    this.events[event].forEach(listener => listener(data));
  }
}

const AppEvents = new EventEmitter();

// Initialize Application
class App {
  constructor() {
    this.state = AppState;
    this.config = AppConfig;
    this.events = AppEvents;
  }

  async init() {
    console.log('🏋️ Initializing Mr. Coach Fitness Dashboard...');
    
    try {
      // Check authentication
      await this.checkAuth();
      
      // Load saved preferences
      this.loadPreferences();
      
      // Initialize components
      this.initializeComponents();
      
      // Setup event listeners
      this.setupEventListeners();
      
      // Load initial data
      if (this.state.user) {
        await this.loadUserData();
      }
      
      // Render initial page
      this.renderCurrentPage();
      
      console.log('✅ Application initialized successfully');
    } catch (error) {
      console.error('❌ Application initialization failed:', error);
      this.handleError(error);
    }
  }

  async checkAuth() {
    const token = localStorage.getItem(this.config.tokenKey);
    
    if (token) {
      try {
        const response = await fetch(`${this.config.apiBaseUrl}/auth/verify`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const userData = await response.json();
          this.setState({ user: userData });
        } else {
          localStorage.removeItem(this.config.tokenKey);
        }
      } catch (error) {
        console.error('Auth verification failed:', error);
      }
    }
  }

  loadPreferences() {
    const savedData = localStorage.getItem(this.config.storageKey);
    
    if (savedData) {
      try {
        const preferences = JSON.parse(savedData);
        if (preferences.theme) {
          this.setTheme(preferences.theme);
        }
      } catch (error) {
        console.error('Failed to load preferences:', error);
      }
    }
  }

  initializeComponents() {
    // Initialize navigation
    if (window.Navigation) {
      window.Navigation.init(this);
    }
    
    // Initialize dashboard
    if (window.Dashboard) {
      window.Dashboard.init(this);
    }
    
    // Initialize workout tracker
    if (window.WorkoutTracker) {
      window.WorkoutTracker.init(this);
    }
    
    // Initialize progress tracker
    if (window.ProgressTracker) {
      window.ProgressTracker.init(this);
    }
    
    // Initialize nutrition tracker
    if (window.NutritionTracker) {
      window.NutritionTracker.init(this);
    }
    
    // Initialize analytics
    if (window.Analytics) {
      window.Analytics.init(this);
    }
    
    // Initialize profile
    if (window.Profile) {
      window.Profile.init(this);
    }
  }

  setupEventListeners() {
    // Navigation events
    this.events.on('navigate', (page) => {
      this.navigateTo(page);
    });
    
    // Workout events
    this.events.on('workout:created', (workout) => {
      this.handleWorkoutCreated(workout);
    });
    
    this.events.on('workout:updated', (workout) => {
      this.handleWorkoutUpdated(workout);
    });
    
    this.events.on('workout:deleted', (workoutId) => {
      this.handleWorkoutDeleted(workoutId);
    });
    
    // Progress events
    this.events.on('progress:updated', (metric) => {
      this.handleProgressUpdated(metric);
    });
    
    // Nutrition events
    this.events.on('nutrition:logged', (log) => {
      this.handleNutritionLogged(log);
    });
    
    // User events
    this.events.on('user:login', (user) => {
      this.handleUserLogin(user);
    });
    
    this.events.on('user:logout', () => {
      this.handleUserLogout();
    });
    
    // Theme events
    this.events.on('theme:change', (theme) => {
      this.setTheme(theme);
    });
  }

  async loadUserData() {
    this.setState({ isLoading: true });
    
    try {
      // Load workouts
      const workouts = await this.fetchWorkouts();
      this.setState({ workouts });
      
      // Load body metrics
      const bodyMetrics = await this.fetchBodyMetrics();
      this.setState({ bodyMetrics });
      
      // Load nutrition logs
      const nutritionLogs = await this.fetchNutritionLogs();
      this.setState({ nutritionLogs });
      
      // Emit data loaded event
      this.events.emit('data:loaded', {
        workouts,
        bodyMetrics,
        nutritionLogs
      });
    } catch (error) {
      console.error('Failed to load user data:', error);
      this.showNotification('Failed to load data', 'error');
    } finally {
      this.setState({ isLoading: false });
    }
  }

  async fetchWorkouts() {
    const token = localStorage.getItem(this.config.tokenKey);
    const response = await fetch(`${this.config.apiBaseUrl}/workouts`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (!response.ok) throw new Error('Failed to fetch workouts');
    return await response.json();
  }

  async fetchBodyMetrics() {
    const token = localStorage.getItem(this.config.tokenKey);
    const response = await fetch(`${this.config.apiBaseUrl}/body-metrics`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (!response.ok) throw new Error('Failed to fetch body metrics');
    return await response.json();
  }

  async fetchNutritionLogs() {
    const token = localStorage.getItem(this.config.tokenKey);
    const response = await fetch(`${this.config.apiBaseUrl}/nutrition`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (!response.ok) throw new Error('Failed to fetch nutrition logs');
    return await response.json();
  }

  navigateTo(page) {
    this.setState({ currentPage: page });
    this.renderCurrentPage();
    
    // Update URL without page reload
    history.pushState({ page }, '', `#${page}`);
  }

  renderCurrentPage() {
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;
    
    // Show loading state
    if (this.state.isLoading) {
      mainContent.innerHTML = '<div class="loading-spinner">Loading...</div>';
      return;
    }
    
    // Render based on current page
    switch (this.state.currentPage) {
      case 'dashboard':
        if (window.Dashboard) {
          window.Dashboard.render();
        }
        break;
      case 'workouts':
        if (window.WorkoutTracker) {
          window.WorkoutTracker.render();
        }
        break;
      case 'progress':
        if (window.ProgressTracker) {
          window.ProgressTracker.render();
        }
        break;
      case 'nutrition':
        if (window.NutritionTracker) {
          window.NutritionTracker.render();
        }
        break;
      case 'analytics':
        if (window.Analytics) {
          window.Analytics.render();
        }
        break;
      case 'profile':
        if (window.Profile) {
          window.Profile.render();
        }
        break;
      default:
        mainContent.innerHTML = '<div class="error">Page not found</div>';
    }
  }

  handleWorkoutCreated(workout) {
    const workouts = [...this.state.workouts, workout];
    this.setState({ workouts });
    this.showNotification('Workout logged successfully!', 'success');
  }

  handleWorkoutUpdated(updatedWorkout) {
    const workouts = this.state.workouts.map(w => 
      w.id === updatedWorkout.id ? updatedWorkout : w
    );
    this.setState({ workouts });
    this.showNotification('Workout updated successfully!', 'success');
  }

  handleWorkoutDeleted(workoutId) {
    const workouts = this.state.workouts.filter(w => w.id !== workoutId);
    this.setState({ workouts });
    this.showNotification('Workout deleted', 'info');
  }

  handleProgressUpdated(metric) {
    const bodyMetrics = [...this.state.bodyMetrics, metric];
    this.setState({ bodyMetrics });
    this.showNotification('Progress updated!', 'success');
  }

  handleNutritionLogged(log) {
    const nutritionLogs = [...this.state.nutritionLogs, log];
    this.setState({ nutritionLogs });
    this.showNotification('Nutrition logged!', 'success');
  }

  handleUserLogin(user) {
    this.setState({ user });
    this.loadUserData();
    this.navigateTo('dashboard');
  }

  handleUserLogout() {
    localStorage.removeItem(this.config.tokenKey);
    this.setState({
      user: null,
      workouts: [],
      bodyMetrics: [],
      nutritionLogs: []
    });
    this.navigateTo('login');
  }

  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    this.setState({ theme });
    
    // Save preference
    const savedData = JSON.parse(localStorage.getItem(this.config.storageKey) || '{}');
    savedData.theme = theme;
    localStorage.setItem(this.config.storageKey, JSON.stringify(savedData));
  }

  setState(updates) {
    this.state = { ...this.state, ...updates };
    this.events.emit('state:updated', this.state);
  }

  getState() {
    return { ...this.state };
  }

  showNotification(message, type = 'info') {
    const notification = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date()
    };
    
    const notifications = [...this.state.notifications, notification];
    this.setState({ notifications });
    
    // Emit notification event
    this.events.emit('notification:show', notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      this.removeNotification(notification.id);
    }, 5000);
  }

  removeNotification(id) {
    const notifications = this.state.notifications.filter(n => n.id !== id);
    this.setState({ notifications });
    this.events.emit('notification:hide', id);
  }

  handleError(error) {
    console.error('Application error:', error);
    this.showNotification(
      error.message || 'An unexpected error occurred',
      'error'
    );
  }
}

// Create global app instance
const app = new App();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => app.init());
} else {
  app.init();
}

// Handle browser back/forward
window.addEventListener('popstate', (event) => {
  if (event.state && event.state.page) {
    app.setState({ currentPage: event.state.page });
    app.renderCurrentPage();
  }
});

// Export app instance
window.App = app;
window.AppEvents = AppEvents;