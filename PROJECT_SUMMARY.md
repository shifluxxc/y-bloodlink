# Blood Link - Project Summary

## Overview

Blood Link is a production-quality MERN stack web application for centralized blood bank management. It connects Admins, Blood Banks, Hospitals, and Donors in a single system for efficient blood inventory tracking, requests, and donation management.

## Technology Stack

### Backend
- **Node.js** with Express.js framework
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **PDFKit** for certificate generation

### Frontend
- **React 18** with Vite
- **React Router** for navigation
- **shadcn/ui** components (Radix UI primitives)
- **Tailwind CSS** for styling
- **Axios** for API calls
- **Lucide React** for icons

## Architecture

### Backend Structure
```
backend/
├── models/              # MongoDB schemas
│   ├── User.js          # User model with role-based profiles
│   ├── Inventory.js     # Blood inventory entries
│   ├── InventoryTransaction.js  # Transaction history
│   ├── BloodRequest.js  # Hospital blood requests
│   ├── Camp.js          # Donation camps
│   └── Donation.js      # Donation records
├── routes/              # API endpoints
│   ├── auth.js         # Authentication (login/register)
│   ├── admin.js        # Admin operations
│   ├── bloodBank.js   # Blood bank profile
│   ├── hospital.js    # Hospital profile
│   ├── donor.js       # Donor operations
│   ├── inventory.js   # Inventory management
│   ├── request.js     # Blood request workflow
│   ├── camp.js        # Camp management
│   └── certificate.js # PDF certificate generation
├── middleware/         # Auth & authorization
│   └── auth.js        # JWT verification & role checks
└── utils/             # Helper functions
    ├── generateToken.js
    └── generateCertificate.js
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/        # shadcn/ui components
│   │   └── Layout.jsx # Main layout wrapper
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── admin/Dashboard.jsx
│   │   ├── bloodbank/Dashboard.jsx
│   │   ├── hospital/Dashboard.jsx
│   │   └── donor/Dashboard.jsx
│   ├── context/
│   │   └── AuthContext.jsx  # Authentication state
│   └── lib/
│       ├── api.js     # Axios instance with interceptors
│       └── utils.js   # Utility functions
```

## Key Features

### 1. Authentication & Authorization
- JWT-based authentication
- Role-based access control (Admin, Blood Bank, Hospital, Donor)
- Protected routes on frontend and backend
- Token expiration handling

### 2. Admin Dashboard
- View all Blood Banks and Hospitals
- Verify/unverify Blood Banks and Hospitals
- System-wide analytics:
  - Total blood units available
  - Total donors registered
  - Pending blood requests
  - Total donations
- Remove users (soft delete)

### 3. Blood Bank Dashboard
- **Inventory Management:**
  - Add blood units to inventory
  - View inventory by blood group
  - Issue blood to hospitals
  - Transaction history
- **Request Management:**
  - View incoming requests
  - Approve/reject requests
  - Automatic inventory deduction on approval
- **Camp Management:**
  - Create donation camps
  - View registered donors
  - Record donations from camps

### 4. Hospital Dashboard
- **Search Functionality:**
  - Search Blood Banks by location (city, state)
  - Filter by blood group
  - View available inventory
- **Request Management:**
  - Create blood requests with urgency levels
  - Track request status (pending, approved, rejected, fulfilled)
  - View request history

### 5. Donor Dashboard
- **Eligibility Check:**
  - Check donation eligibility (56-day minimum gap)
  - View last donation date
- **Camp Registration:**
  - View upcoming donation camps
  - Register for camps
  - View registration status
- **Donation History:**
  - View all past donations
  - Download donation certificates (PDF)
  - View donation details (date, blood bank, camp)

## Data Models

### User Model
- Supports 4 roles: admin, bloodbank, hospital, donor
- Role-specific profile fields
- Verification status for Blood Banks and Hospitals
- Soft delete support (isActive flag)

### Inventory Model
- Tracks blood units by blood group
- Supports expiry dates
- Transaction-based (in/out)
- Aggregated views by blood group

### Blood Request Model
- Links Hospital to Blood Bank
- Tracks status workflow
- Includes patient information
- Urgency levels (low, medium, high, critical)

### Camp Model
- Blood Bank organized events
- Date, time, and location
- Registered donors list
- Active/inactive status

### Donation Model
- Links Donor to Blood Bank
- Optional Camp association
- Expiry date calculation (42 days)
- Certificate generation flag

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Admin
- `GET /api/admin/bloodbanks` - List all blood banks
- `GET /api/admin/hospitals` - List all hospitals
- `PATCH /api/admin/verify/:id` - Verify user
- `PATCH /api/admin/unverify/:id` - Unverify user
- `DELETE /api/admin/users/:id` - Remove user
- `GET /api/admin/analytics` - System analytics

### Inventory
- `GET /api/inventory` - Get inventory (role-filtered)
- `POST /api/inventory` - Add blood (Blood Bank only)
- `POST /api/inventory/issue` - Issue blood (Blood Bank only)
- `GET /api/inventory/transactions` - Transaction history

### Requests
- `GET /api/requests` - Get requests (role-filtered)
- `POST /api/requests` - Create request (Hospital only)
- `GET /api/requests/search/bloodbanks` - Search blood banks
- `PATCH /api/requests/:id/approve` - Approve request
- `PATCH /api/requests/:id/reject` - Reject request
- `PATCH /api/requests/:id/fulfill` - Mark as fulfilled

### Camps
- `GET /api/camps` - Get camps (role-filtered)
- `POST /api/camps` - Create camp (Blood Bank only)
- `POST /api/camps/:id/register` - Register for camp (Donor only)
- `POST /api/camps/:id/donations` - Record donation (Blood Bank only)

### Certificates
- `GET /api/certificate/:donationId` - Download PDF certificate

## Real-Time Features (Polling)

- **30-second polling** for:
  - Inventory updates
  - Request status changes
  - Camp registrations
  - Analytics updates

- **Optimistic UI updates** for:
  - Request approvals/rejections
  - Camp registrations
  - Inventory additions

## Security Features

- Password hashing with bcrypt
- JWT token expiration
- Role-based route protection
- Input validation with express-validator
- CORS configuration
- Token refresh on page load

## UI/UX Features

- **Responsive Design:** Works on desktop, tablet, and mobile
- **Modern UI:** Clean, professional design with shadcn/ui
- **Loading States:** Clear feedback during operations
- **Error Handling:** User-friendly error messages
- **Toast Notifications:** Success/error feedback
- **Status Badges:** Visual status indicators
- **Accessible:** ARIA labels and keyboard navigation

## Future Enhancements (Not Implemented)

- Email notifications
- SMS alerts for critical requests
- Advanced search with geolocation
- Blood compatibility checking
- Donor matching system
- Analytics charts and graphs
- Export functionality (CSV, Excel)
- Multi-language support
- Dark mode toggle

## Getting Started

See `SETUP.md` for detailed installation and setup instructions.

## License

ISC

