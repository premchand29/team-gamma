
import React, { useState, useRef, useCallback } from 'react';
import { UploadCloudIcon, QrCodeIcon } from './icons';
import { QRCodeSession } from '../types';

interface AttendanceScannerProps {
  isOnCorrectNetwork: boolean;
  qrCodeSession: QRCodeSession | null;
  correctWifiSSID: string;
}

const AttendanceScanner: React.FC<AttendanceScannerProps> = ({ isOnCorrectNetwork, qrCodeSession, correctWifiSSID }) => {
  const [scanStatus, setScanStatus] = useState<'idle' | 'scanning' | 'success' | 'error'>('idle');
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File | undefined | null) => {
    if (!file) return;

    if (!isOnCorrectNetwork) {
        setScanStatus('error');
        setErrorMessage(`You must be on ${correctWifiSSID} to upload for attendance.`);
        return;
    }

    if (!qrCodeSession || Date.now() > qrCodeSession.validUntil) {
        setScanStatus('error');
        setErrorMessage('The attendance session has expired. Please wait for your teacher to start a new one.');
        return;
    }

    setScanStatus('scanning');
    setErrorMessage('');

    // Simulate processing the uploaded QR code
    setTimeout(() => {
        // Here you would typically use a library to decode the QR from the image
        // and validate its content against qrCodeSession data.
        // For this simulation, we'll assume it's always correct.
        setScanStatus('success');
    }, 2000);
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    processFile(event.target.files?.[0]);
  };

  const handleDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0] ?? null;
    processFile(droppedFile);
  }, [isOnCorrectNetwork, qrCodeSession]);
  
  const reset = () => {
    setScanStatus('idle');
    setErrorMessage('');
    if (fileInputRef.current) {
        fileInputRef.current.value = ''; // Reset file input
    }
  }

  if (scanStatus === 'scanning') {
    return (
        <div className="bg-white rounded-lg p-6 flex flex-col items-center justify-center h-full text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mb-4"></div>
            <h3 className="text-xl font-bold text-gray-700">Verifying QR Code...</h3>
            <p className="text-gray-600 my-2">Please wait while we check your attendance submission.</p>
        </div>
    );
  }

  const dropzoneClasses = `flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
    isDragging 
        ? 'border-blue-500 bg-blue-50' 
        : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
  }`;

  return (
    <div className="bg-white rounded-lg p-6 flex flex-col items-center justify-center h-full text-center">
       {scanStatus === 'idle' && (
           <>
             {qrCodeSession && Date.now() < qrCodeSession.validUntil ? (
                <>
                    <h3 className="text-xl font-bold text-gray-700">Attendance is Open for {qrCodeSession.class}!</h3>
                    <p className="text-gray-600 my-4">Drag & drop the QR code image here or click to upload.</p>
                    <div className="w-full max-w-lg">
                        <label
                            htmlFor="qr-code-upload"
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={dropzoneClasses}
                        >
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <UploadCloudIcon className="w-12 h-12 mb-4 text-gray-500" />
                                <p className="mb-2 text-md text-gray-600">
                                    <span className="font-semibold">Drag QR Code Here</span>
                                </p>
                                <p className="text-sm text-gray-500">or click to browse</p>
                            </div>
                            <input
                                id="qr-code-upload"
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileSelect}
                                accept="image/png, image/jpeg, image/gif"
                                className="hidden"
                                disabled={!isOnCorrectNetwork}
                            />
                        </label>
                        {!isOnCorrectNetwork && <p className="text-red-500 text-sm mt-2 font-semibold">Connect to {correctWifiSSID} to enable upload.</p>}
                    </div>
                </>
             ) : (
                <>
                    <QrCodeIcon className="w-16 h-16 text-gray-400 mb-4" />
                    <h3 className="text-xl font-bold text-gray-700">No Active Session</h3>
                    <p className="text-gray-600 my-2">Please wait for your teacher to generate an attendance QR code.</p>
                </>
             )}
           </>
       )}
       {scanStatus === 'success' && (
           <div className="text-center">
                <h3 className="text-2xl font-bold text-green-600">Attendance Marked!</h3>
                <p className="text-gray-700 mt-2">You have been marked present for <strong>{qrCodeSession?.class || 'the class'}</strong>.</p>
                <p className="text-gray-500 text-sm">Your credits will be updated shortly.</p>
                <button onClick={reset} className="mt-6 px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300">Done</button>
           </div>
       )}
       {scanStatus === 'error' && (
           <div className="text-center">
                <h3 className="text-2xl font-bold text-red-600">Upload Failed</h3>
                <p className="text-gray-700 mt-2">{errorMessage}</p>
                <button onClick={reset} className="mt-6 px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300">Try Again</button>
           </div>
       )}
    </div>
  );
};

export default AttendanceScanner;