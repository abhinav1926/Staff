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
  GraduationCap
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

export default function Sidebar() {
  const NavItem = ({ item }) => (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 ${
          isActive
            ? 'bg-blue-50 text-blue-600 font-medium'
            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
        }`
      }
    >
      <item.icon size={20} strokeWidth={2} />
      <span>{item.label}</span>
    </NavLink>
  );

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
      {/* Brand / Logo */}
      <div className="h-20 flex items-center px-6 border-b border-slate-100">
        <div className="flex items-center gap-2 text-blue-600">
          <GraduationCap size={28} strokeWidth={2.5} />
          <span className="text-xl font-bold tracking-tight">Staff Portal</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar flex flex-col gap-8">
        
        {/* Main Section */}
        <div>
          <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Main</p>
          <nav className="flex flex-col gap-1">
            {mainNavItems.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
          </nav>
        </div>

        {/* Other Section */}
        <div>
          <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Other</p>
          <nav className="flex flex-col gap-1">
            {otherNavItems.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
            
            {/* Logout Button */}
            <NavLink to="/login" className="flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 text-red-500 hover:bg-red-50 hover:text-red-600 w-full text-left mt-2">
              <LogOut size={20} strokeWidth={2} />
              <span>Log Out</span>
            </NavLink>
          </nav>
        </div>

      </div>
    </aside>
  );
}
