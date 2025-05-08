import { useApiClient } from './useApiClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

// Base URL for API requests
export const API_BASE_URL = 'http://localhost:3000/api';

// Function to handle API errors
export const handleApiError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{
      message?: string;
      code?: string;
      details?: string;
    }>;

    // Check for response data in the Axios error
    if (axiosError.response?.data) {
      const { message, details } = axiosError.response.data;
      return details
        ? `${message}: ${details}`
        : message || 'API error occurred';
    }

    // Handle network errors
    if (axiosError.message === 'Network Error') {
      return 'Unable to connect to the server. Please check your internet connection.';
    }

    // Generic axios error
    return (
      axiosError.message || 'An error occurred while communicating with the API'
    );
  }

  // For non-axios errors
  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred';
};

// General query options
export const defaultQueryOptions = {
  refetchOnWindowFocus: false,
  retry: 1,
  staleTime: 5 * 60 * 1000, // 5 minutes
};
