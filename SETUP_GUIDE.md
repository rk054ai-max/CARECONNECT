# DNA Smart Healthcare App - Setup & Configuration Guide

## ✅ FIXES COMPLETED

### Backend Fixes:

1. ✅ Added error handling middleware (`errorHandler.js`)
2. ✅ Added input validation middleware (`validators.js`)
3. ✅ Enhanced auth routes with validation and phone login support
4. ✅ Fixed appointment routes with proper validation and error handling
5. ✅ Fixed emergency routes with location validation
6. ✅ Fixed location routes (reordered to avoid path conflicts)
7. ✅ Added health check endpoint
8. ✅ Improved error responses and 404 handling
9. ✅ Socket.io properly exported

### Frontend Fixes:

1. ✅ Fixed API URL configuration (now uses environment.ts)
2. ✅ Fixed storage service multiRemove bug
3. ✅ All imports properly connected
4. ✅ Context providers working correctly

---

## 🚀 QUICK START

### Prerequisites

- Node.js v16+
- MongoDB (local or Atlas)
- Expo CLI: `npm install -g expo-cli`
- Yarn or npm

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure .env file
# MONGODB_URI=mongodb://localhost:27017/smart-healthcare
# JWT_SECRET=your_secret_key
# PORT=5000

# Test database connection
node test-connection.js

# Start development server
npm run dev

# Or production
npm start
```

**Expected output:**

```
🔌 Connecting to MongoDB: mongodb://localhost:27017
✅ MongoDB connected successfully
📊 Database: smart-healthcare
🚀 Server running on http://localhost:5000
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# For Android
npm run android

# For iOS
npm run ios

# For Web
npm run web

# Or use Expo directly
expo start
```

---

## 📱 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login (email or phone)
- `GET /api/auth/me` - Get current user

### Users

- `GET /api/users/:userId` - Get user profile
- `PUT /api/users/:userId` - Update profile
- `POST /api/users/update-location/:userId` - Update location
- `GET /api/users/nearby/professionals/:userType` - Find nearby doctors/nurses
- `GET /api/users/nearby/ambulances` - Find nearby ambulances
- `GET /api/users/nearby/volunteers` - Find nearby volunteers

### Appointments

- `POST /api/appointments/book` - Book appointment
- `GET /api/appointments/user/:userId` - Get user appointments
- `GET /api/appointments/upcoming/:userId` - Get upcoming appointments
- `PUT /api/appointments/:appointmentId` - Update appointment status

### Emergency

- `POST /api/emergency/trigger` - Trigger emergency
- `GET /api/emergency/nearby` - Get nearby emergencies
- `GET /api/emergency/:emergencyId` - Get emergency details
- `PUT /api/emergency/:emergencyId` - Update emergency status

### Location

- `POST /api/location/update` - Update location
- `GET /api/location/history/:userId` - Get location history
- `GET /api/location/current/:userId` - Get current location

### Health

- `GET /api/health` - Health check

---

## 🔑 Environment Variables

### Backend (.env)

```
MONGODB_URI=mongodb://localhost:27017/smart-healthcare
JWT_SECRET=dna_healthcare_jwt_secret_key_2024_change_this
PORT=5000
NODE_ENV=development
BASE_URL=http://localhost:5000
```

### Frontend (config/environment.ts)

Automatically uses:

- Development: `http://localhost:5000/api`
- Android Emulator: `http://10.0.2.2:5000/api`
- Physical Device: Update IP address

---

## 🧪 Testing

### 1. Test Backend Connection

```bash
cd backend
node test-connection.js
```

### 2. Test API Endpoints

```bash
# Test health check
curl http://localhost:5000/api/health

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "9999999999",
    "password": "password123",
    "userType": "user"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

---

## 🐛 Common Issues & Solutions

### MongoDB Connection Error

**Error**: `Failed to connect to MongoDB`

- Ensure MongoDB is running: `mongod`
- Check MongoDB URI in .env
- Verify IP whitelisting (if using Atlas)

### Port Already in Use

**Error**: `Address already in use :5000`

```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
# Then restart server
```

### API Not Responding

**Error**: Frontend can't connect to backend

- Ensure backend is running: `npm run dev`
- Check API_URL in `frontend/config/environment.ts`
- For physical device: Use machine IP instead of localhost

### AuthContext Error

**Error**: `useAuth must be used within an AuthProvider`

- Ensure AuthProvider wraps your app in `_layout.tsx`
- Check imports are correct

---

## 📊 Data Models

### User Schema

- Basic info: name, email, phone, password
- Location: latitude, longitude
- Professional info: specialization, licenseNumber (for doctors/nurses)
- Ambulance info: ambulanceType, vehicleNumber
- Documents & Payment methods
- Preferences & Ratings

### Appointment Schema

- userId, professionalId (references)
- appointmentDate, timeSlot, reason
- status: scheduled, completed, cancelled, no-show

### Emergency Schema

- victimId, emergencyContactId
- Location: latitude, longitude
- assignedAmbulanceId, assignedNurseId
- alertedVolunteerIds (array)
- severity: low, medium, high, critical
- status: active, responding, completed, cancelled

### Location Schema

- userId, latitude, longitude
- address, accuracy, timestamp
- emergencyId (reference) - auto-expires after 24 hours

---

## 🔐 Security Features

✅ Password hashing with bcryptjs
✅ JWT token authentication
✅ Input validation on all endpoints
✅ CORS enabled
✅ Secure token storage using SecureStore (frontend)
✅ Auth middleware on protected routes

---

## 📝 Package Versions

### Backend

- express: ^4.18.2
- mongoose: ^7.0.0
- bcryptjs: ^2.4.3
- jsonwebtoken: ^9.0.0
- socket.io: ^4.6.1

### Frontend

- react-native: 0.81.5
- expo: ~54.0.30
- axios: ^1.6.0
- socket.io-client: ^4.6.1
- react-native-maps: ^1.4.0

---

## ✨ Key Features Implemented

✅ User authentication (register/login/logout)
✅ Real-time location tracking with geolocation
✅ Appointment booking system
✅ Emergency alert system
✅ Nearby professionals/ambulances/volunteers finder
✅ Profile management
✅ Socket.io for real-time updates
✅ Input validation
✅ Error handling
✅ Payment methods storage
✅ Document management

---

## 🎯 Next Steps

1. **Test the app**:

   - Start backend: `npm run dev`
   - Start frontend: `expo start`
   - Test login/registration

2. **Configure for your environment**:

   - Update MongoDB connection string
   - Update JWT secret
   - Configure API URLs

3. **Deploy**:
   - Backend: Deploy to Heroku, AWS, or DigitalOcean
   - Frontend: Build APK/IPA and deploy to app stores

---

## 📞 Support

For issues or questions, check:

- `/backend/test-connection.js` - Database connectivity
- `/backend/middleware/errorHandler.js` - Error handling
- `/frontend/config/environment.ts` - API configuration
- Backend console logs - Detailed error information

---

**Last Updated**: December 25, 2025
**Project Status**: ✅ All critical issues fixed and app is functional
