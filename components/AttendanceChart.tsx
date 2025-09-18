
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AttendanceRecord } from '../types';

interface AttendanceChartProps {
    data: AttendanceRecord[];
}

const AttendanceChart: React.FC<AttendanceChartProps> = ({ data }) => {
    const presentCount = data.filter(r => r.status === 'Present').length;
    const absentCount = data.filter(r => r.status === 'Absent').length;

    const chartData = [
        { name: 'Attendance', Present: presentCount, Absent: absentCount },
    ];

    return (
        <div className="bg-white rounded-lg shadow-md p-6 h-[400px]">
            <h3 className="text-xl font-bold text-gray-700 mb-4">Daily Attendance Overview</h3>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="Present" fill="#28A745" />
                    <Bar dataKey="Absent" fill="#DC3545" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default AttendanceChart;
