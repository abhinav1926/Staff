import { 
  Users, 
  ClipboardCheck, 
  BookOpen, 
  FileText, 
  Bell, 
  CalendarDays, 
  LibraryBig, 
  MessageSquare, 
  Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Total Students', value: '1,240', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
  { label: "Today's Attendance", value: '94%', icon: ClipboardCheck, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { label: 'Classes Assigned', value: '6', icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-100' },
  { label: 'Recent Marks', value: '124', icon: FileText, color: 'text-amber-600', bg: 'bg-amber-100' },
  { label: 'Active Notices', value: '3', icon: Bell, color: 'text-rose-600', bg: 'bg-rose-100' },
  { label: 'Upcoming Events', value: '2', icon: CalendarDays, color: 'text-indigo-600', bg: 'bg-indigo-100' },
];

const quickActions = [
  { label: 'Mark Attendance', path: '/attendance', icon: ClipboardCheck },
  { label: 'Add Marks', path: '/marks', icon: Plus },
  { label: 'Upload Notes', path: '/notes', icon: FileText },
  { label: 'Create Notice', path: '/notice', icon: Bell },
  { label: 'Upload Book', path: '/library', icon: LibraryBig },
];

const RecentActivity = ({ title, items }) => (
  <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
    <h2 className="text-lg font-semibold text-slate-800 mb-4">{title}</h2>
    <div className="space-y-4">
      {items.map((item, i) => (
        <div key={i} className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
          <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0">
            <item.icon size={18} className="text-slate-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-800">{item.title}</p>
            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Welcome back, Sarah!</h1>
        <p className="text-slate-500 mt-1">Here's what's happening in your classes today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg}`}>
              <stat.icon size={24} className={stat.color} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {quickActions.map((action, i) => (
                <Link
                  key={i}
                  to={action.path}
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-blue-50 hover:border-blue-100 hover:text-blue-600 transition-colors text-slate-600"
                >
                  <action.icon size={24} strokeWidth={1.5} />
                  <span className="text-sm font-medium text-center">{action.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Activity (1/3 width) */}
        <div className="space-y-8">
          <RecentActivity 
            title="Recent Messages"
            items={[
              { title: "John Doe's Parent", desc: "Regarding math assignment...", icon: MessageSquare },
              { title: "Emma Smith's Parent", desc: "Absence notification for tomorrow", icon: MessageSquare },
            ]}
          />
          <RecentActivity 
            title="Library Uploads"
            items={[
              { title: "Advanced Physics Vol 2", desc: "Uploaded 2 hours ago", icon: LibraryBig },
              { title: "Calculus Fundamentals", desc: "Uploaded yesterday", icon: LibraryBig },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
