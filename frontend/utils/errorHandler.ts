// API Error Handler and Utilities
import axios from 'axios';

export class APIError extends Error {
  constructor(
    public status: number,
    public message: string,
    public data?: any
  ) {
    super(message);
    this.name = 'APIError';
  }
}

export const handleAPIError = (error: any) => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status || 500;
    const message = error.response?.data?.error || error.message || 'Something went wrong';
    
    console.error(`API Error [${status}]:`, message);
    
    return new APIError(status, message, error.response?.data);
  }
  
  console.error('Unexpected error:', error);
  return new APIError(500, 'Unexpected error occurred', error);
};

export const isNetworkError = (error: any) => {
  if (axios.isAxiosError(error)) {
    return !error.response && error.message === 'Network Error';
  }
  return false;
};

export const isUnauthorizedError = (error: any) => {
  if (error instanceof APIError) {
    return error.status === 401;
  }
  if (axios.isAxiosError(error)) {
    return error.response?.status === 401;
  }
  return false;
};

export const getErrorMessage = (error: any): string => {
  if (error instanceof APIError) {
    return error.message;
  }
  
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'Network connection failed. Please check your internet connection.';
    }
    return error.response.data?.error || 'An error occurred. Please try again.';
  }
  
  return 'An unexpected error occurred.';
};
