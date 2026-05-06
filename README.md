# CivicPulse – Smart Public Issue & Sentiment Dashboard

CivicPulse is a modern, responsive web dashboard designed to bridge the gap between citizens and city administration. It allows residents to report civic issues like water leaks, potholes, and pollution, while providing administrators with real-time analytics and sentiment insights.

## 🚀 Features

- **Dashboard Analytics**: Real-time visualization of city health using Recharts.
- **Issue Management**: Full CRUD operations for reporting and tracking civic problems.
- **Sentiment Analysis**: Automated keyword-based sentiment detection on issue descriptions.
- **Smart Priority Scoring**: Issues are automatically ranked using a formula: `(Severity × 2) + (Density in Area) + (Sentiment Weight)`.
- **Advanced Filtering**: Search, sort, and filter issues by category, severity, and status.
- **Dark Mode**: Fully responsive design with native dark mode support.
- **Role-Based UI**: Dedicated views for Citizens and Administrators.
- **Performance Optimized**: Code splitting with React.lazy and memoization for smooth interactions.

## 🧱 Tech Stack

- **Frontend**: React (Vite)
- **State**: Redux Toolkit
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Framer Motion

## 🛠️ Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd civicpluse
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## 🔐 Auth Simulation

- **Citizen Login**: Use any email/password with the 'Citizen' role selected.
- **Admin Login**: Use any email/password with the 'Admin' role selected to access the Admin Console.

## 🧭 Project Structure

- `src/app`: Redux store configuration.
- `src/features`: Redux slices for Auth, Issues, and Dashboard.
- `src/components`: Reusable UI components and Chart wrappers.
- `src/pages`: Route-based page components.
- `src/services`: Mock API integration layer.
- `src/utils`: Sentiment analysis and priority scoring logic.
- `src/hooks`: Custom React hooks (e.g., `useTheme`).
