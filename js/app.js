/**
 * Mr. Coach Fitness Dashboard - Main Application Entry Point
 * Initializes the dashboard and coordinates all modules
 */

// Import utility modules
import { DOMUtils } from './utils/dom.js';
import { StorageManager } from './utils/storage.js';
import { DateUtils } from './utils/date.js';

// Import core modules
import { DashboardModule } from './modules/dashboard.js';
import { WorkoutModule } from './modules/workout.js';
import { ProgressModule } from './modules/progress.js';
import { ExerciseLibraryModule } from './modules/exerciseLibrary.js';
import { ProfileModule } from './modules/profile.js';

// Import UI components
import { Navigation } from './components/navigation.js';
import { ThemeManager } from './components/theme.js';
import { NotificationManager } from './components/notifications.js';

/**
 * Main Application Class
 * Manages application lifecycle and module coordination
 */
class MrCoachApp {
  constructor() {
    this.currentModule = null;
    this.modules = {};
    this.isInitialized = false;
    this.state = {
      user: null,
      theme: 'light',
      currentPage: 'dashboard'
    };
  }

  /**
   * Initialize the application
   */
  async init() {
    try {
      console.log('🏋️ Initializing Mr. Coach Dashboard...');

      // Check for user session
      await this.checkUserSession();

      // Initialize storage
      StorageManager.init();

      // Initialize theme
      this.initTheme();

      // Initialize navigation
      this.initNavigation();

      // Initialize notification system
      this.initNotifications();

      // Initialize all modules
      this.initModules();

      // Set up event listeners
      this.setupEventListeners();

      // Load initial page
      this.loadPage(this.state.currentPage);

      // Mark as initialized
      this.isInitialized = true;

      console.log('✅ Mr. Coach Dashboard initialized successfully');

      // Show welcome notification for new users
      this.showWelcomeMessage();

    } catch (error) {
      console.error('❌ Failed to initialize application:', error);
      this.handleInitError(error);
    }
  }

  /**
   * Check if user is logged in
   */
  async checkUserSession() {
    const userData = StorageManager.getUser();
    
    if (userData) {
      this.state.user = userData;
    } else {
      // Create a default user for demo purposes
      const defaultUser = {
        id: 'demo-user-001',
        name: 'Demo User',
        email: 'demo@mrcoach.app',
        fitnessLevel: 'intermediate',
        goals: ['Build Strength', 'Lose Weight'],
        createdAt: new Date().toISOString()
      };
      
      StorageManager.saveUser(defaultUser);
      this.state.user = defaultUser;
    }
  }

  /**
   * Initialize theme management
   */
  initTheme() {
    const savedTheme = StorageManager.getPreference('theme') || 'light';
    this.state.theme = savedTheme;
    ThemeManager.init(savedTheme);

    // Listen for theme changes
    document.addEventListener('themeChanged', (e) => {
      this.state.theme = e.detail.theme;
      StorageManager.savePreference('theme', e.detail.theme);
    });
  }

  /**
   * Initialize navigation system
   */
  initNavigation() {
    Navigation.init({
      onNavigate: (page) => this.loadPage(page),
      currentPage: this.state.currentPage
    });
  }

  /**
   * Initialize notification system
   */
  initNotifications() {
    NotificationManager.init();
  }

  /**
   * Initialize all application modules
   */
  initModules() {
    // Dashboard Module
    this.modules.dashboard = new DashboardModule({
      container: '#app-content',
      user: this.state.user
    });

    // Workout Module
    this.modules.workout = new WorkoutModule({
      container: '#app-content',
      user: this.state.user
    });

    // Progress Module
    this.modules.progress = new ProgressModule({
      container: '#app-content',
      user: this.state.user
    });

    // Exercise Library Module
    this.modules.exerciseLibrary = new ExerciseLibraryModule({
      container: '#app-content',
      user: this.state.user
    });

    // Profile Module
    this.modules.profile = new ProfileModule({
      container: '#app-content',
      user: this.state.user
    });

    console.log('📦 All modules initialized');
  }

  /**
   * Set up global event listeners
   */
  setupEventListeners() {
    // Handle browser back/forward buttons
    window.addEventListener('popstate', (e) => {
      const page = e.state?.page || 'dashboard';
      this.loadPage(page, false);
    });

    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        this.handleResize();
      }, 250);
    });

    // Handle online/offline status
    window.addEventListener('online', () => {
      NotificationManager.show('Connection restored', 'success');
    });

    window.addEventListener('offline', () => {
      NotificationManager.show('You are offline. Some features may be limited.', 'warning');
    });

    // Handle visibility change (tab focus)
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && this.currentModule) {
        this.currentModule.refresh?.();
      }
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      this.handleKeyboardShortcuts(e);
    });
  }

  /**
   * Load a specific page/module
   */
  loadPage(pageName, updateHistory = true) {
    if (!this.modules[pageName]) {
      console.warn(`Module '${pageName}' not found`);
      return;
    }

    // Unload current module
    if (this.currentModule) {
      this.currentModule.unload?.();
    }

    // Update state
    this.state.currentPage = pageName;

    // Update navigation
    Navigation.setActive(pageName);

    // Load new module
    this.currentModule = this.modules[pageName];
    this.currentModule.load();

    // Update browser history
    if (updateHistory) {
      const url = `#/${pageName}`;
      window.history.pushState({ page: pageName }, '', url);
    }

    // Update page title
    document.title = `${this.getPageTitle(pageName)} - Mr. Coach`;

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    console.log(`📄 Loaded page: ${pageName}`);
  }

  /**
   * Get page title for a given page name
   */
  getPageTitle(pageName) {
    const titles = {
      dashboard: 'Dashboard',
      workout: 'Workouts',
      progress: 'Progress',
      exerciseLibrary: 'Exercise Library',
      profile: 'Profile'
    };
    return titles[pageName] || 'Dashboard';
  }

  /**
   * Handle window resize
   */
  handleResize() {
    if (this.currentModule && this.currentModule.handleResize) {
      this.currentModule.handleResize();
    }

    // Update navigation for mobile/desktop
    Navigation.handleResize();
  }

  /**
   * Handle keyboard shortcuts
   */
  handleKeyboardShortcuts(e) {
    // Ctrl/Cmd + K: Quick search (future feature)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      // TODO: Open quick search
    }

    // Ctrl/Cmd + /: Show keyboard shortcuts
    if ((e.ctrlKey || e.metaKey) && e.key === '/') {
      e.preventDefault();
      this.showKeyboardShortcuts();
    }

    // Number keys for navigation (1-5)
    if (e.altKey && e.key >= '1' && e.key <= '5') {
      e.preventDefault();
      const pages = ['dashboard', 'workout', 'progress', 'exerciseLibrary', 'profile'];
      const index = parseInt(e.key) - 1;
      if (pages[index]) {
        this.loadPage(pages[index]);
      }
    }
  }

  /**
   * Show welcome message for new users
   */
  showWelcomeMessage() {
    const isNewUser = !StorageManager.getPreference('hasSeenWelcome');
    
    if (isNewUser) {
      setTimeout(() => {
        NotificationManager.show(
          `Welcome to Mr. Coach, ${this.state.user.name}! Let's start your fitness journey! 💪`,
          'success',
          5000
        );
        StorageManager.savePreference('hasSeenWelcome', true);
      }, 1000);
    }
  }

  /**
   * Show keyboard shortcuts modal
   */
  showKeyboardShortcuts() {
    const shortcuts = [
      { keys: 'Alt + 1-5', description: 'Navigate between pages' },
      { keys: 'Ctrl/Cmd + K', description: 'Quick search (coming soon)' },
      { keys: 'Ctrl/Cmd + /', description: 'Show keyboard shortcuts' }
    ];

    // TODO: Create modal component to display shortcuts
    console.log('Keyboard Shortcuts:', shortcuts);
  }

  /**
   * Handle initialization errors
   */
  handleInitError(error) {
    const appContent = document.getElementById('app-content');
    if (appContent) {
      appContent.innerHTML = `
        <div class="error-container" style="
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          padding: 2rem;
          text-align: center;
        ">
          <div style="font-size: 4rem; margin-bottom: 1rem;">⚠️</div>
          <h1 style="font-size: 2rem; font-weight: bold; margin-bottom: 1rem; color: #ef4444;">
            Oops! Something went wrong
          </h1>
          <p style="color: #64748b; margin-bottom: 2rem; max-width: 500px;">
            We encountered an error while loading the application. Please refresh the page to try again.
          </p>
          <button onclick="window.location.reload()" style="
            background: #2563eb;
            color: white;
            padding: 0.75rem 1.5rem;
            border-radius: 0.5rem;
            border: none;
            cursor: pointer;
            font-size: 1rem;
            font-weight: 500;
          ">
            Refresh Page
          </button>
        </div>
      `;
    }
  }

  /**
   * Get current application state
   */
  getState() {
    return { ...this.state };
  }

  /**
   * Update application state
   */
  setState(updates) {
    this.state = { ...this.state, ...updates };
  }
}

// Create global app instance
const app = new MrCoachApp();

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => app.init());
} else {
  app.init();
}

// Export for potential module usage
export default app;

// Make app available globally for debugging
window.MrCoachApp = app;