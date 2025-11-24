import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Dashboard } from './components/Dashboard';
import { RecordsCheckups } from './components/RecordsCheckups';
import { MedicationRoutine } from './components/MedicationRoutine';
import { MedicationRoutineCreative } from './components/MedicationRoutineCreative';
import { BehaviorInsights } from './components/BehaviorInsights';
import { DailyCheckIn } from './components/DailyCheckIn';
import { ProfileSettings } from './components/ProfileSettings';
import { ThemeProvider } from './components/ThemeProvider';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'records':
        return <RecordsCheckups />;
      case 'medication':
        return <MedicationRoutineCreative />;
      case 'insights':
        return <BehaviorInsights />;
      case 'checkin':
        return <DailyCheckIn />;
      case 'settings':
        return <ProfileSettings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeProvider>
      <div className="flex h-screen bg-slate-50 dark:bg-slate-900">
          <Sidebar 
            currentPage={currentPage} 
            onNavigate={setCurrentPage}
            collapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          />
          <div className="flex-1 flex flex-col overflow-hidden">
            <TopBar />
            <main className={`flex-1 overflow-y-auto ${currentPage === 'medication' ? 'p-0' : 'p-8'}`}>
              {renderPage()}
            </main>
          </div>
        </div>
    </ThemeProvider>
  );
}