# Clarisse Sports — Volleyball Training Tracker

An elegant, minimalist Progressive Web Application (PWA) designed for tracking volleyball training tasks. Built with a female-oriented design aesthetic, focusing on volleyball-specific skills: serving, spiking, blocking, setting, and defense.

## Features

- **Volleyball-Focused Task Management**: Track training tasks across five core volleyball skills
- **Elegant Minimalist Design**: Beautiful, female-oriented UI with soft color palette
- **Real-time Synchronization**: Live updates across devices using WebSockets
- **Offline-First**: Works seamlessly offline with local caching
- **Progressive Web App**: Installable on mobile and desktop devices
- **Google Authentication**: Secure login with Google OAuth

## Tech Stack

### Frontend
- React 19 with TypeScript
- Vite for build tooling
- Zustand for state management
- React Router for navigation
- Socket.io Client for real-time updates
- LocalForage for offline storage

### Backend
- Node.js with Express
- MongoDB with Mongoose
- Socket.io for WebSocket support
- JWT authentication
- Google OAuth integration

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud instance)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd Cartagena-FinalsLabExam-ITP110
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

4. Configure environment variables

Backend (`backend/.env`):
```
PORT=4000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017
MONGO_DB=clarisse_sports
JWT_SECRET=your-secret-key
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
```

Frontend (`frontend/.env`):
```
VITE_API_URL=http://localhost:4000
VITE_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
```

5. Start the development servers

Backend:
```bash
cd backend
npm start
```

Frontend:
```bash
cd frontend
npm run dev
```

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── middleware/    # Authentication middleware
│   │   ├── models/        # MongoDB models (User, Task)
│   │   ├── routes/        # API routes
│   │   ├── services/      # Business logic services
│   │   └── server.js      # Express server setup
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Zustand stores
│   │   ├── hooks/         # Custom React hooks
│   │   ├── utils/         # Utility functions
│   │   ├── api/           # API client
│   │   └── styles.css     # Global styles
│   └── package.json
└── README.md
```

## Volleyball Task Categories

Tasks are organized by volleyball skill categories:
- **Serving**: Practice and improve serving techniques
- **Spiking**: Work on attacking and spiking skills
- **Blocking**: Develop blocking strategies and techniques
- **Setting**: Enhance setting accuracy and consistency
- **Defense**: Focus on defensive positioning and reactions

## Design Philosophy

Clarisse Sports features a minimalist, elegant design with:
- Soft, warm color palette (beige, rose, cream tones)
- Playfair Display serif font for headings
- Inter sans-serif for body text
- Rounded corners and gentle shadows
- Female-oriented aesthetic with refined typography

## License

Built for the Sports Finals Lab Exam — ITP110
