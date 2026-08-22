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
  { label: 'Total Students', value: '1,240', trend: '↑ 12 this week', isTrendPositive: true, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50 border border-indigo-100/50' },
  { label: "Today's Attendance", value: '94%', trend: '↑ 3.2% vs yesterday', isTrendPositive: true, icon: ClipboardCheck, color: 'text-emerald-600', bg: 'bg-emerald-50 border border-emerald-100/50' },
  { label: 'Classes Assigned', value: '6', trend: 'Active classes', isTrendPositive: null, icon: BookOpen, color: 'text-purple-650', bg: 'bg-purple-50 border border-purple-100/50' },
  { label: 'Recent Marks', value: '124', trend: 'Needs review', isTrendPositive: false, icon: FileText, color: 'text-amber-650', bg: 'bg-amber-50 border border-amber-100/50' },
  { label: 'Active Notices', value: '3', trend: 'Important', isTrendPositive: false, icon: Bell, color: 'text-rose-600', bg: 'bg-rose-50 border border-rose-100/50' },
  { label: 'Upcoming Events', value: '2', trend: 'This week', isTrendPositive: null, icon: CalendarDays, color: 'text-indigo-600', bg: 'bg-indigo-50 border border-indigo-100/50' },
];

const quickActions = [
  { label: 'Mark Attendance', path: '/attendance', icon: ClipboardCheck },
  { label: 'Add Marks', path: '/marks', icon: Plus },
  { label: 'Upload Notes', path: '/notes', icon: FileText },
  { label: 'Create Notice', path: '/notice', icon: Bell },
  { label: 'Upload Book', path: '/library', icon: LibraryBig },
];

const UpcomingEvents = () => (
  <div className="bg-white rounded-2xl border border-[#E8EAF0] p-6 shadow-2xs hover-card-trigger">
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-sm font-bold text-slate-800 tracking-tight">Upcoming Events</h2>
      <Link to="/calendar" className="text-xs font-bold text-[#4F46E5] hover:underline">View all</Link>
    </div>
    <div className="space-y-4">
      {[
        { day: '25', month: 'MAY', title: 'Math Assignment Deadline', desc: 'Class 10-A • 10:00 AM', badgeBg: 'bg-[#EEF2FF] text-[#4F46E5] border border-indigo-100/40' },
        { day: '28', month: 'MAY', title: 'Parent-Teacher Meeting', desc: 'All Classes • 11:00 AM', badgeBg: 'bg-[#F5F3FF] text-purple-600 border border-purple-100/40' },
      ].map((event, i) => (
        <div key={i} className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center ${event.badgeBg} flex-shrink-0 font-sans`}>
            <span className="text-[9px] font-bold leading-none uppercase">{event.month}</span>
            <span className="text-base font-black leading-none mt-1">{event.day}</span>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-800 leading-snug">{event.title}</p>
            <p className="text-[10px] text-slate-400 font-bold mt-0.5">{event.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const RecentMessages = () => (
  <div className="bg-white rounded-2xl border border-[#E8EAF0] p-6 shadow-2xs hover-card-trigger">
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-sm font-bold text-slate-800 tracking-tight">Recent Messages</h2>
      <Link to="/message" className="text-xs font-bold text-[#4F46E5] hover:underline">View all</Link>
    </div>
    <div className="space-y-4">
      {[
        { name: "John Doe's Parent", initials: "JD", desc: "Regarding math assignment...", time: "10m ago", bg: "bg-[#EEF2FF] text-[#4F46E5] border border-indigo-100/30" },
        { name: "Emma Smith's Parent", initials: "ES", desc: "Absence notification for tomorrow", time: "1h ago", bg: "bg-emerald-50 text-emerald-600 border border-emerald-100/30" },
      ].map((msg, i) => (
        <div key={i} className="flex items-start gap-4">
          <div className={`w-9 h-9 rounded-full ${msg.bg} flex items-center justify-center flex-shrink-0 text-[10px] font-bold shadow-2xs`}>
            {msg.initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-baseline gap-2">
              <p className="text-xs font-bold text-slate-800 truncate">{msg.name}</p>
              <span className="text-[9px] text-slate-400 font-bold flex-shrink-0">{msg.time}</span>
            </div>
            <p className="text-[10px] text-slate-500 font-bold truncate mt-0.5">{msg.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const LibraryUploads = () => (
  <div className="bg-white rounded-2xl border border-[#E8EAF0] p-6 shadow-2xs hover-card-trigger">
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-sm font-bold text-slate-800 tracking-tight">Library Uploads</h2>
      <Link to="/library" className="text-xs font-bold text-[#4F46E5] hover:underline">View all</Link>
    </div>
    <div className="space-y-4">
      {[
        { title: "Advanced Physics Vol 2", desc: "Uploaded 2 hours ago", icon: FileText, color: "text-[#4F46E5]", bg: "bg-[#EEF2FF] border border-indigo-100/30" },
        { title: "Calculus Fundamentals", desc: "Uploaded yesterday", icon: FileText, color: "text-indigo-500", bg: "bg-[#EEF2FF] border border-indigo-100/30" },
      ].map((file, i) => (
        <div key={i} className="flex items-center gap-4">
          <div className={`w-9 h-9 rounded-xl ${file.bg} flex items-center justify-center flex-shrink-0 ${file.color} shadow-2xs`}>
            <file.icon size={16} strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-800 leading-snug">{file.title}</p>
            <p className="text-[10px] text-slate-400 font-bold mt-0.5">{file.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-1.5 md:flex-row md:items-center md:justify-between mb-2">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none">Good morning, Sarah!</h1>
          <p className="text-slate-450 font-bold text-sm mt-1.5">Here's what's happening at Greenfield High School today.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl border border-[#E8EAF0] p-4.5 shadow-2xs flex flex-col justify-between hover-card-trigger">
            <div className="flex items-center justify-between">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.bg} shadow-2xs`}>
                <stat.icon size={18} className={stat.color} strokeWidth={2.5} />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">{stat.label}</p>
              <p className="text-2xl font-black text-slate-850 mt-2 tracking-tight leading-none">{stat.value}</p>
              <p className={`text-[10px] font-bold mt-2 leading-none ${stat.isTrendPositive === true ? 'text-emerald-600' : stat.isTrendPositive === false ? 'text-amber-500' : 'text-slate-400'}`}>
                {stat.trend}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content Area (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Attendance Overview Line Chart */}
          <div className="bg-white rounded-2xl border border-[#E8EAF0] p-6 shadow-2xs">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-slate-800 tracking-tight">Attendance Overview</h2>
              <div className="flex items-center gap-1 text-[11px] font-bold text-slate-500 bg-[#F7F8FA] border border-[#E8EAF0] px-2.5 py-1.5 rounded-lg cursor-pointer">
                <span>This Week</span>
                <span className="text-[8px] text-slate-400">▼</span>
              </div>
            </div>
            {/* SVG line chart */}
            <div className="relative h-60 w-full mt-2">
              <svg viewBox="0 0 600 220" className="w-full h-full">
                {/* Horizontal grid lines */}
                <line x1="40" y1="20" x2="580" y2="20" stroke="#F8FAFC" strokeWidth="1.5" />
                <line x1="40" y1="70" x2="580" y2="70" stroke="#F1F5F9" strokeWidth="1" />
                <line x1="40" y1="120" x2="580" y2="120" stroke="#F1F5F9" strokeWidth="1" />
                <line x1="40" y1="170" x2="580" y2="170" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="40" y1="200" x2="580" y2="200" stroke="#E2E8F0" strokeWidth="1" />

                {/* Y Axis Labels */}
                <text x="18" y="24" fill="#94A3B8" fontSize="9" fontWeight="bold" textAnchor="middle">100%</text>
                <text x="18" y="74" fill="#94A3B8" fontSize="9" fontWeight="bold" textAnchor="middle">75%</text>
                <text x="18" y="124" fill="#94A3B8" fontSize="9" fontWeight="bold" textAnchor="middle">50%</text>
                <text x="18" y="174" fill="#94A3B8" fontSize="9" fontWeight="bold" textAnchor="middle">25%</text>
                <text x="18" y="204" fill="#94A3B8" fontSize="9" fontWeight="bold" textAnchor="middle">0%</text>

                {/* Gradient area underneath the line */}
                <defs>
                  <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.00" />
                  </linearGradient>
                </defs>
                <path 
                  d="M 50 70 L 138 52 L 226 70 L 314 42 L 402 52 L 490 42 L 570 30 L 570 200 L 50 200 Z" 
                  fill="url(#chart-grad)" 
                />

                {/* Connection line */}
                <path 
                  d="M 50 70 L 138 52 L 226 70 L 314 42 L 402 52 L 490 42 L 570 30" 
                  fill="none" 
                  stroke="#4F46E5" 
                  strokeWidth="2.5" 
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Data marker dots */}
                <circle cx="50" cy="70" r="4.5" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="138" cy="52" r="4.5" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="226" cy="70" r="4.5" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="314" cy="42" r="4.5" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="402" cy="52" r="4.5" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="490" cy="42" r="4.5" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="570" cy="30" r="4.5" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2" />

                {/* X Axis labels */}
                <text x="50" y="215" fill="#94A3B8" fontSize="9" fontWeight="bold" textAnchor="middle">Mon</text>
                <text x="138" y="215" fill="#94A3B8" fontSize="9" fontWeight="bold" textAnchor="middle">Tue</text>
                <text x="226" y="215" fill="#94A3B8" fontSize="9" fontWeight="bold" textAnchor="middle">Wed</text>
                <text x="314" y="215" fill="#94A3B8" fontSize="9" fontWeight="bold" textAnchor="middle">Thu</text>
                <text x="402" y="215" fill="#94A3B8" fontSize="9" fontWeight="bold" textAnchor="middle">Fri</text>
                <text x="490" y="215" fill="#94A3B8" fontSize="9" fontWeight="bold" textAnchor="middle">Sat</text>
                <text x="570" y="215" fill="#94A3B8" fontSize="9" fontWeight="bold" textAnchor="middle">Sun</text>
              </svg>

              {/* Hover Tooltip: 94% Today */}
              <div className="absolute top-[35px] right-[25px] bg-[#0F172A] text-white px-2.5 py-1 rounded-lg shadow-md text-[10px] font-bold z-10 flex flex-col items-center">
                <span>94%</span>
                <span className="text-[8px] text-slate-400 font-semibold mt-0.5">Today</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-[#E8EAF0] p-6 shadow-2xs">
            <h2 className="text-sm font-bold text-slate-800 tracking-tight mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { label: 'Mark Attendance', path: '/attendance', icon: ClipboardCheck, color: 'text-indigo-650', bg: 'bg-[#EEF2FF]' },
                { label: 'Add Marks', path: '/marks', icon: Plus, color: 'text-purple-650', bg: 'bg-[#F5F3FF]' },
                { label: 'Upload Notes', path: '/notes', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Create Notice', path: '/notice', icon: Bell, color: 'text-rose-650', bg: 'bg-[#FFF1F2]' },
                { label: 'Upload Book', path: '/library', icon: LibraryBig, color: 'text-indigo-650', bg: 'bg-[#EEF2FF]' },
                { label: 'Send Message', path: '/message', icon: MessageSquare, color: 'text-purple-650', bg: 'bg-[#F5F3FF]' },
              ].map((action, i) => (
                <Link
                  key={i}
                  to={action.path}
                  className="flex items-center gap-3 p-4 rounded-2xl border border-[#E8EAF0] bg-white hover:bg-[#F7F8FA] hover:border-slate-300 transition-all duration-200 text-slate-700 shadow-2xs hover:shadow-xs group cursor-pointer"
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${action.bg} group-hover:scale-105 transition-transform duration-200`}>
                    <action.icon size={16} className={action.color} strokeWidth={2.5} />
                  </div>
                  <span className="text-xs font-bold tracking-tight">{action.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Class Overview Table */}
          <div className="bg-white rounded-2xl border border-[#E8EAF0] p-6 shadow-2xs">
            <h2 className="text-sm font-bold text-slate-800 tracking-tight mb-4">Class Overview</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E8EAF0]">
                    <th className="py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Class</th>
                    <th className="py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Students</th>
                    <th className="py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Attendance</th>
                    <th className="py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last Activity</th>
                    <th className="py-3 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EAF0]/60">
                  {[
                    { name: 'Class 10-A', students: 32, attendance: 95, activity: 'Math assignment created', time: '2h ago' },
                    { name: 'Class 10-B', students: 28, attendance: 89, activity: 'Notes uploaded', time: '5h ago' },
                    { name: 'Class 9-A', students: 30, attendance: 92, activity: 'Attendance marked', time: '1d ago' },
                  ].map((cls, idx) => (
                    <tr key={idx} className="hover:bg-[#F7F8FA]/40 transition-colors">
                      <td className="py-3.5 flex items-center gap-2.5">
                        <Users size={15} className="text-slate-400" />
                        <span className="text-xs font-bold text-slate-700">{cls.name}</span>
                      </td>
                      <td className="py-3.5 text-center text-xs font-bold text-slate-650">{cls.students}</td>
                      <td className="py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold text-slate-700 w-8">{cls.attendance}%</span>
                          <div className="flex-1 max-w-[100px] h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="bg-[#4F46E5] h-full rounded-full" style={{ width: `${cls.attendance}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5">
                        <div className="text-xs text-slate-700 font-bold">{cls.activity}</div>
                        <div className="text-[9px] text-slate-400 font-bold mt-0.5">{cls.time}</div>
                      </td>
                      <td className="py-3.5 text-right">
                        <button className="text-slate-400 hover:text-slate-750 p-1 cursor-pointer bg-transparent border-none">
                          &gt;
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar Activity (1/3 width) */}
        <div className="space-y-6">
          <UpcomingEvents />
          <RecentMessages />
          <LibraryUploads />
        </div>
      </div>
    </div>
  );
}
