import React, { useState, useCallback } from 'react';
import { UploadCloudIcon } from './icons';

type Status = 'idle' | 'dragging' | 'uploading' | 'success' | 'error';

const AttendanceUploader: React.FC = () => {
    const [status, setStatus] = useState<Status>('idle');
    const [file, setFile] = useState<File | null>(null);
    const [errorMessage, setErrorMessage] = useState('');

    const handleFileSelect = (selectedFile: File | null) => {
        if (selectedFile) {
            // Basic validation can be done here (e.g., file type, size)
            setFile(selectedFile);
            setStatus('idle');
        }
    };
    
    const handleDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setStatus('dragging');
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setStatus('idle');
    }, []);

    const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        const droppedFile = e.dataTransfer.files?.[0] ?? null;
        handleFileSelect(droppedFile);
    }, []);

    const handleUpload = () => {
        if (!file) return;

        setStatus('uploading');
        setErrorMessage('');
        // Simulate an upload process
        setTimeout(() => {
            // Simulate a random success/error for demonstration
            if (Math.random() > 0.1) { // 90% success rate
                setStatus('success');
            } else {
                setStatus('error');
                setErrorMessage('Upload failed. The file might be corrupted.');
            }
        }, 2000);
    };

    const reset = () => {
        setFile(null);
        setStatus('idle');
        setErrorMessage('');
    };

    const renderContent = () => {
        switch (status) {
            case 'uploading':
                return (
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
                        <p className="font-semibold text-gray-700">Uploading "{file?.name}"...</p>
                    </div>
                );
            case 'success':
                return (
                    <div className="text-center">
                        <h4 className="text-lg font-bold text-green-600">Upload Successful!</h4>
                        <p className="text-gray-600 mt-1">Attendance records have been updated.</p>
                        <button onClick={reset} className="mt-4 px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 text-sm">
                            Upload Another File
                        </button>
                    </div>
                );
             case 'error':
                 return (
                    <div className="text-center">
                        <h4 className="text-lg font-bold text-red-600">Upload Failed</h4>
                        <p className="text-gray-600 mt-1">{errorMessage}</p>
                        <button onClick={reset} className="mt-4 px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 text-sm">
                            Try Again
                        </button>
                    </div>
                 );
            default: // idle or dragging
                return (
                    <>
                        <label
                            htmlFor="attendance-upload"
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={`flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${status === 'dragging' ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'}`}
                        >
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <UploadCloudIcon className="w-10 h-10 mb-3 text-gray-400" />
                                <p className="mb-2 text-sm text-gray-500 text-center">
                                    <span className="font-semibold">Click to upload</span> or drag and drop
                                </p>
                                <p className="text-xs text-gray-500">CSV, XLS, or XLSX files</p>
                            </div>
                            <input id="attendance-upload" type="file" className="hidden" onChange={(e) => handleFileSelect(e.target.files?.[0] ?? null)} />
                        </label>
                        {file && (
                             <div className="mt-4 w-full">
                                <p className="text-sm text-gray-600">Selected file: <span className="font-semibold">{file.name}</span></p>
                                <button onClick={handleUpload} className="mt-2 w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-sm hover:bg-blue-700 transition duration-200">
                                    Upload File
                                </button>
                            </div>
                        )}
                    </>
                );
        }
    }

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-700 mb-4">Upload Attendance Records</h3>
            <div className="flex items-center justify-center">
                {renderContent()}
            </div>
        </div>
    );
};

export default AttendanceUploader;
