import apiClient from "./config.js";

export default class MlService {
    static async predict(file) {
        const formData = new FormData();
        formData.append("file", file);

        return await apiClient.post('/api/ml/predict', formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })
            .then(response => response.data);
    }

    static async getTemplate() {
        return await apiClient.get(`/api/ml/template`,
            {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
    }

    static async generateReport(file) {
        const formData = new FormData();
        formData.append("file", file);
        
        return await apiClient.post(`/api/ml/report`, formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                responseType: 'blob',
            });
    }
};