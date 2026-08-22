import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ClipboardCheck, 
  Award, 
  BookOpen, 
  FileText, 
  Bell, 
  CalendarDays, 
  LibraryBig, 
  MessageSquare, 
  Wallet,
  User,
  Users,
  Settings,
  LogOut,
  GraduationCap,
  X
} from 'lucide-react';

const mainNavItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/students', label: 'Students', icon: Users },
  { path: '/attendance', label: 'Attendance', icon: ClipboardCheck },
  { path: '/marks', label: 'Marks', icon: Award },
  { path: '/notes', label: 'Notes', icon: BookOpen },
  { path: '/notice', label: 'Notice', icon: Bell },
  { path: '/calendar', label: 'Calendar', icon: CalendarDays },
  { path: '/library', label: 'Library', icon: LibraryBig },
  { path: '/message', label: 'Message', icon: MessageSquare },
];

const otherNavItems = [
  { path: '/profile', label: 'Profile', icon: User },
  { path: '/settings', label: 'Setting', icon: Settings },
];

export default function Sidebar({ isOpen, onClose }) {
  const NavItem = ({ item }) => (
    <NavLink
      to={item.path}
      onClick={onClose}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
          isActive
            ? 'bg-[#EEF2FF] text-[#4F46E5] font-bold shadow-xs'
            : 'text-[#64748B] hover:bg-[#F7F8FA] hover:text-[#1E293B] font-semibold'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <item.icon size={18} strokeWidth={isActive ? 2.5 : 2} className="transition-transform duration-200" />
          <span className="text-[13px] tracking-tight">{item.label}</span>
        </>
      )}
    </NavLink>
  );

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E8EAF0] flex flex-col h-screen
        transition-transform duration-300 ease-in-out
        lg:sticky lg:top-0 lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand / Logo */}
        <div className="h-24 flex items-center justify-between px-6 border-b border-[#E8EAF0] flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] border border-indigo-100/50 flex items-center justify-center text-[#4F46E5] flex-shrink-0 shadow-xs">
              <GraduationCap size={24} strokeWidth={2.5} />
            </div>
            <div className="text-left">
              <span className="text-sm font-bold text-slate-800 tracking-tight block">Staff Portal</span>
              <span className="text-[10px] text-slate-400 font-bold block leading-none mt-0.5">Greenfield High School</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar flex flex-col gap-8">
          
          {/* Main Section */}
          <div>
            <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Main</p>
            <nav className="flex flex-col gap-1">
              {mainNavItems.map((item) => (
                <NavItem key={item.path} item={item} />
              ))}
            </nav>
          </div>

          {/* Other Section */}
          <div>
            <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Other</p>
            <nav className="flex flex-col gap-1">
              {otherNavItems.map((item) => (
                <NavItem key={item.path} item={item} />
              ))}
              
              {/* Logout Button */}
              <NavLink 
                to="/login" 
                onClick={onClose}
                className="flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-red-150 text-red-500 bg-white hover:bg-red-50/50 hover:border-red-200 transition-all duration-200 mt-6 font-bold text-xs cursor-pointer"
              >
                <LogOut size={16} strokeWidth={2.5} />
                <span className="tracking-tight font-bold">Log Out</span>
              </NavLink>
            </nav>
          </div>

        </div>
      </aside>
    </>
  );
}
