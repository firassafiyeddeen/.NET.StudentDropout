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

    static async predictOne(predictions: Prediction[], id: number): Promise<Prediction> {
        const prediction = predictions.find(pred => pred.studentInfo?.id === id);
        return await apiClient.post<Prediction>(`/api/ml/predictOne`, prediction, {
            headers: { 'Content-Type': 'application/json'},
        }).then(res => res.data);
    }

    static async GeneratePdf(predictionString: string): Promise<Blob> {
        const prediction: PredictionWrapper = { predictionString };
        return await apiClient.post(`/api/ml/generatePdf`, prediction, {
            headers: { 'Content-Type': 'application/json' },
            responseType: 'blob',
        }).then(res => res.data);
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
