import apiClient from './config';

export default class MlService {
    static async predict(file: File): Promise<any> {
        const formData = new FormData();
        formData.append('file', file);

        return await apiClient.post('/api/ml/predict', formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })
            .then(response => response.data);
    }

    static async predictOne(file: File, id:number): Promise<any> {
        const formData = new FormData();
        formData.append('file', file);

        return await apiClient.post(`/api/ml/predictOne/${id}`, formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })
            .then(response => response.data);
    }

    static async getTemplate(): Promise<any> {
        return await apiClient.get('/api/ml/template', {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
    }

    static async generateReport(file: File): Promise<Blob> {
        const formData = new FormData();
        formData.append('file', file);

        return await apiClient.post(`/api/ml/report`, formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                responseType: 'blob',
            });
    }
}
