# Mr. Coach - Fitness Dashboard Design Specification

## 1. Project Overview

Mr. Coach is a modern, responsive fitness dashboard application designed to help users track their workouts, monitor progress, and achieve their fitness goals. The application provides an intuitive interface for logging exercises, viewing statistics, and managing fitness routines.

## 2. Architecture

### 2.1 Technology Stack
- **Frontend Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: React Context API / Zustand
- **Data Visualization**: Recharts / Chart.js
- **Icons**: Lucide React / Heroicons
- **Routing**: React Router v6
- **Form Handling**: React Hook Form
- **Date Management**: date-fns

### 2.2 Project Structure

mr-coach/
├── public/
│   └── assets/
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── dashboard/
│   │   ├── workouts/
│   │   ├── progress/
│   │   └── layout/
│   ├── pages/
│   ├── hooks/
│   ├── context/
│   ├── utils/
│   ├── types/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── vite.config.ts


### 2.3 Component Architecture
- **Atomic Design Pattern**: Components organized from atoms to organisms
- **Composition over Inheritance**: Reusable, composable components
- **Container/Presentational Pattern**: Separation of logic and UI

## 3. Color Scheme

### 3.1 Primary Colors
- **Primary**: `#3B82F6` (Blue-500) - Main brand color for CTAs and highlights
- **Primary Dark**: `#1E40AF` (Blue-800) - Hover states and emphasis
- **Primary Light**: `#DBEAFE` (Blue-100) - Backgrounds and subtle accents

### 3.2 Secondary Colors
- **Secondary**: `#8B5CF6` (Violet-500) - Secondary actions and variety
- **Accent**: `#10B981` (Emerald-500) - Success states and positive metrics
- **Warning**: `#F59E0B` (Amber-500) - Warnings and caution indicators
- **Danger**: `#EF4444` (Red-500) - Errors and delete actions

### 3.3 Neutral Colors
- **Background**: `#F9FAFB` (Gray-50) - Main background
- **Surface**: `#FFFFFF` - Card and component backgrounds
- **Border**: `#E5E7EB` (Gray-200) - Borders and dividers
- **Text Primary**: `#111827` (Gray-900) - Main text
- **Text Secondary**: `#6B7280` (Gray-500) - Secondary text
- **Text Muted**: `#9CA3AF` (Gray-400) - Disabled and placeholder text

### 3.4 Dark Mode (Optional Phase 2)
- **Background**: `#0F172A` (Slate-900)
- **Surface**: `#1E293B` (Slate-800)
- **Border**: `#334155` (Slate-700)
- **Text Primary**: `#F1F5F9` (Slate-100)
- **Text Secondary**: `#94A3B8` (Slate-400)

## 4. Core Features

### 4.1 Dashboard
- **Overview Statistics**: Total workouts, active days, calories burned
- **Weekly Activity Chart**: Visual representation of workout frequency
- **Recent Workouts**: List of last 5 workouts with quick actions
- **Goal Progress**: Progress bars for monthly/weekly goals
- **Quick Actions**: Buttons for "Start Workout", "Log Exercise", "View Progress"

### 4.2 Workout Logging
- **Exercise Library**: Searchable database of exercises by category
- **Custom Exercise Creation**: Add custom exercises with details
- **Workout Templates**: Pre-defined workout routines
- **Real-time Timer**: Rest timer and workout duration tracker
- **Set Tracking**: Log sets, reps, weight, and notes
- **Exercise History**: View past performance for each exercise

### 4.3 Progress Tracking
- **Weight Progress Chart**: Line graph showing weight over time
- **Strength Progress**: Track personal records and improvements
- **Body Measurements**: Log and visualize body measurements
- **Photo Progress**: Upload and compare progress photos
- **Calendar View**: Workout history in calendar format

### 4.4 Exercise Categories
- Chest
- Back
- Shoulders
- Arms (Biceps/Triceps)
- Legs
- Core/Abs
- Cardio
- Full Body

### 4.5 User Profile
- Personal information (name, age, height, weight)
- Fitness goals
- Preferences and settings
- Achievement badges

## 5. Component Structure

### 5.1 Layout Components

#### Header
- Logo and app name
- Navigation menu
- User profile dropdown
- Notifications icon

#### Sidebar (Desktop)
- Navigation links with icons
- Active state indication
- Collapsible on smaller screens

#### Footer
- Copyright information
- Links to privacy policy and terms

### 5.2 Common Components

#### Button
- Variants: primary, secondary, outline, ghost, danger
- Sizes: sm, md, lg
- States: default, hover, active, disabled, loading

#### Card
- Container with shadow and rounded corners
- Optional header and footer sections
- Padding variants

#### Input
- Text, number, date, select types
- Label and error message support
- Icon support (prefix/suffix)

#### Modal
- Overlay with centered content
- Close button and backdrop click to close
- Sizes: sm, md, lg, xl, full

#### Badge
- Color variants matching theme
- Sizes: sm, md, lg

#### Toast/Notification
- Success, error, warning, info types
- Auto-dismiss functionality
- Position: top-right, top-center, bottom-right, etc.

### 5.3 Dashboard Components

#### StatCard
- Icon
- Label
- Value (large number)
- Change indicator (percentage up/down)
- Trend indicator

#### ActivityChart
- Bar or line chart
- Time period selector (week, month, year)
- Tooltip on hover
- Legend

#### RecentWorkoutCard
- Workout name
- Date and duration
- Exercise count
- Quick action buttons (view, edit, delete)

#### GoalProgressBar
- Goal name
- Current value / target value
- Progress bar with percentage
- Status indicator

### 5.4 Workout Components

#### ExerciseCard
- Exercise name and image
- Category badge
- Muscle group tags
- Add to workout button
- Favorite icon

#### ExerciseForm
- Exercise selector
- Set/rep/weight inputs
- Add set button
- Notes textarea
- Save and cancel actions

#### SetTracker
- Set number
- Reps input
- Weight input
- Completed checkbox
- Delete set button

#### WorkoutTimer
- Duration display (HH:MM:SS)
- Start/pause/stop controls
- Rest timer with countdown
- Audio/visual alerts

### 5.5 Progress Components

#### ProgressChart
- Line chart for weight/measurements
- Date range selector
- Data point markers
- Zoom and pan functionality

#### MeasurementForm
- Date picker
- Measurement inputs (weight, body fat %, measurements)
- Save button

#### CalendarView
- Month/week view toggle
- Workout indicators on dates
- Click to view workout details
- Color coding by workout type

#### PhotoComparison
- Side-by-side photo display
- Date labels
- Upload new photo button
- Delete photo option

## 6. Responsive Design

### 6.1 Breakpoints
- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md-lg)
- **Desktop**: > 1024px (xl)

### 6.2 Mobile Adaptations
- Sidebar converts to bottom navigation or hamburger menu
- Stat cards stack vertically
- Charts adapt to smaller width
- Forms use full-width inputs
- Modal takes full screen on mobile
- Touch-friendly button sizes (min 44x44px)

### 6.3 Tablet Adaptations
- 2-column grid for stat cards
- Sidebar can be toggled
- Charts use available width

## 7. User Experience (UX) Guidelines

### 7.1 Interactions
- **Hover States**: Subtle color changes and elevation
- **Click Feedback**: Button press animation
- **Loading States**: Skeleton screens and spinners
- **Empty States**: Helpful illustrations and CTAs
- **Error States**: Clear error messages with recovery actions

### 7.2 Animations
- **Page Transitions**: Fade in/out (200ms)
- **Component Entry**: Slide up with fade (300ms)
- **Micro-interactions**: Scale on click (150ms)
- **Chart Animations**: Progressive reveal (500ms)

### 7.3 Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader friendly
- Sufficient color contrast (4.5:1 minimum)
- Focus indicators
- ARIA labels and roles

## 8. Data Management

### 8.1 Local Storage (Phase 1)
- Store user data in browser localStorage
- JSON format for exercises, workouts, progress
- Automatic save on data changes
- Export/import functionality

### 8.2 Future Backend Integration (Phase 2)
- RESTful API or GraphQL
- User authentication (JWT)
- Cloud data synchronization
- Multi-device support

## 9. Performance Optimization

### 9.1 Code Splitting
- Route-based code splitting
- Lazy loading for heavy components
- Dynamic imports for modals and charts

### 9.2 Asset Optimization
- Image optimization (WebP format)
- SVG for icons
- Minification and compression
- CDN for static assets (future)

### 9.3 Rendering Optimization
- React.memo for expensive components
- useMemo and useCallback hooks
- Virtual scrolling for long lists
- Debouncing for search inputs

## 10. Development Phases

### Phase 1: MVP (Weeks 1-3)
- Basic dashboard with mock data
- Workout logging functionality
- Exercise library (pre-defined exercises)
- Local storage implementation
- Responsive layout

### Phase 2: Enhanced Features (Weeks 4-6)
- Progress tracking and charts
- Calendar view
- Workout templates
- Advanced statistics
- Export/import data

### Phase 3: Polish & Optimization (Weeks 7-8)
- Performance optimization
- Accessibility improvements
- Dark mode
- PWA capabilities
- User testing and refinements

### Phase 4: Backend Integration (Future)
- User authentication
- Cloud storage
- Social features
- Mobile app (React Native)

## 11. Testing Strategy

### 11.1 Unit Tests
- Component testing with React Testing Library
- Utility function tests
- Custom hooks testing

### 11.2 Integration Tests
- User flow testing
- Form submission tests
- Data persistence tests

### 11.3 E2E Tests
- Critical user journeys (Cypress/Playwright)
- Cross-browser testing

## 12. Browser Support
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 13. Conclusion

This design specification provides a comprehensive blueprint for building Mr. Coach fitness dashboard. The modular architecture, clear component structure, and phased development approach ensure a maintainable and scalable application that delivers an excellent user experience for fitness enthusiasts.