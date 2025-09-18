
import React from 'react';
import { AttendanceRecord } from '../types';

interface AttendanceListProps {
    records: AttendanceRecord[];
}

const AttendanceList: React.FC<AttendanceListProps> = ({ records }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-700 mb-4">Student Attendance & Credits</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 font-semibold text-gray-600">Student Name</th>
              <th className="p-3 font-semibold text-gray-600">Student ID</th>
              <th className="p-3 font-semibold text-gray-600">Status</th>
              <th className="p-3 font-semibold text-gray-600">Credit Points</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.studentId} className="border-b hover:bg-gray-50">
                <td className="p-3 text-gray-800 font-medium">{record.name}</td>
                <td className="p-3 text-gray-600">{record.studentId}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 text-sm font-semibold rounded-full ${
                      record.status === 'Present'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {record.status}
                  </span>
                </td>
                <td className="p-3 text-gray-800 font-semibold">{record.credits}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceList;
