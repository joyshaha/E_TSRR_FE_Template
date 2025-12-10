import { toast } from "react-toastify";

export const handleApiError = (error, options = {}) => {
    const {
        onNetworkError,
        onServerError,
        onValidationError,
        onUnauthorized,
        showToast = true
    } = options;

    // Network/Connection errors
    if (error.error === 'FETCH_ERROR' || error.status === 'FETCH_ERROR') {
        console.error('Network error:', error);
        if (onNetworkError) onNetworkError(error);
        if (showToast) toast.error('Network error. Please check your connection.');
        return { type: 'NETWORK_ERROR', message: 'Connection failed' };
    }

    // Timeout errors
    if (error.error === 'TIMEOUT_ERROR') {
        console.error('Timeout error:', error);
        if (showToast) toast.error('Request timeout. Please try again.');
        return { type: 'TIMEOUT_ERROR', message: 'Request timed out' };
    }

    // HTTP Status errors
    const status = error.status || error.error?.status;
    
    switch (status) {
        case 400:
            // Validation errors
            if (onValidationError) onValidationError(error);
            if (showToast) toast.error(error.data?.message || 'Invalid request');
            return { type: 'VALIDATION_ERROR', message: error.data?.message, errors: error.data?.errors };
        
        case 401:
            // Unauthorized
            if (onUnauthorized) onUnauthorized(error);
            if (showToast) toast.error('Invalid credentials');
            return { type: 'UNAUTHORIZED', message: 'Authentication failed' };
        
        case 403:
            // Forbidden
            if (showToast) toast.error('Access denied');
            return { type: 'FORBIDDEN', message: 'Access denied' };
        
        case 404:
            // Not found
            if (showToast) toast.error('Resource not found');
            return { type: 'NOT_FOUND', message: 'Not found' };
        
        case 409:
            // Conflict (e.g., user already exists)
            if (showToast) toast.error(error.data?.message || 'Conflict error');
            return { type: 'CONFLICT', message: error.data?.message };
        
        case 422:
            // Unprocessable entity
            if (onValidationError) onValidationError(error);
            if (showToast) toast.error('Validation failed');
            return { type: 'VALIDATION_ERROR', message: 'Validation failed', errors: error.data?.errors };
        
        case 500:
        case 502:
        case 503:
        case 504:
            // Server errors
            if (onServerError) onServerError(error);
            if (showToast) toast.error('Server error. Please try again later.');
            return { type: 'SERVER_ERROR', message: 'Server error' };
        
        default:
            // Unknown errors
            console.error('Unknown error:', error);
            if (showToast) toast.error('An unexpected error occurred');
            return { type: 'UNKNOWN_ERROR', message: 'Unknown error' };
    }
};