import axios, { AxiosError, type AxiosInstance } from 'axios';
import { toast } from 'react-toastify';

const apiClient: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: false,
});

apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError<any>) => {
        if (error.response?.status === 401) {
            return Promise.reject(error);
        }

        const errorCode = error?.response?.data?.title;
        const errorMessage = error?.response?.data?.detail;

        toast.error(errorMessage, {
            toastId: errorCode,
        });

        return Promise.reject(error);
    }
);

export default apiClient;
