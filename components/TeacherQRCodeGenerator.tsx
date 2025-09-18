import React, { useState, useEffect } from 'react';
import { QrCodeIcon } from './icons';
import { QRCodeSession } from '../types';

interface TeacherQRCodeGeneratorProps {
    session: QRCodeSession | null;
    onGenerate: () => void;
    onClear: () => void;
}

const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

const TeacherQRCodeGenerator: React.FC<TeacherQRCodeGeneratorProps> = ({ session, onGenerate, onClear }) => {
    const [timeLeft, setTimeLeft] = useState(0);

    useEffect(() => {
        if (!session) {
            setTimeLeft(0);
            return;
        }

        const calculateTimeLeft = () => {
            const remaining = Math.round((session.validUntil - Date.now()) / 1000);
            setTimeLeft(remaining > 0 ? remaining : 0);
        };

        calculateTimeLeft();
        const intervalId = setInterval(calculateTimeLeft, 1000);

        return () => clearInterval(intervalId);
    }, [session]);

    const qrCodeValue = session ? JSON.stringify({ 
        class: session.class, 
        subjectId: session.subjectId, 
        timestamp: session.timestamp 
    }) : '';

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-700 mb-4">Class Attendance QR Code</h3>
            {!session ? (
                <div className="text-center">
                    <p className="text-gray-600 mb-4">Generate a unique QR code for the current class session to let students mark their attendance.</p>
                    <button
                        onClick={onGenerate}
                        className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-lg font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform transform hover:scale-105"
                    >
                        <QrCodeIcon className="w-6 h-6 mr-2" />
                        Generate for Physics
                    </button>
                </div>
            ) : (
                <div className="text-center">
                    <p className="text-gray-600 mb-2">Students can now scan this code.</p>
                    <div className="flex justify-center my-4 p-2 bg-gray-100 rounded-lg">
                        <img 
                            src={`https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(qrCodeValue)}&size=256x256&margin=10`} 
                            alt="Attendance QR Code" 
                            className="rounded-md"
                            width="256"
                            height="256"
                        />
                    </div>
                    {timeLeft > 0 ? (
                        <p className="text-lg font-semibold text-blue-600">
                            Time remaining: {formatTime(timeLeft)}
                        </p>
                    ) : (
                        <p className="text-lg font-semibold text-red-600">
                            Code Expired
                        </p>
                    )}
                    <button
                        onClick={onClear}
                        className="mt-4 px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition"
                    >
                        Done
                    </button>
                </div>
            )}
        </div>
    );
};

export default TeacherQRCodeGenerator;