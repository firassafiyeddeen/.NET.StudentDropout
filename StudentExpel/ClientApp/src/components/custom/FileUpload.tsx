import React, { useRef, useState, type ChangeEvent } from 'react';
import MlService from '../../API/MlService';
import { Button } from '@/components/ui/button';
import Loader from "@/components/custom/Loader";
import {useFileStore} from "@/stores/fileStore.ts";

interface FileUploadProps {
    onUpload: (data: any) => void;
    setFile: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, setFile }) => {
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const setFileToStore = useFileStore((state) => state.setFile)

    // const handleTemplateDownload = async () => {
    //     setLoading(true);
    //     try {
    //         const response = await MlService.getTemplate();
    //         downloadFile(response.data, 'template.csv');
    //     } catch (error) {
    //         console.error('Template download error:', error);
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    // const downloadFile = (data: BlobPart, filename: string) => {
    //     const url = window.URL.createObjectURL(new Blob([data]));
    //     const link = document.createElement('a');
    //     link.href = url;
    //     link.setAttribute('download', filename);
    //     document.body.appendChild(link);
    //     link.click();
    //     link.remove();
    // };

    const handleFileUpload = async (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setLoading(true);
        try {
            const response = await MlService.predict(file);
            onUpload(response);
            setFile(file);
            setFileToStore(file);
        } catch (error) {
            console.error('Prediction error:', error);
        } finally {
            setLoading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    return (
        <div className="space-y-4">
            {loading && <Loader />}
            <div className="flex gap-4 items-center justify-center">
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileUpload}
                />
                <Button onClick={() => fileInputRef.current?.click()}>Choose File</Button>
                {/* <Button onClick={handleTemplateDownload}>Download Template</Button> */}
            </div>
        </div>
    );
};

export default FileUpload;
