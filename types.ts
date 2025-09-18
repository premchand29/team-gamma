export enum UserRole {
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER',
}

export interface Student {
  id: string;
  name: string;
  credits: number;
}

export interface TimetableEntry {
  day: string;
  time: string;
  subject: string;
  isLeisure: boolean;
}

export interface AttendanceRecord {
    studentId: string;
    name: string;
    status: 'Present' | 'Absent';
    credits: number;
}

export interface QRCodeSession {
    class: string;
    subjectId: string;
    timestamp: number;
    validUntil: number;
}