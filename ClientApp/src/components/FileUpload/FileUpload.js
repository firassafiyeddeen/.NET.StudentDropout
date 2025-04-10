import React, {useRef, useState} from 'react';
import './FileUpload.scss';
import MlService from "../../API/MlService";
import Loader from '../Loader/Loader';

const FileUpload = ({onUpload, setFile}) => {
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef(null);

    const handleTemplateDownload = async () => {
        setLoading(true);

        try {
            const response = await MlService.getTemplate();
            downloadFile(response.data, 'template.csv');
        } catch (error) {
            console.error('Template download error:', error);
        } finally {
            setLoading(false);
        }
    };

    const downloadFile = (data, filename) => {
        const url = window.URL.createObjectURL(new Blob([data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        link.remove();
    };

    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        setLoading(true);

        try {
            const response = await MlService.predict(file);
            onUpload(response);
            setFile(file);
        } catch (error) {
            console.error('Prediction error:', error);
        } finally {
            setLoading(false);
            fileInputRef.current.value = '';
        }
    };

    const triggerFileInputClick = () => {
        fileInputRef.current.click();
    };

    return (
        <div className="file-upload">
            {loading && <Loader/>}
            <div className="file-input-wrapper">
                <input
                    type="file"
                    ref={fileInputRef}
                    className="file-input"
                    onChange={handleFileUpload}
                />
                <button className="btn-primary" onClick={triggerFileInputClick}>
                    Choose File
                </button>
            </div>
            <button className="btn-primary" onClick={handleTemplateDownload}>
                Download Template
            </button>
        </div>
    );
};

export default FileUpload;
