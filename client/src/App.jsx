import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Menu, Search, Bell } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import Marks from './pages/Marks';
import Notes from './pages/Notes';
import Notice from './pages/Notice';
import Calendar from './pages/Calendar';
import Library from './pages/Library';
import Message from './pages/Message';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import StudentRecords from './pages/StudentRecords';
import StudentProfile from './pages/StudentProfile';
import Login from './pages/Login';

function AppContent() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (isLoginPage) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="flex h-screen bg-[#F7F8FA] text-slate-800 font-sans">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile top bar */}
        <header className="lg:hidden h-16 bg-white border-b border-[#E8EAF0] flex items-center justify-between px-4 sm:px-6 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 -ml-2 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              aria-label="Open sidebar"
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center gap-2 text-indigo-650">
              <span className="font-bold tracking-tight text-lg">Staff Portal</span>
            </div>
          </div>
        </header>

        {/* Desktop Top Navbar Header */}
        <header className="hidden lg:flex h-20 bg-white border-b border-[#E8EAF0] items-center justify-between px-8 flex-shrink-0 sticky top-0 z-30">
          {/* Search bar */}
          <div className="relative w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search anything..." 
              className="w-full pl-10 pr-4 py-2.5 bg-[#F7F8FA] border border-[#E8EAF0] rounded-xl text-sm font-semibold focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-slate-700 placeholder:text-slate-400"
            />
          </div>
          {/* Profile & Notifications */}
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer bg-transparent border-none">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-600 rounded-full" />
            </button>
            <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80" 
                alt="Sarah Johnson" 
                className="w-9 h-9 rounded-full object-cover border border-[#E8EAF0]" 
              />
              <div className="text-left">
                <p className="text-sm font-bold text-slate-800 leading-none">Sarah Johnson</p>
                <p className="text-[11px] text-slate-400 font-bold mt-1">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main content scroll container */}
        <div className="flex-1 overflow-x-hidden overflow-y-auto">
          <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto min-h-full">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/students" element={<StudentRecords />} />
              <Route path="/students/:id" element={<StudentProfile />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/marks" element={<Marks />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/notice" element={<Notice />} />
              <Route path="/calendar" element={<Calendar />} />
              <Route path="/library" element={<Library />} />
              <Route path="/message" element={<Message />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
