// Environment Configuration
// This file manages different API URLs for development and production

export const getAPIURL = () => {
  // For Android Emulator or physical device on same network
  // Change this to your machine's local IP if testing on physical device
  const isDevelopment = __DEV__;
  
  if (isDevelopment) {
    // Local development
    return 'http://localhost:5000/api';
    
    // If testing on physical device, use your machine's IP:
    // return 'http://192.168.x.x:5000/api'; // Replace with your IP
    
    // If using Android Emulator to access host machine:
    // return 'http://10.0.2.2:5000/api';
  }
  
  // Production
  return 'https://api.superhealthcare.com/api'; // Replace with your production URL
};

export const API_URL = getAPIURL();

export const API_TIMEOUT = 30000; // 30 seconds

export const API_CONFIG = {
  baseURL: API_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
};

// Android-specific configurations
export const ANDROID_CONFIG = {
  locationAccuracy: 'HIGH',
  locationTimeout: 30000,
  mapZoom: 15,
  searchRadius: 15, // km
  updateIntervalMs: 5000, // Update location every 5 seconds
};
