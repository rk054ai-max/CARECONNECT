// Android-Specific Fixes and Utilities
import { Platform, NativeModules } from 'react-native';
import * as Location from 'expo-location';

// Get Android device API level and other info
export const getAndroidDeviceInfo = async () => {
  if (Platform.OS !== 'android') {
    return null;
  }

  try {
    const info = await NativeModules.PlatformModule?.getSystemInfo?.();
    return info;
  } catch (error) {
    console.error('Error getting Android device info:', error);
    return null;
  }
};

// Android-specific location request with proper permissions
export const requestAndroidLocationPermissions = async () => {
  if (Platform.OS !== 'android') {
    return await Location.requestForegroundPermissionsAsync();
  }

  try {
    const { status, canAskAgain } = await Location.requestForegroundPermissionsAsync();
    
    if (status !== 'granted') {
      console.warn('Location permission denied');
      return { status, canAskAgain };
    }

    // Request background location for Android 10+
    try {
      const bgStatus = await Location.requestBackgroundPermissionsAsync();
      return { status, bgStatus, canAskAgain };
    } catch (error) {
      console.warn('Background location permission not available');
      return { status, canAskAgain };
    }
  } catch (error) {
    console.error('Error requesting location permissions:', error);
    return { status: 'error' };
  }
};

// Android-specific network check
export const checkAndroidNetwork = async () => {
  if (Platform.OS !== 'android') {
    return true;
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    
    const response = await fetch('http://8.8.8.8:80', {
      method: 'HEAD',
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    return response.ok || response.status === 404;
  } catch (error) {
    console.warn('Network check failed:', error);
    return false;
  }
};

// Android-specific API URL configuration
export const getAndroidAPIURL = () => {
  if (Platform.OS !== 'android') {
    return 'http://localhost:5000/api';
  }

  // For Android Emulator (10.0.2.2 is the special IP for host machine)
  // For physical device, use your machine's actual IP address
  
  // Try to detect if running on emulator
  const isEmulator = NativeModules.RNConstants?.isEmulator ?? false;
  
  if (isEmulator) {
    return 'http://10.0.2.2:5000/api'; // Android Emulator default host IP
  }

  // Physical device - configure your actual machine IP
  // Replace with your machine's actual IP (e.g., 192.168.1.100)
  return 'http://localhost:5000/api'; // Change to your IP for physical device
};

// Android-specific error handling
export const handleAndroidNetworkError = (error: any) => {
  if (Platform.OS !== 'android') {
    return error.message;
  }

  const message = error.message || '';
  
  if (message.includes('NETWORK') || message.includes('Network')) {
    return 'Network connection failed. Please check your internet connection.';
  }
  
  if (message.includes('timeout') || message.includes('TIMEOUT')) {
    return 'Connection timeout. The server took too long to respond. Please try again.';
  }
  
  if (message.includes('permission') || message.includes('Permission')) {
    return 'Permission denied. Please check app permissions.';
  }

  return message;
};
