import axios from 'axios';
import type { ApiError } from '@/types/api.types.ts';

export function getApiErrorMessage(error: unknown): string {
    if (axios.isAxiosError<ApiError>(error)) {
        return (
            error.response?.data?.errors?.[0]?.message ||
            error.message
            
        )
    }

    if (error instanceof Error) {
        return error.message
    }

    return 'An unknown error occurred'
}