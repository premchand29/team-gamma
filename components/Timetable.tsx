
import React from 'react';
import { TimetableEntry } from '../types';

const timetableData: TimetableEntry[] = [
  { day: 'Monday', time: '09:00 - 10:00', subject: 'Physics', isLeisure: false },
  { day: 'Monday', time: '10:00 - 11:00', subject: 'Mathematics', isLeisure: false },
  { day: 'Monday', time: '11:00 - 12:00', subject: 'Leisure Period', isLeisure: true },
  { day: 'Monday', time: '12:00 - 13:00', subject: 'Data Structures and Algorithms', isLeisure: false },
  { day: 'Tuesday', time: '09:00 - 10:00', subject: 'Chemistry', isLeisure: false },
  { day: 'Tuesday', time: '10:00 - 11:00', subject: 'Operating Systems', isLeisure: false },
  { day: 'Tuesday', time: '11:00 - 12:00', subject: 'Biology', isLeisure: false },
  { day: 'Wednesday', time: '09:00 - 10:00', subject: 'Computer Science', isLeisure: false },
  { day: 'Wednesday', time: '10:00 - 11:00', subject: 'Discrete Structures', isLeisure: false },
  { day: 'Wednesday', time: '11:00 - 12:00', subject: 'Leisure Period', isLeisure: true },
  { day: 'Thursday', time: '09:00 - 10:00', subject: 'History', isLeisure: false },
  { day: 'Thursday', time: '10:00 - 11:00', subject: 'Artificial Intelligence', isLeisure: false },
  { day: 'Friday', time: '09:00 - 10:00', subject: 'English', isLeisure: false },
  { day: 'Friday', time: '10:00 - 11:00', subject: 'Human Values', isLeisure: false },
  { day: 'Friday', time: '11:00 - 12:00', subject: 'Leisure Period', isLeisure: true },
];

const Timetable: React.FC = () => {
    // In a real app, this would be dynamic.
    const currentDay = 'Monday';
    const currentTime = '11:30';

    const isCurrentSlot = (entry: TimetableEntry) => {
        if (entry.day !== currentDay) return false;
        const [startTime, endTime] = entry.time.split(' - ');
        return currentTime >= startTime && currentTime <= endTime;
    }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 h-full">
      <h3 className="text-xl font-bold text-gray-700 mb-4">Today's Timetable</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 font-semibold text-gray-600">Time</th>
              <th className="p-3 font-semibold text-gray-600">Subject</th>
            </tr>
          </thead>
          <tbody>
            {timetableData.filter(e => e.day === currentDay).map((entry, index) => (
              <tr key={index} className={`border-b ${isCurrentSlot(entry) ? 'bg-blue-100' : ''}`}>
                <td className="p-3 text-gray-800">{entry.time}</td>
                <td className={`p-3 font-medium ${entry.isLeisure ? 'text-green-600' : 'text-gray-800'}`}>
                  {entry.subject}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Timetable;