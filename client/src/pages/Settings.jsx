import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  Mail, 
  ChevronRight, 
  Bell, 
  FileText, 
  CalendarCheck, 
  BookOpen, 
  Megaphone, 
  Palette, 
  ShieldCheck, 
  Save 
} from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function Settings() {
  const [notifications, setNotifications] = useState({
    noticeBoard: true,
    attendance: true,
    notesLibrary: true,
    announcements: true,
  });

  const [theme, setTheme] = useState('light');
  const [sidebarBehavior, setSidebarBehavior] = useState('Expanded');

  const handleToggle = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  const SectionHeader = ({ icon: Icon, title, subtitle, iconBg, iconColor }) => (
    <div className="flex items-center gap-4 mb-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
        <Icon className={`w-6 h-6 ${iconColor}`} />
      </div>
      <div>
        <h2 className="text-[19px] font-bold text-slate-900">{title}</h2>
        <p className="text-[13px] font-medium text-slate-500">{subtitle}</p>
      </div>
    </div>
  );

  const LinkRow = ({ icon: Icon, title, subtitle, iconBg, iconColor, hideBorder }) => (
    <div className={`flex items-center justify-between py-4 ${!hideBorder ? 'border-b border-slate-100' : ''} group cursor-pointer hover:bg-slate-50 transition-colors px-6`}>
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${iconBg}`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        <div>
          <h3 className="text-[14.5px] font-bold text-slate-800">{title}</h3>
          <p className="text-[12.5px] font-medium text-slate-500 mt-0.5">{subtitle}</p>
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
    </div>
  );

  const ToggleRow = ({ icon: Icon, title, subtitle, iconBg, iconColor, checked, onChange, hideBorder }) => (
    <div className={`flex items-center justify-between py-4 ${!hideBorder ? 'border-b border-slate-100' : ''} px-6`}>
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${iconBg}`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        <div>
          <h3 className="text-[14.5px] font-bold text-slate-800">{title}</h3>
          <p className="text-[12.5px] font-medium text-slate-500 mt-0.5">{subtitle}</p>
        </div>
      </div>
      <button 
        onClick={onChange}
        className={`w-[42px] h-[24px] rounded-full p-1 transition-colors relative flex items-center ${checked ? 'bg-[#0a58ca]' : 'bg-slate-300'}`}
      >
        <div className={`w-[18px] h-[18px] bg-white rounded-full shadow-sm transition-transform duration-200 ${checked ? 'translate-x-[16px]' : 'translate-x-0'}`} />
      </button>
    </div>
  );

  return (
    <div className="max-w-[1000px] mx-auto pb-16 space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-1">Settings</h1>
        <p className="text-[14px] font-medium text-slate-500">Manage your account and portal preferences</p>
      </div>

      {/* Account Section */}
      <section>
        <SectionHeader 
          icon={User} 
          title="Account" 
          subtitle="Manage your account settings" 
          iconBg="bg-blue-50" 
          iconColor="text-blue-600" 
        />
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <LinkRow 
            icon={User} 
            title="Profile Settings" 
            subtitle="Update your personal information, email and phone number" 
            iconBg="bg-blue-50" 
            iconColor="text-blue-600" 
          />
          <LinkRow 
            icon={Lock} 
            title="Change Password" 
            subtitle="Update your account password" 
            iconBg="bg-emerald-50" 
            iconColor="text-emerald-600" 
          />
          <LinkRow 
            icon={Mail} 
            title="Email / Phone" 
            subtitle="Update your registered email address and phone number" 
            iconBg="bg-amber-50" 
            iconColor="text-amber-600" 
            hideBorder={true}
          />
        </div>
      </section>

      {/* Notifications Section */}
      <section>
        <SectionHeader 
          icon={Bell} 
          title="Notifications" 
          subtitle="Choose what notifications you want to receive" 
          iconBg="bg-purple-50" 
          iconColor="text-purple-600" 
        />
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <ToggleRow 
            icon={FileText} 
            title="Notice Board Notifications" 
            subtitle="Receive notifications for new notices and announcements" 
            iconBg="bg-blue-50" 
            iconColor="text-blue-600" 
            checked={notifications.noticeBoard}
            onChange={() => handleToggle('noticeBoard')}
          />
          <ToggleRow 
            icon={CalendarCheck} 
            title="Attendance Reminders" 
            subtitle="Receive reminders for attendance and absentees" 
            iconBg="bg-emerald-50" 
            iconColor="text-emerald-600" 
            checked={notifications.attendance}
            onChange={() => handleToggle('attendance')}
          />
          <ToggleRow 
            icon={BookOpen} 
            title="New Notes / Library Updates" 
            subtitle="Get notified when new notes or books are added" 
            iconBg="bg-amber-50" 
            iconColor="text-amber-600" 
            checked={notifications.notesLibrary}
            onChange={() => handleToggle('notesLibrary')}
          />
          <ToggleRow 
            icon={Megaphone} 
            title="School Announcements" 
            subtitle="Receive important school announcements and updates" 
            iconBg="bg-purple-50" 
            iconColor="text-purple-600" 
            checked={notifications.announcements}
            onChange={() => handleToggle('announcements')}
            hideBorder={true}
          />
        </div>
      </section>

      {/* Appearance Section */}
      <section>
        <SectionHeader 
          icon={Palette} 
          title="Appearance" 
          subtitle="Customize how the portal looks for you" 
          iconBg="bg-rose-50" 
          iconColor="text-rose-600" 
        />
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden px-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between py-6 border-b border-slate-100 gap-4">
            <div>
              <h3 className="text-[14.5px] font-bold text-slate-800">Theme</h3>
              <p className="text-[12.5px] font-medium text-slate-500 mt-0.5">Choose your preferred theme</p>
            </div>
            <div className="flex items-center gap-3">
              {['Light', 'Dark', 'System'].map(t => (
                <button 
                  key={t}
                  onClick={() => setTheme(t.toLowerCase())}
                  className={`flex items-center px-6 py-2 rounded-lg border text-[13.5px] font-bold transition-colors ${theme === t.toLowerCase() ? 'border-[#0a58ca] bg-blue-50 text-[#0a58ca]' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                >
                  <div className={`w-[14px] h-[14px] rounded-full border-[1.5px] mr-2.5 flex items-center justify-center ${theme === t.toLowerCase() ? 'border-[#0a58ca]' : 'border-slate-400'}`}>
                    {theme === t.toLowerCase() && <div className="w-[6px] h-[6px] rounded-full bg-[#0a58ca]" />}
                  </div>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between py-6 gap-4">
            <div>
              <h3 className="text-[14.5px] font-bold text-slate-800">Sidebar Behavior</h3>
              <p className="text-[12.5px] font-medium text-slate-500 mt-0.5">Choose how the sidebar should behave</p>
            </div>
            <div className="relative w-[180px]">
              <select 
                value={sidebarBehavior}
                onChange={(e) => setSidebarBehavior(e.target.value)}
                className="w-full border border-slate-200 rounded-lg p-2.5 text-[13.5px] font-semibold text-slate-700 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none appearance-none bg-white cursor-pointer"
              >
                 <option>Expanded</option>
                 <option>Collapsed</option>
                 <option>Auto</option>
              </select>
              <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
            </div>
          </div>
          
        </div>
      </section>

      {/* Security Section */}
      <section>
        <SectionHeader 
          icon={ShieldCheck} 
          title="Security" 
          subtitle="Manage your account security" 
          iconBg="bg-emerald-50" 
          iconColor="text-emerald-600" 
        />
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <LinkRow 
            icon={Lock} 
            title="Change Password" 
            subtitle="Update your account password regularly" 
            iconBg="bg-emerald-50" 
            iconColor="text-emerald-600" 
          />
          <LinkRow 
            icon={FileText} 
            title="Login Activity" 
            subtitle="View your recent login activity and sessions" 
            iconBg="bg-emerald-50" 
            iconColor="text-emerald-600" 
            hideBorder={true}
          />
        </div>
      </section>

      <div className="flex justify-center pt-4">
        <button 
          onClick={handleSave}
          className="bg-[#0a58ca] hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-lg flex items-center transition-colors shadow-sm text-[15px]"
        >
          <Save className="w-5 h-5 mr-2" />
          Save Changes
        </button>
      </div>

    </div>
  );
}
