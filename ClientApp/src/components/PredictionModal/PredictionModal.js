import React, {useState} from 'react';
import './PredictionModal.scss';
import Pagination from "../Pagination/Pagination";
import MlService from "../../API/MlService";

const PAGE_SIZE = 10;

const PredictionModal = ({predictions, file, onClose}) => {
    const [page, setPage] = useState(0);
    const totalPages = Math.ceil(predictions.length / PAGE_SIZE);
    const currentPageData = predictions.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
    const [loading, setLoading] = useState(false);

    const handleGenerateReport = async () => {
        setLoading(true);

        try {
            const response = await MlService.generateReport(file);
            console.log(response)
            downloadFile(response.data, 'report.pdf');
        } catch (error) {
            console.error('Generate report error:', error);
        } finally {
            setLoading(false);
        }
    };

    const downloadFile = (data, filename) => {
        const pdfBlob = new Blob([data], {type: "application/pdf"})

        const blobUrl = window.URL.createObjectURL(pdfBlob)
        const link = document.createElement('a')
        link.href = blobUrl
        link.setAttribute('download', filename)
        link.click();
        link.remove();
        URL.revokeObjectURL(blobUrl);
    };

    return (
        <div className="modal">
            <div className="modal-content">
                <h2>Prediction Results</h2>
                <table>
                    <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Date of Birth</th>
                        <th>Expelled</th>
                        <th>Score</th>
                    </tr>
                    </thead>
                    <tbody>
                    {currentPageData.map((item, index) => (
                        <tr key={index}>
                            <td>{item.firstName}</td>
                            <td>{item.lastName}</td>
                            <td>{new Date(item.dateOfBirth).toLocaleDateString()}</td>
                            <td>{item.expelled}</td>
                            <td>{item.score.join(', ')}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
                <Pagination page={page} totalPages={totalPages} setPage={setPage}/>
                <button className="btn-primary" onClick={handleGenerateReport}>Download report</button>
                <button className="btn-primary" onClick={onClose}>Close</button>
            </div>
        </div>
    );
};

export default PredictionModal;