import React, { useState } from 'react';
import { Megaphone, BookOpen, Bell, Pin, MoreVertical, Paperclip, X, Plus, Calendar as CalendarIcon } from 'lucide-react';
import { toast } from 'react-hot-toast';

const initialNotices = [
  {
    id: 1,
    title: 'Annual Sports Day',
    type: 'Whole School',
    date: '25 Aug 2026',
    author: 'Admin',
    description: 'All students are informed that the Annual Sports Day will be held on 25 August 2026. All students should report by 8:00 AM in the school ground.',
    icon: 'megaphone',
    hasAttachment: true,
    pinned: true,
  },
  {
    id: 2,
    title: 'Mathematics Test',
    type: 'Class: 10-A',
    date: '22 Aug 2026',
    author: 'Mr. Sharma',
    description: 'Mathematics test will be conducted on Chapter 1-4. All students of Class 10-A must prepare well.',
    icon: 'book',
    hasAttachment: false,
    pinned: true,
  },
  {
    id: 3,
    title: 'Parent-Teacher Meeting',
    type: 'Whole School',
    date: '28 Aug 2026',
    author: 'Admin',
    description: 'Parent-Teacher Meeting will be held on 28 August 2026 from 10:00 AM to 1:00 PM.',
    icon: 'bell',
    hasAttachment: false,
    pinned: true,
  }
];

export default function Notice() {
  const [notices, setNotices] = useState(initialNotices);
  const [activeTab, setActiveTab] = useState('All Notices');
  const [isCreating, setIsCreating] = useState(true); // Default to true as shown in screenshot

  const [noticeFor, setNoticeFor] = useState('Whole School');
  const [newTitle, setNewTitle] = useState('');
  const [newClass, setNewClass] = useState('');
  const [newSection, setNewSection] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const handlePublish = () => {
    if (!newTitle || !newDescription) {
      toast.error('Please fill in the required fields.');
      return;
    }

    let type = noticeFor;
    if (noticeFor === 'Specific Class') {
       if (!newClass || !newSection) {
         toast.error('Please select class and section.');
         return;
       }
       type = `Class: ${newClass}-${newSection}`;
    }

    const newNotice = {
      id: notices.length + 1,
      title: newTitle,
      type: type,
      date: '20 Aug 2026',
      author: 'Mr. Sharma',
      description: newDescription,
      icon: noticeFor === 'Whole School' ? 'megaphone' : (noticeFor === 'Teachers Only' ? 'bell' : 'book'),
      hasAttachment: false,
      pinned: false
    };

    setNotices([newNotice, ...notices]);
    
    setNewTitle('');
    setNewDescription('');
    setNewClass('');
    setNewSection('');
    setNoticeFor('Whole School');
    
    toast.success("Notice published successfully!");
    setIsCreating(false);
  };

  const filteredNotices = notices.filter(n => {
    if (activeTab === 'All Notices') return true;
    if (activeTab === 'School-wide') return n.type === 'Whole School';
    if (activeTab === 'Class Notices') return n.type.includes('Class');
    return true;
  });

  const getIcon = (type) => {
    switch (type) {
      case 'megaphone': return <Megaphone className="w-6 h-6" />;
      case 'book': return <BookOpen className="w-6 h-6" />;
      case 'bell': return <Bell className="w-6 h-6" />;
      default: return <Bell className="w-6 h-6" />;
    }
  };

  const getIconStyles = (type) => {
    switch (type) {
      case 'megaphone': return 'bg-blue-100 text-blue-600';
      case 'book': return 'bg-green-100 text-green-600';
      case 'bell': return 'bg-[#fef0c7] text-[#d97706]';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto pb-12">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Notice Board</h1>
        
        {/* We center the button somewhat as seen in the image, but putting it on the right or middle-right is standard */}
        <button 
          onClick={() => setIsCreating(true)}
          className="bg-[#0a58ca] hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-lg flex items-center transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Notice
        </button>
      </div>

      <div className="flex gap-8 items-start">
        {/* Left Column (List) */}
        <div className={`flex-1 transition-all ${isCreating ? 'max-w-3xl' : ''}`}>
           {/* Tabs */}
           <div className="flex border-b border-slate-200 mb-6">
             {['All Notices', 'School-wide', 'Class Notices'].map(tab => (
               <button 
                 key={tab}
                 onClick={() => setActiveTab(tab)}
                 className={`px-6 py-4 text-[15px] font-semibold border-b-2 transition-colors ${activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
               >
                 {tab}
               </button>
             ))}
           </div>

           {/* Notice Cards */}
           <div className="space-y-5">
              {filteredNotices.map(notice => (
                <div key={notice.id} className="bg-white rounded-2xl border border-slate-200 p-6 flex gap-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow">
                  {/* Icon */}
                  <div className={`w-[52px] h-[52px] rounded-full flex items-center justify-center shrink-0 ${getIconStyles(notice.icon)}`}>
                     {getIcon(notice.icon)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-[19px] font-bold text-slate-900 leading-tight">{notice.title}</h3>
                      
                      {/* Actions */}
                      <div className="flex items-center gap-2 -mt-1 -mr-2">
                         {notice.pinned && <Pin className="w-5 h-5 text-[#18933b] fill-[#18933b]" />}
                         <button className="text-slate-400 hover:text-slate-600 p-1">
                           <MoreVertical className="w-5 h-5" />
                         </button>
                      </div>
                    </div>

                    {/* Badge */}
                    <div className="mb-3.5">
                      <span className={`inline-flex px-3 py-1 rounded-md text-[13px] font-medium 
                        ${notice.type.includes('Class') ? 'bg-[#e6f4ea] text-[#1e8e3e]' : 'bg-[#e8f0fe] text-[#1a73e8]'}`}
                      >
                        {notice.type}
                      </span>
                    </div>

                    {/* Date & Author */}
                    <div className="flex items-center text-[13px] text-slate-500 mb-4 font-medium">
                       <CalendarIcon className="w-4 h-4 mr-1.5" />
                       <span>{notice.date}</span>
                       <span className="mx-3 text-slate-300">|</span>
                       <span>By {notice.author}</span>
                    </div>
                    
                    <p className="text-[15px] text-slate-700 leading-relaxed mb-4 pr-4">
                      {notice.description}
                    </p>

                    {notice.hasAttachment && (
                      <button className="flex items-center text-[#1a73e8] text-[14px] font-medium hover:underline">
                        <Paperclip className="w-4 h-4 mr-1.5" />
                        View Attachment (1)
                      </button>
                    )}
                  </div>
                </div>
              ))}
           </div>
        </div>

        {/* Right Column (Form Panel) */}
        {isCreating && (
          <div className="w-[480px] shrink-0 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col sticky top-6">
            {/* Form Header */}
            <div className="flex justify-between items-center px-7 py-5 border-b border-slate-200">
               <h2 className="text-xl font-bold text-slate-900">Create New Notice</h2>
               <button onClick={() => setIsCreating(false)} className="text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-100 transition-colors">
                 <X className="w-5 h-5" />
               </button>
            </div>

            {/* Form Body */}
            <div className="p-7 overflow-y-auto space-y-6">
              <div>
                <label className="block text-[14px] font-semibold text-slate-800 mb-2">
                  Notice Title <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  placeholder="Enter notice title" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-3 text-[14px] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all" 
                />
              </div>

              <div>
                <label className="block text-[14px] font-semibold text-slate-800 mb-3">
                  Notice For <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-5">
                  {['Whole School', 'Specific Class', 'Teachers Only'].map(option => (
                     <label key={option} className="flex items-center cursor-pointer group">
                       <div className={`w-[18px] h-[18px] rounded-full border-[2px] flex items-center justify-center mr-2.5 transition-colors ${noticeFor === option ? 'border-[#0a58ca]' : 'border-slate-300 group-hover:border-slate-400'}`}>
                          {noticeFor === option && <div className="w-[8px] h-[8px] rounded-full bg-[#0a58ca]" />}
                       </div>
                       <input 
                         type="radio" 
                         name="noticeFor" 
                         value={option}
                         checked={noticeFor === option}
                         onChange={(e) => setNoticeFor(e.target.value)}
                         className="hidden"
                       />
                       <span className="text-[14px] font-medium text-slate-700">{option}</span>
                     </label>
                  ))}
                </div>
              </div>

              {noticeFor === 'Specific Class' && (
                <div>
                  <label className="block text-[14px] font-semibold text-slate-800 mb-3">If Specific Class</label>
                  <div className="flex gap-4">
                    <div className="flex-1 relative">
                      <label className="block text-[13px] text-slate-500 mb-1.5 font-medium">Class</label>
                      <select 
                        value={newClass}
                        onChange={(e) => setNewClass(e.target.value)}
                        className="w-full border border-slate-300 rounded-lg p-3 text-[14px] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none appearance-none bg-white"
                      >
                         <option value="">Select Class</option>
                         {[...Array(12)].map((_, i) => <option key={i+1} value={i+1}>{i+1}</option>)}
                      </select>
                      <div className="pointer-events-none absolute right-4 top-[38px] text-slate-400 text-xs">▼</div>
                    </div>
                    <div className="flex-1 relative">
                      <label className="block text-[13px] text-slate-500 mb-1.5 font-medium">Section</label>
                      <select 
                        value={newSection}
                        onChange={(e) => setNewSection(e.target.value)}
                        className="w-full border border-slate-300 rounded-lg p-3 text-[14px] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none appearance-none bg-white"
                      >
                         <option value="">Select Section</option>
                         {['A', 'B', 'C', 'D'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <div className="pointer-events-none absolute right-4 top-[38px] text-slate-400 text-xs">▼</div>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[14px] font-semibold text-slate-800 mb-2">
                  Notice Description <span className="text-red-500">*</span>
                </label>
                <textarea 
                  rows={4} 
                  placeholder="Enter notice details..." 
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-3 text-[14px] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none resize-none transition-all"
                ></textarea>
              </div>

              <div>
                <label className="block text-[14px] font-semibold text-slate-800 mb-2">Attachment <span className="text-slate-400 font-normal">(Optional)</span></label>
                <button type="button" className="flex items-center text-[#0a58ca] border border-slate-300 bg-white rounded-lg px-5 py-2.5 hover:bg-slate-50 text-[14px] font-semibold transition-colors">
                  <Paperclip className="w-4 h-4 mr-2" />
                  Add File
                </button>
              </div>

              <div>
                <label className="block text-[14px] font-semibold text-slate-800 mb-2">
                  Publish Date <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <CalendarIcon className="w-[18px] h-[18px] absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input type="text" readOnly value="20 Aug 2026" className="w-[180px] border border-slate-300 rounded-lg py-2.5 pl-10 pr-3 text-[14px] font-medium text-slate-700 focus:ring-2 focus:ring-blue-600 outline-none bg-white cursor-default" />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-7 py-5 border-t border-slate-200 flex justify-end gap-3 rounded-b-2xl">
              <button 
                onClick={() => setIsCreating(false)} 
                className="px-6 py-2.5 border border-slate-300 rounded-lg text-[14px] font-semibold text-slate-700 bg-white hover:bg-slate-50 hover:text-slate-900 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handlePublish}
                className="px-6 py-2.5 bg-[#0a58ca] hover:bg-blue-700 text-white rounded-lg text-[14px] font-semibold transition-colors shadow-sm"
              >
                Publish Notice
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
