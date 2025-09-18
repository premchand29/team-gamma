import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUpIcon } from './icons';

// Mock data for demonstration
const attendanceTrendData = [
  { day: 'Mon', Present: 28 },
  { day: 'Tue', Present: 25 },
  { day: 'Wed', Present: 30 },
  { day: 'Thu', Present: 27 },
  { day: 'Fri', Present: 32 },
];

const skillCreditsData = [
  { name: 'F. Ahmed', credits: 200 },
  { name: 'C. Dubois', credits: 180 },
  { name: 'M. Garcia', credits: 150 },
  { name: 'A. Johnson', credits: 125 },
  { name: 'D. Smith', credits: 110 },
];

const PerformanceAnalytics: React.FC = () => {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 h-full">
            <div className="flex items-center mb-4">
                <TrendingUpIcon className="w-6 h-6 mr-2 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-700">Student Performance Analytics</h3>
            </div>

            <div className="space-y-8">
                <div>
                    <h4 className="font-semibold text-gray-600 mb-2">Attendance Trend (Last 5 Days)</h4>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={attendanceTrendData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="day" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="Present" stroke="#28A745" strokeWidth={2} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold text-gray-600 mb-2">Top Skill Builder Credits</h4>
                     <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                             <BarChart data={skillCreditsData} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" width={60} />
                                <Tooltip />
                                <Bar dataKey="credits" fill="#3B82F6" name="Credits" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div>
                     <h4 className="font-semibold text-gray-600 mb-2">Key Insights</h4>
                     <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                        <li>Attendance peaked on Friday with 32 students present.</li>
                        <li>Fatima Ahmed is leading with 200 skill credits.</li>
                        <li>Overall class engagement in skill-building is high.</li>
                     </ul>
                </div>
            </div>
        </div>
    );
};

export default PerformanceAnalytics;