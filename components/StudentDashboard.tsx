import React, { useState } from 'react';
import { useWifiCheck } from '../hooks/useWifiCheck';
import WifiStatusIndicator from './WifiStatusIndicator';
import Timetable from './Timetable';
import SkillBuilder from './SkillBuilder';
import { Student, QRCodeSession } from '../types';
import AttendanceScanner from './AttendanceScanner';
import WifiConnectView from './WifiConnectView';

interface StudentDashboardProps {
  qrCodeSession: QRCodeSession | null;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ qrCodeSession }) => {
  const { isOnCorrectNetwork, correctWifiSSID, connectToWifi } = useWifiCheck();
  const [student, setStudent] = useState<Student>({
    id: 'SIH082-S01',
    name: 'Team Gamma Student',
    credits: 45, // Initial credits towards yearly goal
  });
  const [activeTab, setActiveTab] = useState<'attendance' | 'timetable' | 'skills'>('attendance');

  if (!isOnCorrectNetwork) {
    return (
        <WifiConnectView 
            requiredSSID={correctWifiSSID}
            onConnectAttempt={connectToWifi}
        />
    );
  }

  const handleAwardCredit = () => {
    setStudent(prevStudent => ({
      ...prevStudent,
      credits: prevStudent.credits + 1,
    }));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'attendance':
        return <AttendanceScanner isOnCorrectNetwork={isOnCorrectNetwork} qrCodeSession={qrCodeSession} correctWifiSSID={correctWifiSSID} />;
      case 'timetable':
        return <Timetable />;
      case 'skills':
        return <SkillBuilder onTaskComplete={handleAwardCredit} />;
      default:
        return null;
    }
  };

  const getTabClass = (tabName: 'attendance' | 'timetable' | 'skills') => {
    return `flex-1 py-3 px-2 text-center font-semibold border-b-4 transition-colors duration-300 ${
      activeTab === tabName
        ? 'border-blue-600 text-blue-600'
        : 'border-transparent text-gray-500 hover:text-blue-500 hover:border-gray-300'
    }`;
  }

  const yearlyCreditGoal = 120;
  const creditProgress = Math.min((student.credits / yearlyCreditGoal) * 100, 100);

  return (
    <>
      <div className="space-y-6">
        {/* Student Info Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800">{student.name}</h2>
              <p className="text-gray-500">{student.id}</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 flex flex-col justify-center">
              <WifiStatusIndicator 
                  isOnCorrectNetwork={isOnCorrectNetwork} 
                  correctWifiSSID={correctWifiSSID}
              />
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-600">Total Credits Earned</h3>
              <p className="text-4xl font-bold text-blue-600">{student.credits}</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-600">Skill Credits (Yearly Goal)</h3>
              <p className="text-3xl font-bold text-green-600">{student.credits} <span className="text-xl text-gray-500">/ {yearlyCreditGoal}</span></p>
              <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                  <div className="bg-green-600 h-2.5 rounded-full" style={{ width: `${creditProgress}%` }} aria-valuenow={student.credits} aria-valuemin={0} aria-valuemax={yearlyCreditGoal}></div>
              </div>
            </div>
        </div>
        
        {/* Tabbed Navigation and Content */}
        <div className="bg-white rounded-lg shadow-md">
          <nav className="flex border-b border-gray-200">
            <button onClick={() => setActiveTab('attendance')} className={getTabClass('attendance')}>
              Scan Attendance
            </button>
            <button onClick={() => setActiveTab('timetable')} className={getTabClass('timetable')}>
              Timetable
            </button>
            <button onClick={() => setActiveTab('skills')} className={getTabClass('skills')}>
              Skill Builder
            </button>
          </nav>
          <div className="p-4 sm:p-6 min-h-[450px] flex items-center justify-center">
            <div className="w-full">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StudentDashboard;