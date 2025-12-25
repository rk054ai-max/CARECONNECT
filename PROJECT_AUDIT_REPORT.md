# Project Audit & Issues Report

**Date**: December 25, 2025

## CRITICAL ISSUES FOUND

### 1. **API BASE URL MISMATCH** ⚠️ CRITICAL

- **File**: [frontend/utils/api.ts](frontend/utils/api.ts)
- **Issue**: Hardcoded `http://localhost:5000/api` instead of using environment config
- **Location**: Line 4
- **Fix**: Use `environment.ts` configuration

### 2. **MISSING BCRYPTJS IMPORT** ⚠️ CRITICAL

- **File**: [backend/models/User.js](backend/models/User.js)
- **Issue**: `comparePassword` method called but bcrypt not imported
- **Fix**: Add bcrypt import and password hashing in schema

### 3. **MISSING ROUTE IMPORTS** ⚠️ CRITICAL

- **File**: [backend/server.js](backend/server.js)
- **Issue**: Socket.io not exported with app (module.exports on line 97 won't work with routes)
- **Fix**: Ensure app and io are properly integrated

### 4. **INCONSISTENT ERROR HANDLING** ⚠️ MEDIUM

- **Files**: Multiple backend routes
- **Issue**: Inconsistent error responses, missing validation
- **Fix**: Implement consistent error handling patterns

### 5. **MISSING BCRYPTJS PASSWORD HASHING** ⚠️ CRITICAL

- **File**: [backend/models/User.js](backend/models/User.js)
- **Issue**: Password stored in plain text
- **Fix**: Add pre-save hook to hash passwords

### 6. **INCORRECT PASSWORD COMPARISON** ⚠️ CRITICAL

- **File**: [backend/routes/auth.js](backend/routes/auth.js) (Line 60)
- **Issue**: Uses `comparePassword` method that's not defined
- **Fix**: Implement bcrypt comparison

### 7. **MISSING .ENV FILE** ⚠️ CRITICAL

- **Issue**: No `.env` file for database connection
- **Fix**: Create `.env` with MongoDB URI and JWT secret

### 8. **FRONTEND STORAGE MULTIREMOVE BUG** ⚠️ CRITICAL

- **File**: [frontend/utils/storage.ts](frontend/utils/storage.ts) (Line 48)
- **Issue**: `multiRemove` expects array of keys, but includes 'authToken' twice with different removal methods
- **Fix**: Proper cleanup

### 9. **LOCATION ROUTE PATH CONFLICT** ⚠️ MEDIUM

- **File**: [backend/routes/location.js](backend/routes/location.js)
- **Issue**: Multiple routes can match `/history/:userId` and `/current/:userId`
- **Fix**: Reorder routes properly

### 10. **MISSING MODELS: Appointment, Emergency, Location** ⚠️ CRITICAL

- **Issue**: Referenced in routes but need verification of proper structure
- **Status**: Need to check if all fields are properly defined

## ISSUES TO FIX

1. ✅ Create `.env` file
2. ✅ Fix bcryptjs in User model
3. ✅ Fix API URL configuration
4. ✅ Fix storage service multiRemove
5. ✅ Add error handling middleware
6. ✅ Verify all model imports
7. ✅ Fix socket.io export
8. ✅ Add validation to routes
9. ✅ Fix password comparison
10. ✅ Ensure all API endpoints match frontend calls
