import React, {useState} from 'react';
import './Home.scss';
import FileUpload from "./FileUpload/FileUpload";
import PredictionModal from "./PredictionModal/PredictionModal";

const Home = () => {
    const [predictions, setPredictions] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [file, setFile] = useState(null);

    const handlePredictions = (data) => {
        setPredictions(data);
        setIsModalOpen(true);
    };

    return (
        <div className="prediction-container">
            <h1>Student Expel Prediction</h1>
            <FileUpload onUpload={handlePredictions} setFile={setFile}/>
            {isModalOpen && (
                <PredictionModal
                    predictions={predictions}
                    file={file}
                    onClose={() => {
                        setIsModalOpen(false);
                        setPredictions([]);
                    }}
                />
            )}
        </div>
    );
};

export default Home;