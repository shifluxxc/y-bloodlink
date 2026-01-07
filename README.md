# Blood Link - Centralized Blood Bank Management Platform

A production-quality MERN stack application connecting Admins, Blood Banks, Hospitals, and Donors in a single system for efficient blood inventory tracking, requests, and donation management.

## Tech Stack

- **Frontend**: React.js + shadcn/ui
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Authentication**: JWT

## Features

### Admin
- View and verify Blood Banks and Hospitals
- System-wide analytics dashboard
- User management

### Blood Bank
- Inventory management (add/issue blood units)
- Create and manage donation camps
- Respond to blood requests from hospitals

### Hospital
- Search nearby Blood Banks by location and blood group
- Create blood requests with urgency levels
- Track request status

### Donor
- Register and manage profile
- View and register for donation camps
- View donation history
- Download donation certificates

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)

### Installation

1. Install all dependencies:
```bash
npm run install-all
```

2. Set up environment variables:
- Copy `backend/.env.example` to `backend/.env` and configure
- Copy `frontend/.env.example` to `frontend/.env` and configure

3. Start development servers:
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Project Structure

```
blood-link/
├── backend/          # Express.js API server
│   ├── models/      # MongoDB models
│   ├── routes/      # API routes
│   ├── middleware/  # Auth & validation middleware
│   └── utils/       # Helper functions
├── frontend/        # React application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/      # Page components
│   │   ├── hooks/      # Custom React hooks
│   │   ├── context/    # Context providers
│   │   └── utils/      # Utility functions
└── README.md
```

## License

ISC

