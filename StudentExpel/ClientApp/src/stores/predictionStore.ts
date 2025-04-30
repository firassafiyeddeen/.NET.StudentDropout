import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface PredictionState {
    predictions: Prediction[];
    isLoading: boolean;
    setPredictions: (predictions: Prediction[]) => void;
    clearPredictions: () => void;
}

const usePredictionStore = create<PredictionState>()(
    persist(
        (set) => ({
            predictions: [],
            isLoading: false,
            setPredictions: (predictions: Prediction[]) => {
                set({ predictions });
            },
            clearPredictions: () => set({ predictions: [] }),
        }),
        {
            name: 'prediction-storage', // unique name for storage
            storage: {
                getItem: (name) => {
                    const item = sessionStorage.getItem(name);
                    return item ? JSON.parse(item) : null;
                },
                setItem: (name, value) => sessionStorage.setItem(name, JSON.stringify(value)),
                removeItem: (name) => sessionStorage.removeItem(name),
            },
        }
    )
);

export default usePredictionStore;
