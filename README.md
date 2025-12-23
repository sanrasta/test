# Mr. Coach Fitness Dashboard

A comprehensive fitness tracking application that helps users monitor workouts, track progress, and achieve their fitness goals through an intuitive and motivating interface.

![Mr. Coach Dashboard](https://img.shields.io/badge/React-18+-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3+-blue?logo=tailwindcss)
![License](https://img.shields.io/badge/license-MIT-green)

## 🎯 Features

### 📊 Dashboard
- **Quick Stats Overview**: Track weekly workouts, calories burned, active minutes, and current streak
- **Recent Activity Feed**: Stay updated with your latest fitness activities
- **Weekly Progress Charts**: Visualize your performance trends
- **Workout Reminders**: Never miss a scheduled session
- **Motivational Content**: Daily tips and quotes to keep you inspired

### 💪 Workout Tracking
- **Workout Library**: Access pre-built templates or create custom workouts
- **Active Workout Mode**: Real-time tracking with timers, set/rep counters, and rest periods
- **Exercise Database**: Comprehensive library with instructions and form tips
- **Workout History**: Searchable logs with detailed summaries and performance comparisons

### 📈 Progress Tracking
- **Body Metrics**: Monitor weight, measurements, and BMI
- **Performance Analytics**: Track strength progression and endurance improvements
- **Personal Records**: Celebrate your achievements and milestones
- **Goal Management**: Set SMART goals and earn achievement badges

### 🏋️ Exercise Library
- Categorized by muscle group and difficulty level
- Equipment requirements and alternatives
- Detailed instructions and form tips
- Common mistakes and safety guidelines

### ⚙️ Customization
- Light/Dark theme toggle
- Metric/Imperial unit conversion
- Notification preferences
- Data export options

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
   bash
   git clone https://github.com/yourusername/mr-coach.git
   cd mr-coach
   

2. **Install dependencies**
   bash
   npm install
   # or
   yarn install
   

3. **Set up environment variables**
   bash
   cp .env.example .env
   
   Edit `.env` with your configuration:
   env
   VITE_API_URL=http://localhost:3000/api
   VITE_APP_NAME=Mr. Coach
   

4. **Start the development server**
   bash
   npm run dev
   # or
   yarn dev
   

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 📖 Usage

### Creating Your First Workout

1. Navigate to the **Workouts** page
2. Click **"New Workout"**
3. Select exercises from the library or create custom ones
4. Add sets, reps, and weight for each exercise
5. Save your workout template or start tracking immediately

### Tracking Progress

1. Go to the **Progress** page
2. Click **"Add Entry"**
3. Input your current weight and measurements
4. Add optional photos and notes
5. View your progress charts and trends over time

### Setting Goals

1. Visit the **Profile** page
2. Navigate to **"Goals"**
3. Click **"Set New Goal"**
4. Choose goal type (weight, strength, endurance, custom)
5. Set target values and deadlines
6. Track progress from your dashboard

## 🛠️ Technology Stack

- **Frontend**: React 18+ with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Charts**: Recharts
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Testing**: Jest + React Testing Library
- **Code Quality**: ESLint + Prettier

## 📁 Project Structure


src/
├── components/          # Reusable UI components
│   ├── common/         # Generic components (Button, Card, Input)
│   ├── dashboard/      # Dashboard-specific components
│   ├── workout/        # Workout-related components
│   └── layout/         # Layout components (Header, Sidebar)
├── pages/              # Page components
│   ├── Dashboard/
│   ├── Workouts/
│   ├── Progress/
│   ├── Profile/
│   └── Settings/
├── hooks/              # Custom React hooks
├── context/            # Context providers
├── utils/              # Utility functions
├── services/           # API services
├── types/              # TypeScript type definitions
└── assets/             # Static assets


## 🧪 Testing

bash
# Run all tests
npm test

# Run tests in watch mode
npm test:watch

# Generate coverage report
npm test:coverage


## 🏗️ Building for Production

bash
# Create production build
npm run build

# Preview production build
npm run preview


## 🎨 Customization

### Theme Colors

Edit `tailwind.config.js` to customize the color scheme:

javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',
        secondary: '#8b5cf6',
        success: '#10b981',
        // Add your custom colors
      }
    }
  }
}


### Adding Custom Exercises

Create a new exercise entry in `src/data/exercises.ts`:

typescript
{
  id: 'custom-exercise-1',
  name: 'My Custom Exercise',
  category: 'strength',
  muscleGroups: ['chest', 'triceps'],
  equipment: ['dumbbells'],
  difficulty: 'intermediate',
  instructions: 'Detailed instructions here...'
}


## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style

- Follow the existing code style
- Run `npm run lint` before committing
- Write meaningful commit messages
- Add tests for new features

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Exercise data inspired by various fitness resources
- Icons from [Heroicons](https://heroicons.com/)
- Charts powered by [Recharts](https://recharts.org/)
- Design inspiration from modern fitness applications

## 📧 Contact

Project Maintainer - [@yourhandle](https://twitter.com/yourhandle)

Project Link: [https://github.com/yourusername/mr-coach](https://github.com/yourusername/mr-coach)

## 🗺️ Roadmap

- [ ] Social features (friends, challenges)
- [ ] Nutrition tracking integration
- [ ] Wearable device synchronization
- [ ] AI-powered workout recommendations
- [ ] Video exercise demonstrations
- [ ] Mobile app (React Native)
- [ ] Offline mode support
- [ ] Advanced analytics dashboard

## 📊 Status

**Current Version**: 1.0.0 (MVP)

**Development Phase**: Active Development

**Last Updated**: 2024

---

Made with ❤️ by fitness enthusiasts, for fitness enthusiasts