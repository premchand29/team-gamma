import React, { useState } from 'react';
import AttendanceList from './AttendanceList';
import AttendanceChart from './AttendanceChart';
import { AttendanceRecord, QRCodeSession } from '../types';
import TeacherQRCodeGenerator from './TeacherQRCodeGenerator';
import PerformanceAnalytics from './PerformanceAnalytics';

const mockAttendanceData: AttendanceRecord[] = [
  { studentId: 'SIH082-S01', name: 'Alex Johnson', status: 'Present', credits: 125 },
  { studentId: 'SIH082-S02', name: 'Maria Garcia', status: 'Present', credits: 150 },
  { studentId: 'SIH082-S03', name: 'Chen Wei', status: 'Absent', credits: 90 },
  { studentId: 'SIH082-S04', name: 'Fatima Ahmed', status: 'Present', credits: 200 },
  { studentId: 'SIH082-S05', name: 'David Smith', status: 'Present', credits: 110 },
  { studentId: 'SIH082-S06', name: 'Yuki Tanaka', status: 'Absent', credits: 75 },
  { studentId: 'SIH082-S07', name: 'Chloe Dubois', status: 'Present', credits: 180 },
];

interface TeacherDashboardProps {
  qrCodeSession: QRCodeSession | null;
  onGenerateQRCode: () => void;
  onClearQRCode: () => void;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ qrCodeSession, onGenerateQRCode, onClearQRCode }) => {
  const [attendanceRecords] = useState<AttendanceRecord[]>(mockAttendanceData);

  return (
    <div className="space-y-6">
        <div>
            <h2 className="text-3xl font-bold text-gray-800">Teacher Dashboard</h2>
            <p className="text-gray-500 mt-1">Monitor student attendance and performance in real-time.</p>
        </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
           <AttendanceList records={attendanceRecords} />
           <PerformanceAnalytics />
        </div>
        <div className="lg:col-span-1 space-y-6">
            <TeacherQRCodeGenerator 
              session={qrCodeSession}
              onGenerate={onGenerateQRCode}
              onClear={onClearQRCode}
            />
            <AttendanceChart data={attendanceRecords} />
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;