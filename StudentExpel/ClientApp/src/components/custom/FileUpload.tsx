import React, { useRef, useState, type ChangeEvent } from 'react';
import MlService from '../../API/MlService';
import { Button } from '@/components/ui/button';
import Loader from "@/components/custom/Loader";
import { useFileStore } from "@/stores/fileStore.ts";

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
        }
    };

    return (
        <div className="space-y-6">
            {loading && (
                <div className="flex justify-center">
                    <Loader />
                </div>
            )}
                {!loading && fileInputRef.current?.files?.[0] && (
                    <p className="m-1 mt-0 text-gray-700">Uploaded file: {fileInputRef.current.files[0].name}</p>
                )}
            <div
                className="flex flex-col items-center gap-6 border-2 border-dashed border-gray-300 rounded-lg p-4 cursor-pointer hover:border-blue-500 transition-colors"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    if (file) {
                        handleFileUpload({
                            target: { files: [file] },
                        } as unknown as ChangeEvent<HTMLInputElement>);
                    }
                }}
                onClick={() => fileInputRef.current?.click()}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileUpload}
                />
                <p className="text-gray-500">Drag & drop your file here, or click to select</p>
            </div>
            <div
                className={`transition-opacity duration-500 ${loading ? 'opacity-50' : 'opacity-100'
                    }`}
            >            
            </div>
        </div>
    );
};

export default FileUpload;
