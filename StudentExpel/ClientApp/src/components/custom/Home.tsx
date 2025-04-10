import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import PredictionModal from "@/components/custom/PredictionModal";
import FileUpload from "@/components/custom/FileUpload";

interface Prediction {
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    expelled: string;
    score: number[];
}

const Home: React.FC = () => {
    const [predictions, setPredictions] = useState<Prediction[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    
    const handlePredictions = (data: Prediction[]) => {
        setPredictions(data);
        setIsModalOpen(true);
    };

    return (
        <Card className="p-6 max-w-4xl mx-auto mt-10 text-center space-y-6">
            <h1 className="text-2xl font-bold">Student Expel Prediction</h1>
            <FileUpload onUpload={handlePredictions} setFile={setFile} />
            {isModalOpen && file && (
                <PredictionModal
                    predictions={predictions}
                    file={file}
                    onClose={() => {
                        setIsModalOpen(false);
                        setPredictions([]);
                    }}
                />
            )}
        </Card>
    );
};

export default Home;
