
import React from 'react';
import { UserRole } from '../types';
import { BrainCircuitIcon } from './icons';

interface LoginProps {
  onLogin: (role: UserRole) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-150px)]">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-xl text-center">
        <div className="flex flex-col items-center">
            <img src="https://smartindiahackathon.s3.ap-south-1.amazonaws.com/sih2022-logo.png" alt="SIH Logo" className="h-20 mb-4" />
            <h2 className="text-3xl font-extrabold text-gray-900">
            Welcome to the Smart Attendance & Activity App
            </h2>
            <p className="mt-2 text-md text-gray-600">
            Please select your role to continue
            </p>
        </div>
        <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
          <button
            onClick={() => onLogin(UserRole.STUDENT)}
            className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-lg font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform transform hover:scale-105"
          >
            I am a Student
          </button>
          <button
            onClick={() => onLogin(UserRole.TEACHER)}
            className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-lg font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-transform transform hover:scale-105"
          >
            I am a Teacher
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
