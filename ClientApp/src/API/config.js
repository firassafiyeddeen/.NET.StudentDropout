import axios from 'axios';
import {toast} from "react-toastify";

const apiClient = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: false
});

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response.status === 401)
            return Promise.reject(error);

        const errorCode = error?.response?.data?.title;
        const errorMessage = error?.response?.data?.detail;

        toast.error(errorMessage, {
            toastId: errorCode
        });

        return Promise.reject(error);
    }
);

export default apiClient;
