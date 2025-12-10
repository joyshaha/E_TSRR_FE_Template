import { useEffect } from 'react';
import { toast } from 'react-toastify'; // or your toast library

export const useApiError = (error, isError) => {
    useEffect(() => {
        if (isError && error) {
            const errorMessage = getErrorMessage(error);
            toast.error(errorMessage);
        }
    }, [error, isError]);
};

const getErrorMessage = (error) => {
    // RTK Query error structure
    if (error.status === 'FETCH_ERROR') {
        return 'Network error. Please check your connection.';
    }
    
    if (error.data?.message) {
        return error.data.message;
    }
    
    if (error.error) {
        return error.error;
    }
    
    return 'An unexpected error occurred';
};