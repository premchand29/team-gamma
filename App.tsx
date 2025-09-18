import React, { useState } from 'react';
import Header from './components/Header';
import Login from './components/Login';
import StudentDashboard from './components/StudentDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import FaceRecognition from './components/FaceRecognition';
import { UserRole, QRCodeSession } from './types';

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [isFaceRecognized, setIsFaceRecognized] = useState<boolean>(false);
  
  // To demonstrate what happens when a teacher generates a code, 
  // we'll initialize the app with an active session.
  const now = Date.now();
  const [qrCodeSession, setQrCodeSession] = useState<QRCodeSession | null>({
      class: 'Physics',
      subjectId: 'PHY101',
      timestamp: now,
      validUntil: now + 5 * 60 * 1000, // 5 minutes validity
  });

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
  };

  const handleLogout = () => {
    setUserRole(null);
    setIsFaceRecognized(false); // Reset on logout
    setQrCodeSession(null); // Clear active session on logout
  };

  const handleFaceRecognitionSuccess = () => {
    setIsFaceRecognized(true);
  };

  const handleGenerateQRCode = () => {
    const now = Date.now();
    const sessionData: QRCodeSession = {
        class: 'Physics', // This could be dynamic in a real app
        subjectId: 'PHY101',
        timestamp: now,
        validUntil: now + 5 * 60 * 1000, // 5 minutes validity
    };
    setQrCodeSession(sessionData);
  };

  const handleClearQRCode = () => {
    setQrCodeSession(null);
  };

  const renderContent = () => {
    if (!isFaceRecognized) {
      return <FaceRecognition onSuccess={handleFaceRecognitionSuccess} />;
    }

    switch (userRole) {
      case UserRole.STUDENT:
        return <StudentDashboard qrCodeSession={qrCodeSession} />;
      case UserRole.TEACHER:
        return (
          <TeacherDashboard 
            qrCodeSession={qrCodeSession}
            onGenerateQRCode={handleGenerateQRCode}
            onClearQRCode={handleClearQRCode}
          />
        );
      default:
        return <Login onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header userRole={userRole} onLogout={handleLogout} />
      <main className="p-4 sm:p-6 md:p-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;