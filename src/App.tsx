import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import MyTasks from './components/MyTasks';
import Team from './components/Team';
import CreateTask from './components/CreateTask';
import Profile from './components/Profile';
import Login from './components/Login';

interface UserProfile {
  name: string;
  title: string;
  email: string;
  location: string;
  photo?: string;
  phoneNumber: string;
  timeZone: string;
  language: string;
  department: string;
  employeeId: string;
  joinDate: string;
  manager: string;
  workHours: string;
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState(() => {
    return localStorage.getItem('currentView') || 'dashboard';
  });
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  // Handle login
  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
  };

  // Handle logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserProfile(null);
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('user');
    localStorage.removeItem('currentView');
  };

  // Handle view navigation
  const handleNavigate = (view: string) => {
    setCurrentView(view);
    localStorage.setItem('currentView', view);
  };

  useEffect(() => {
    if (!isAuthenticated) return;

    fetch('http://localhost:5000/api/user/profile')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch profile');
        return res.json();
      })
      .then(data => {
        if (data && data.name) {
          setUserProfile(data);
          localStorage.setItem('user', JSON.stringify(data));
        }
      })
      .catch(err => console.error('Error fetching user profile:', err));
  }, [isAuthenticated]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans text-gray-900">
      {/* Sidebar Overlay for mobile/when open */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        currentView={currentView}
        onNavigate={handleNavigate}
        userProfile={userProfile}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header
          toggleSidebar={toggleSidebar}
          userProfile={userProfile}
          currentView={currentView}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />

        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          {currentView === 'dashboard' && <Dashboard />}
          {currentView === 'tasks' && <MyTasks onNavigate={handleNavigate} userProfile={userProfile} />}
          {currentView === 'team' && <Team />}
          {currentView === 'create-task' && <CreateTask />}
          {currentView === 'profile' && <Profile userProfile={userProfile} onUpdate={setUserProfile} />}
        </main>
      </div>
    </div>
  );
}

export default App;
