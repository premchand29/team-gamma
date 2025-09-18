
import React from 'react';
import { UserRole } from '../types';
import { BrainCircuitIcon } from './icons';

interface HeaderProps {
  userRole: UserRole | null;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ userRole, onLogout }) => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <BrainCircuitIcon className="h-8 w-8 text-blue-600" />
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
            Smart Curriculum & Attendance
          </h1>
        </div>
        {userRole && (
          <button
            onClick={onLogout}
            className="px-4 py-2 bg-red-500 text-white font-semibold rounded-lg shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75 transition duration-200"
          >
            Logout
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
