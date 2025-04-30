import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import PredictionModal from "@/components/custom/PredictionModal";
import FileUpload from "@/components/custom/FileUpload";
import usePredictionStore from "../../stores/predictionStore";

const Home: React.FC = () => {
    const predictions = usePredictionStore((state) => state.predictions);
    const setPredictions = usePredictionStore((state) => state.setPredictions);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [file,setFile] = useState<File | null>(null);

    React.useEffect(() => {
      setIsModalOpen(predictions.length > 0);
       
    }, [predictions]);
    const handlePredictions = (data: Prediction[]) => {
        setPredictions(data);
    };
    
    return (
        <>
        <Card className="p-6 max-h-45 max-w-4xl mx-auto mt-4 text-center space-y-2">
            <h1 className="text-xl m-0 p-0 font-bold">Student Expel Prediction</h1>
            <FileUpload onUpload={handlePredictions} setFile={setFile} />           
        </Card>
        {isModalOpen && (
                <PredictionModal
                    predictions={predictions}
                    onClose={() => {
                        setIsModalOpen(false);
                    }}
                />
            )}
        </>
    );
};

export default Home;
