# Mr. Coach - Fitness Dashboard

![Mr. Coach](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/react-18+-61DAFB.svg)
![TypeScript](https://img.shields.io/badge/typescript-5+-3178C6.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

A modern, responsive fitness dashboard application designed to help users track their workouts, monitor progress, and achieve their fitness goals.

## 🎯 Overview

Mr. Coach provides an intuitive interface for fitness enthusiasts to log exercises, view statistics, manage workout routines, and track their fitness journey over time. Built with React, TypeScript, and Tailwind CSS, it offers a seamless experience across all devices.

## ✨ Features

### 📊 Dashboard
- **Overview Statistics**: Track total workouts, active days, and calories burned
- **Weekly Activity Chart**: Visual representation of your workout frequency
- **Recent Workouts**: Quick access to your last 5 workouts
- **Goal Progress**: Monitor your monthly and weekly fitness goals
- **Quick Actions**: Start workouts, log exercises, and view progress instantly

### 💪 Workout Logging
- **Exercise Library**: Searchable database of exercises organized by category
- **Custom Exercises**: Create and save your own exercises
- **Workout Templates**: Use pre-defined routines or create your own
- **Real-time Timer**: Built-in rest timer and workout duration tracker
- **Set Tracking**: Log sets, reps, weight, and personal notes
- **Exercise History**: Review past performance for continuous improvement

### 📈 Progress Tracking
- **Weight Progress Chart**: Visualize your weight changes over time
- **Strength Progress**: Track personal records and strength improvements
- **Body Measurements**: Log and monitor body measurements
- **Photo Progress**: Upload and compare progress photos
- **Calendar View**: See your complete workout history at a glance

### 🏋️ Exercise Categories
- Chest
- Back
- Shoulders
- Arms (Biceps/Triceps)
- Legs
- Core/Abs
- Cardio
- Full Body

### 👤 User Profile
- Personal information management
- Fitness goal setting
- Customizable preferences
- Achievement badges

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
bash
git clone https://github.com/yourusername/mr-coach.git
cd mr-coach


2. Install dependencies:
bash
npm install
# or
yarn install


3. Start the development server:
bash
npm run dev
# or
yarn dev


4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

bash
npm run build
# or
yarn build


The production-ready files will be generated in the `dist` directory.

## 🛠️ Technology Stack

- **Frontend Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: React Context API / Zustand
- **Data Visualization**: Recharts / Chart.js
- **Icons**: Lucide React / Heroicons
- **Routing**: React Router v6
- **Form Handling**: React Hook Form
- **Date Management**: date-fns

## 📁 Project Structure


mr-coach/
├── public/
│   └── assets/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   ├── dashboard/       # Dashboard-specific components
│   │   ├── workouts/        # Workout-related components
│   │   ├── progress/        # Progress tracking components
│   │   └── layout/          # Layout components
│   ├── pages/               # Page components
│   ├── hooks/               # Custom React hooks
│   ├── context/             # Context providers
│   ├── utils/               # Utility functions
│   ├── types/               # TypeScript type definitions
│   ├── styles/              # Global styles
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── vite.config.ts


## 💾 Data Storage

**Phase 1 (Current)**: Local storage implementation
- All user data is stored in browser localStorage
- Data persists across sessions
- Export/import functionality available

**Phase 2 (Future)**: Backend integration
- Cloud synchronization
- Multi-device support
- User authentication

## 📱 Responsive Design

Mr. Coach is fully responsive and optimized for:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation support
- Screen reader friendly
- Sufficient color contrast ratios
- Focus indicators for interactive elements
- ARIA labels and roles

## 🎨 Color Scheme

- **Primary**: Blue (#3B82F6) - Main brand color
- **Secondary**: Violet (#8B5CF6) - Secondary actions
- **Accent**: Emerald (#10B981) - Success states
- **Warning**: Amber (#F59E0B) - Warnings
- **Danger**: Red (#EF4444) - Errors

## 🧪 Testing

Run tests with:
bash
npm run test
# or
yarn test


## 🗺️ Roadmap

### Phase 1: MVP ✅
- [x] Basic dashboard with statistics
- [x] Workout logging functionality
- [x] Exercise library
- [x] Local storage implementation
- [x] Responsive layout

### Phase 2: Enhanced Features 🚧
- [ ] Progress tracking and charts
- [ ] Calendar view
- [ ] Workout templates
- [ ] Advanced statistics
- [ ] Export/import data

### Phase 3: Polish & Optimization 📋
- [ ] Performance optimization
- [ ] Dark mode
- [ ] PWA capabilities
- [ ] User testing and refinements

### Phase 4: Backend Integration 🔮
- [ ] User authentication
- [ ] Cloud storage
- [ ] Social features
- [ ] Mobile app (React Native)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- UI inspiration from modern fitness applications
- Built with ❤️ for the fitness community

## 📞 Contact

For questions or feedback, please open an issue on GitHub.

---

**Start your fitness journey with Mr. Coach today! 💪**