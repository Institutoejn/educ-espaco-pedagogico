import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { LandingPage } from './components/LandingPage';
import { AuthScreen } from './components/AuthScreen';
import { Onboarding } from './components/Onboarding';
import { DiagnosticAssessment } from './components/DiagnosticAssessment';
import { Dashboard } from './components/Dashboard';
import { ActivityScreen } from './components/ActivityScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { ParentDashboard } from './components/ParentDashboard';
import { AdminPortal } from './components/admin/AdminPortal';
import { AdminLogin } from './components/admin/AdminLogin';
import { AssessmentReportView } from './components/AssessmentReportView';
import { CertificatesScreen, TasksScreen, NotificationsScreen, MessagesScreen } from './components/student/StudentFeatures'; // Import new screens
import { UserProfile, ViewState, Subject, TopicMetrics, LiteracyLevel, NumeracyLevel, AssessmentReport } from './types';
import { registerUserToAdmin } from './services/mockAdminData';

function App() {
  const [view, setView] = useState<ViewState>('LANDING'); // Start at Landing Page
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentSubject, setCurrentSubject] = useState<Subject | null>(null);
  
  // Temporary state for Parent Registration flow
  const [tempParentData, setTempParentData] = useState<{name: string, email: string} | undefined>(undefined);

  // --- FLOW HANDLERS ---

  // Global Home/Reset Handler (Clicking EDUC Logo)
  const handleGoHome = () => {
    setUser(null); // Logoff user for security/reset
    setView('LANDING');
  };

  // 1. Landing -> Auth
  const handleOpenLogin = () => setView('AUTH');
  
  // 2. Landing -> Admin Login (Changed from direct Console access)
  const handleOpenAdmin = () => setView('ADMIN_LOGIN');

  // New: Admin Login Success
  const handleAdminLoginSuccess = () => {
     setView('ADMIN_CONSOLE');
  };

  // 3. Auth (Parent Register Success) -> Onboarding (Student Setup)
  const handleParentRegisterSuccess = (name: string, email: string) => {
    setTempParentData({ name, email });
    setView('ONBOARDING');
  };

  // 4. Auth (Student Login) -> Dashboard (Skip Onboarding)
  const handleStudentLogin = () => {
    // Mock user for "Login" simulation
    setUser({
        name: 'Aluno Retornante',
        age: 10,
        ageGroup: '9-11',
        avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Prime",
        xp: 1250,
        level: 12,
        badges: ['badge1', 'badge2'],
        consentGiven: true,
        parentEmail: 'pais@email.com',
        learningStats: {},
        literacyLevel: LiteracyLevel.ALPHABETIC,
        numeracyLevel: NumeracyLevel.LOGICAL_REASONING,
        accessibility: { highContrast: false, dyslexiaFont: false, soundEnabled: true }
    });
    setView('DASHBOARD');
  };

  // 5. Onboarding (Student Created) -> Diagnostic
  const handleOnboardingComplete = (profile: UserProfile) => {
    const profileWithSettings = {
        ...profile,
        accessibility: {
            highContrast: false,
            dyslexiaFont: false,
            soundEnabled: true
        }
    };
    
    // CRITICAL: Register this new user to the Admin "Database"
    registerUserToAdmin(profileWithSettings);

    setUser(profileWithSettings);
    setView('DIAGNOSTIC');
  };

  const handleDiagnosticComplete = (report: AssessmentReport) => {
      if (user) {
          const updatedUser: UserProfile = {
              ...user,
              literacyLevel: report.literacyLevel,
              numeracyLevel: report.numeracyLevel,
              assessmentReport: report,
              xp: user.xp + 50,
              badges: [...user.badges, 'badge_explorer']
          };
          
          setUser(updatedUser);
          setView('DASHBOARD');
      }
  };

  // --- NAVIGATION HANDLERS ---

  const handleSelectSubject = (subject: Subject) => {
    setCurrentSubject(subject);
    setView('ACTIVITY');
  };

  const handleBackToDashboard = () => {
    setCurrentSubject(null);
    setView('DASHBOARD');
  };
  
  const handleOpenProfile = () => setView('PROFILE');
  const handleOpenParentArea = () => setView('PARENT_AREA');
  const handleOpenReport = () => setView('REPORT_VIEW');
  const handleUpdateProfile = (updatedProfile: UserProfile) => setUser(updatedProfile);

  const handleActivityComplete = (xpEarned: number, updatedStats: Record<string, TopicMetrics>) => {
    if (user) {
      setUser(prev => prev ? ({
        ...prev,
        xp: prev.xp + xpEarned,
        level: Math.floor((prev.xp + xpEarned) / 100) + 1,
        learningStats: updatedStats
      }) : null);
    }
  };

  // Accessibility Toggles
  const toggleHighContrast = () => {
    if (user) {
        setUser({ ...user, accessibility: { ...user.accessibility, highContrast: !user.accessibility.highContrast } });
    }
  };

  const toggleDyslexiaFont = () => {
    if (user) {
        setUser({ ...user, accessibility: { ...user.accessibility, dyslexiaFont: !user.accessibility.dyslexiaFont } });
    }
  };

  // --- RENDER ---

  // Independent Admin View - LOGIN
  if (view === 'ADMIN_LOGIN') {
      return (
        <AdminLogin 
          onLoginSuccess={handleAdminLoginSuccess} 
          onBack={handleGoHome}
        />
      );
  }

  // Independent Admin View - CONSOLE
  if (view === 'ADMIN_CONSOLE') {
    return <AdminPortal onExit={handleGoHome} />;
  }

  // Independent Landing View
  if (view === 'LANDING') {
    return (
      <LandingPage 
        onLoginClick={handleOpenLogin} 
        onAdminClick={handleOpenAdmin}
        onLogoClick={handleGoHome} 
      />
    );
  }

  // Independent Auth View
  if (view === 'AUTH') {
    return (
      <AuthScreen 
        onBack={() => setView('LANDING')}
        onParentSuccess={handleParentRegisterSuccess}
        onStudentLogin={handleStudentLogin}
      />
    );
  }

  // Main App Flow (Requires User State mostly, except Onboarding)
  return (
    <Layout 
        ageGroup={user?.ageGroup || '9-11'}
        user={user}
        onToggleHighContrast={toggleHighContrast}
        onToggleDyslexiaFont={toggleDyslexiaFont}
        onOpenParentArea={handleOpenParentArea}
        onLogoClick={handleGoHome}
    >
      {view === 'ONBOARDING' && (
        <Onboarding 
          onComplete={handleOnboardingComplete} 
          onBack={() => setView('AUTH')}
          parentData={tempParentData} 
        />
      )}

      {view === 'DIAGNOSTIC' && user && (
          <DiagnosticAssessment 
            user={user}
            onComplete={handleDiagnosticComplete}
            onBack={handleGoHome}
          />
      )}
      
      {view === 'DASHBOARD' && user && (
        <Dashboard 
          user={user} 
          onSelectSubject={handleSelectSubject}
          onOpenProfile={handleOpenProfile}
          onOpenReport={handleOpenReport}
          onOpenCertificates={() => setView('CERTIFICATES')}
          onOpenTasks={() => setView('TASKS')}
          onOpenNotifications={() => setView('NOTIFICATIONS')}
          onOpenMessages={() => setView('MESSAGES')}
        />
      )}

      {view === 'ACTIVITY' && user && currentSubject && (
        <ActivityScreen 
          user={user} 
          subject={currentSubject} 
          onBack={handleBackToDashboard}
          onComplete={handleActivityComplete}
        />
      )}

      {view === 'PROFILE' && user && (
        <ProfileScreen
          user={user}
          onBack={handleBackToDashboard}
          onUpdate={handleUpdateProfile}
        />
      )}

      {view === 'PARENT_AREA' && user && (
        <ParentDashboard
          user={user}
          onBack={handleBackToDashboard}
        />
      )}

      {view === 'REPORT_VIEW' && user && user.assessmentReport && (
        <AssessmentReportView
           user={user}
           report={user.assessmentReport}
           onBack={handleBackToDashboard}
           onHomeClick={handleGoHome}
        />
      )}

      {/* --- NEW STUDENT VIEWS --- */}
      {view === 'CERTIFICATES' && user && (
        <CertificatesScreen user={user} onBack={handleBackToDashboard} />
      )}
      {view === 'TASKS' && user && (
        <TasksScreen user={user} onBack={handleBackToDashboard} />
      )}
      {view === 'NOTIFICATIONS' && user && (
        <NotificationsScreen user={user} onBack={handleBackToDashboard} />
      )}
      {view === 'MESSAGES' && user && (
        <MessagesScreen user={user} onBack={handleBackToDashboard} />
      )}

    </Layout>
  );
}

export default App;
