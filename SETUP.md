# Blood Link - Setup Guide

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

## Installation Steps

### 1. Install Dependencies

From the root directory, run:

```bash
npm run install-all
```

This will install dependencies for:
- Root project (concurrently for running both servers)
- Backend (Express, MongoDB, JWT, etc.)
- Frontend (React, Vite, shadcn/ui components)

### 2. Environment Setup

#### Backend Environment Variables

Create a `.env` file in the `backend/` directory:

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` with your configuration:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blood-link
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/blood-link

JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

#### Frontend Environment Variables

Create a `.env` file in the `frontend/` directory:

```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

**Local MongoDB:**
```bash
# On Linux/Mac
mongod

# On Windows
# Start MongoDB service from Services panel
```

**MongoDB Atlas:**
- No local setup needed, just use your connection string in `.env`

### 4. Start Development Servers

From the root directory:

```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend development server on `http://localhost:5173`

### 5. Create Admin User (Optional)

To create an admin user, you can either:

**Option 1: Using MongoDB directly**
```javascript
// Connect to MongoDB and run:
db.users.insertOne({
  email: "admin@bloodlink.com",
  password: "$2a$10$...", // bcrypt hash of your password
  role: "admin",
  profile: {
    name: "Admin User"
  },
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

**Option 2: Using a script**
Create `backend/scripts/createAdmin.js`:
```javascript
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import User from '../models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = new User({
    email: 'admin@bloodlink.com',
    password: hashedPassword,
    role: 'admin',
    profile: { name: 'Admin User' },
  });
  await admin.save();
  console.log('Admin user created!');
  process.exit(0);
};

createAdmin();
```

Run: `node backend/scripts/createAdmin.js`

## Default Login Credentials

After creating an admin user:
- Email: `admin@bloodlink.com`
- Password: `admin123` (or whatever you set)

## Project Structure

```
blood-link/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API route handlers
│   ├── middleware/      # Auth & validation
│   ├── utils/           # Helper functions
│   └── server.js        # Express server
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React context
│   │   └── lib/         # Utilities
│   └── public/          # Static assets
└── README.md
```

## Features by Role

### Admin
- View and verify Blood Banks and Hospitals
- System-wide analytics dashboard
- User management

### Blood Bank
- Inventory management (add/issue blood)
- Create and manage donation camps
- Respond to blood requests

### Hospital
- Search nearby Blood Banks
- Create blood requests
- Track request status

### Donor
- View and register for donation camps
- View donation history
- Download donation certificates (PDF)

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network/firewall settings for Atlas

### Port Already in Use
- Change `PORT` in `backend/.env`
- Update `VITE_API_URL` in `frontend/.env` if backend port changes

### Module Not Found Errors
- Run `npm run install-all` again
- Delete `node_modules` and reinstall
- Check Node.js version (should be v18+)

### CORS Errors
- Ensure backend CORS is configured (already set in `server.js`)
- Check API URL in frontend `.env`

## Production Deployment

1. Set `NODE_ENV=production` in backend `.env`
2. Use a strong `JWT_SECRET`
3. Build frontend: `cd frontend && npm run build`
4. Serve frontend build with a web server (nginx, etc.)
5. Use PM2 or similar for backend process management
6. Set up MongoDB Atlas or managed MongoDB instance

## Support

For issues or questions, check:
- Backend logs in terminal
- Browser console for frontend errors
- MongoDB connection status
- Network tab for API requests

