import React, { useState, useEffect, useRef } from 'react';
import { FaceScanIcon } from './icons';

interface FaceRecognitionProps {
  onSuccess: () => void;
}

const FaceRecognition: React.FC<FaceRecognitionProps> = ({ onSuccess }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<'requesting' | 'scanning' | 'denied'>('requesting');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;
    const startCameraAndScan = async () => {
      // A small delay allows the component to render before the permission prompt, improving UX.
      await new Promise(resolve => setTimeout(resolve, 500)); 
      
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setStatus('scanning');
          // Simulate a 2.5-second face recognition process
          setTimeout(() => {
            onSuccess();
          }, 2500);
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
        setStatus('denied');
        setErrorMessage("Camera access denied. Please enable camera permissions in your browser settings to continue.");
      }
    };

    startCameraAndScan();

    return () => {
      // Clean up and stop the camera stream when the component unmounts
      stream?.getTracks().forEach(track => track.stop());
    };
  }, [onSuccess]);

  const borderColorClass = status === 'scanning' ? 'border-blue-500 animate-pulse' : 'border-gray-300';

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-150px)]">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-xl text-center">
        
        <div className="flex flex-col items-center">
            <div className="flex items-center justify-center space-x-3 mb-2">
                <FaceScanIcon className="w-9 h-9 text-blue-600" />
                <h2 className="text-3xl font-extrabold text-gray-900">
                    Identity Verification
                </h2>
            </div>
            <p className="mt-2 text-md text-gray-600">
                Please position your face within the frame to begin.
            </p>
        </div>
        
        <div className={`relative w-64 h-64 mx-auto rounded-full overflow-hidden border-4 ${borderColorClass} transition-colors duration-500`}>
          {status === 'denied' ? (
            <div className="w-full h-full flex items-center justify-center bg-gray-100 p-4">
              <p className="text-sm text-red-600 font-semibold">{errorMessage}</p>
            </div>
          ) : (
            <>
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                className="w-full h-full object-cover transform scale-x-[-1]"
              />
              {status === 'scanning' && (
                <div className="absolute inset-0 bg-black bg-opacity-20 flex flex-col items-center justify-center">
                    <div className="absolute animate-spin rounded-full h-56 w-56 border-t-2 border-b-2 border-white/80"></div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="mt-4 text-center h-8">
            {status === 'requesting' && <p className="text-gray-500 animate-pulse">Requesting camera access...</p>}
            {status === 'scanning' && <p className="text-lg text-blue-600 font-semibold">Verifying...</p>}
            {status === 'denied' && <p className="text-lg text-red-600 font-semibold">Verification Failed</p>}
        </div>

      </div>
    </div>
  );
};

export default FaceRecognition;
