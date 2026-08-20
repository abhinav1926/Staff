import React, { useState } from 'react';
import { Search, Plus, Eye, Download, UploadCloud, X, ChevronLeft, ChevronRight, FileText, MoreVertical } from 'lucide-react';
import { toast } from 'react-hot-toast';

const initialNotes = [
  {
    id: 1,
    title: 'Java Programming - OOP',
    type: 'PDF',
    color: 'bg-[#dc2626]', // red
    subject: 'Computer Science',
    classBadge: '10-A',
    uploadedBy: 'Mr. Sharma',
    date: '20 Aug 2026',
  },
  {
    id: 2,
    title: 'Data Structures - Arrays',
    type: 'PDF',
    color: 'bg-[#2563eb]', // blue
    subject: 'Computer Science',
    classBadge: '10-B',
    uploadedBy: 'Mrs. Gupta',
    date: '19 Aug 2026',
  },
  {
    id: 3,
    title: 'Photosynthesis in Plants',
    type: 'PPT',
    color: 'bg-[#f97316]', // orange
    subject: 'Science',
    classBadge: '9-A',
    uploadedBy: 'Mr. Verma',
    date: '18 Aug 2026',
  },
  {
    id: 4,
    title: 'Grammar - Tenses',
    type: 'DOC',
    color: 'bg-[#2563eb]', // blue
    subject: 'English',
    classBadge: '8-A',
    uploadedBy: 'Ms. Riya',
    date: '17 Aug 2026',
  },
  {
    id: 5,
    title: 'Quadratic Equations - Important Questions',
    type: 'PDF',
    color: 'bg-[#dc2626]', // red
    subject: 'Mathematics',
    classBadge: '10-A, 10-B',
    uploadedBy: 'Mr. Sharma',
    date: '16 Aug 2026',
  }
];

export default function Notes() {
  const [notes, setNotes] = useState(initialNotes);
  const [activeTab, setActiveTab] = useState('All Notes');
  const [isUploading, setIsUploading] = useState(true);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('All Classes');
  const [subjectFilter, setSubjectFilter] = useState('All Subjects');
  const [typeFilter, setTypeFilter] = useState('All Types');

  // Form State
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('');
  const [newForClassType, setNewForClassType] = useState('Class');
  const [newSpecificClass, setNewSpecificClass] = useState('');
  const [newSpecificSection, setNewSpecificSection] = useState('');
  const [selectedClasses, setSelectedClasses] = useState([]);
  const [newDescription, setNewDescription] = useState('');

  const filteredNotes = notes.filter(n => {
    const matchesTab = activeTab === 'All Notes' || (activeTab === 'My Notes' && n.uploadedBy === 'Mr. Sharma');
    const matchesSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = classFilter === 'All Classes' || n.classBadge.includes(classFilter.replace('Class ', ''));
    const matchesSubject = subjectFilter === 'All Subjects' || n.subject === subjectFilter;
    const matchesType = typeFilter === 'All Types' || n.type === typeFilter;
    
    return matchesTab && matchesSearch && matchesClass && matchesSubject && matchesType;
  });

  const handleAddClass = () => {
    if (newSpecificClass && newSpecificSection) {
      const classStr = `${newSpecificClass}-${newSpecificSection}`;
      if (!selectedClasses.includes(classStr)) {
        setSelectedClasses([...selectedClasses, classStr]);
        setNewSpecificClass('');
        setNewSpecificSection('');
      } else {
        toast.error('This class and section is already added');
      }
    } else {
      toast.error('Please select both Class and Section before adding');
    }
  };

  const handleUpload = () => {
    const finalClasses = [...selectedClasses];
    if (newSpecificClass && newSpecificSection) {
      const classStr = `${newSpecificClass}-${newSpecificSection}`;
      if (!finalClasses.includes(classStr)) {
        finalClasses.push(classStr);
      }
    }

    if (!newTitle || !newSubject || finalClasses.length === 0) {
      toast.error('Please fill all required fields (including class)');
      return;
    }

    const newNote = {
      id: notes.length + 1,
      title: newTitle,
      type: 'PDF',
      color: 'bg-[#dc2626]',
      subject: newSubject,
      classBadge: finalClasses.join(', '),
      uploadedBy: 'Mr. Sharma',
      date: '20 Aug 2026',
    };

    setNotes([newNote, ...notes]);
    toast.success('Notes uploaded successfully!');
    
    setNewTitle('');
    setNewSubject('');
    setNewSpecificClass('');
    setNewSpecificSection('');
    setSelectedClasses([]);
    setNewDescription('');
    setIsUploading(false);
  };

  return (
    <div className="max-w-[1500px] mx-auto pb-12">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center">
          <FileText className="w-8 h-8 mr-3 text-slate-800" strokeWidth={2.5} />
          Notes
        </h1>
        <button 
          onClick={() => setIsUploading(true)}
          className="bg-[#0a58ca] hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg flex items-center transition-colors shadow-sm text-[15px]"
        >
          <Plus className="w-5 h-5 mr-2" />
          Upload Notes
        </button>
      </div>

      <div className="flex gap-8 items-start">
        {/* Left Column (Main Content) */}
        <div className={`flex-1 transition-all ${isUploading ? 'max-w-4xl' : ''}`}>
          
          {/* Filters Bar */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex gap-5 shadow-sm items-end">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search notes..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] focus:ring-2 focus:ring-blue-600 outline-none transition-all"
              />
            </div>
            
            <div className="w-48">
              <label className="block text-[13px] font-semibold text-slate-600 mb-1.5 ml-1">Class</label>
              <div className="relative">
                <select 
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value)}
                  className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] appearance-none focus:ring-2 focus:ring-blue-600 outline-none cursor-pointer"
                >
                  <option>All Classes</option>
                  {[...Array(12)].map((_, i) => <option key={i+1} value={`Class ${i+1}`}>Class {i+1}</option>)}
                </select>
                <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
              </div>
            </div>

            <div className="w-48">
              <label className="block text-[13px] font-semibold text-slate-600 mb-1.5 ml-1">Subject</label>
              <div className="relative">
                <select 
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value)}
                  className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] appearance-none focus:ring-2 focus:ring-blue-600 outline-none cursor-pointer"
                >
                  <option>All Subjects</option>
                  {['Computer Science', 'Science', 'English', 'Mathematics', 'Physics', 'History'].map(s => <option key={s}>{s}</option>)}
                </select>
                <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
              </div>
            </div>

            <div className="w-48">
              <label className="block text-[13px] font-semibold text-slate-600 mb-1.5 ml-1">Type</label>
              <div className="relative">
                <select 
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] appearance-none focus:ring-2 focus:ring-blue-600 outline-none cursor-pointer"
                >
                  <option>All Types</option>
                  {['PDF', 'PPT', 'DOC'].map(s => <option key={s}>{s}</option>)}
                </select>
                <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-slate-200 mb-6 bg-white rounded-t-xl px-2 shadow-sm">
            {['All Notes', 'My Notes', 'Recent'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-4 text-[15px] font-bold border-b-[3px] transition-colors ${activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-600 hover:text-slate-800'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Notes List */}
          <div className="space-y-4">
            {filteredNotes.map((note) => (
              <div key={note.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
                
                <div className="flex items-center gap-5">
                  {/* File Icon */}
                  <div className={`w-[48px] h-[58px] rounded-lg flex flex-col items-center justify-center text-white relative shrink-0 ${note.color}`}>
                    <div className="absolute top-0 right-0 border-t-8 border-r-8 border-t-transparent border-r-white w-4 h-4 opacity-70" />
                    <span className="font-bold text-[13px] mt-1">{note.type}</span>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-[17px] font-bold text-slate-900 mb-2">{note.title}</h3>
                    <div className="flex items-center gap-3 mb-2.5">
                      <span className="inline-flex px-2.5 py-0.5 rounded text-[12px] font-semibold bg-[#e8f0fe] text-[#1a73e8]">
                        Subject: {note.subject}
                      </span>
                      <span className="inline-flex px-2.5 py-0.5 rounded text-[12px] font-semibold bg-[#e6f4ea] text-[#1e8e3e]">
                        Class: {note.classBadge}
                      </span>
                    </div>
                    <div className="text-[13px] font-medium text-slate-500">
                      Uploaded by: <span className="text-slate-700">{note.uploadedBy}</span> <span className="mx-1">•</span> {note.date}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col items-end gap-3 h-full justify-between">
                  <button className="text-slate-400 hover:text-slate-600 p-1">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                  <div className="flex gap-3">
                    <button className="flex items-center text-[#0a58ca] border border-[#0a58ca]/30 rounded-md px-4 py-1.5 hover:bg-blue-50 transition-colors text-[14px] font-semibold">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </button>
                    <button className="flex items-center text-[#18933b] border border-[#18933b]/30 rounded-md px-4 py-1.5 hover:bg-green-50 transition-colors text-[14px] font-semibold">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="px-2 py-6 flex justify-between items-center text-sm font-medium text-slate-600">
            <div>Showing 1 to {filteredNotes.length} of 25 notes</div>
            <div className="flex items-center gap-1.5">
              <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 bg-white hover:bg-slate-50">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded bg-[#0a58ca] text-white font-bold">1</button>
              <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 bg-white hover:bg-slate-50 font-medium text-slate-700">2</button>
              <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 bg-white hover:bg-slate-50 font-medium text-slate-700">3</button>
              <span className="px-1 text-slate-400">...</span>
              <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 bg-white hover:bg-slate-50 font-medium text-slate-700">5</button>
              <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 bg-white hover:bg-slate-50">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column (Form Panel) */}
        {isUploading && (
          <div className="w-[440px] shrink-0 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col sticky top-6">
            <div className="flex justify-between items-center px-6 py-5 border-b border-slate-200">
               <h2 className="text-[19px] font-bold text-slate-900">Upload New Notes</h2>
               <button onClick={() => setIsUploading(false)} className="text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-100 transition-colors">
                 <X className="w-5 h-5" />
               </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div>
                <label className="block text-[14px] font-bold text-slate-800 mb-2">
                  Notes Title <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  placeholder="Enter notes title" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-3 text-[14px] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all" 
                />
              </div>

              <div>
                <label className="block text-[14px] font-bold text-slate-800 mb-2">
                  Subject <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select 
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-3 text-[14px] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none appearance-none bg-white font-medium text-slate-700"
                  >
                     <option value="">Select Subject</option>
                     {['Computer Science', 'Science', 'English', 'Mathematics', 'Physics', 'History'].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <div className="pointer-events-none absolute right-4 top-[18px] text-slate-400 text-xs">▼</div>
                </div>
              </div>

              <div>
                <label className="block text-[14px] font-bold text-slate-800 mb-3">
                  For Class <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-6 mb-4">
                  <label className="flex items-center cursor-pointer group">
                    <div className="w-[18px] h-[18px] rounded-full border-[2px] flex items-center justify-center mr-2.5 transition-colors border-[#0a58ca]">
                       <div className="w-[8px] h-[8px] rounded-full bg-[#0a58ca]" />
                    </div>
                    <input 
                      type="radio" 
                      name="newForClassType" 
                      value="Class"
                      checked={true}
                      readOnly
                      className="hidden"
                    />
                    <span className="text-[14px] font-bold text-slate-800">Class</span>
                  </label>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-[13px] text-slate-800 mb-1.5 font-bold">Select Class <span className="text-red-500">*</span></label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <select 
                          value={newSpecificClass}
                          onChange={(e) => setNewSpecificClass(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg p-3 text-[14px] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none appearance-none font-medium text-slate-700"
                        >
                           <option value="">Select Class</option>
                           {[...Array(12)].map((_, i) => <option key={i+1} value={i+1}>{i+1}</option>)}
                        </select>
                        <div className="pointer-events-none absolute right-4 top-[18px] text-slate-400 text-xs">▼</div>
                      </div>
                      <button 
                        onClick={handleAddClass}
                        className="w-[46px] h-[46px] shrink-0 border border-blue-200 text-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-50 transition-colors"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="relative">
                    <label className="block text-[13px] text-slate-800 mb-1.5 font-bold">Select Section <span className="text-red-500">*</span></label>
                    <select 
                      value={newSpecificSection}
                      onChange={(e) => setNewSpecificSection(e.target.value)}
                      className="w-full border border-slate-300 rounded-lg p-3 text-[14px] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none appearance-none font-medium text-slate-700"
                    >
                       <option value="">Select Section</option>
                       {['A', 'B', 'C', 'D'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <div className="pointer-events-none absolute right-4 top-[18px] text-slate-400 text-xs">▼</div>
                  </div>
                  
                  <div className="text-[12px] text-blue-600 font-semibold flex items-center">
                    <span className="w-4 h-4 rounded-full border border-blue-600 inline-flex items-center justify-center mr-1.5 text-[10px]">i</span>
                    Click + to add multiple classes
                  </div>

                  {selectedClasses.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedClasses.map(cls => (
                        <span key={cls} className="inline-flex items-center px-2.5 py-1 rounded-md text-[12px] font-bold bg-[#e6f4ea] text-[#1e8e3e]">
                          Class: {cls}
                          <button onClick={() => setSelectedClasses(selectedClasses.filter(c => c !== cls))} className="ml-1.5 text-[#1e8e3e] hover:text-red-600 focus:outline-none">
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[14px] font-bold text-slate-800 mb-2">
                  Upload File <span className="text-red-500">*</span>
                </label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center bg-[#f8f9fa] hover:bg-slate-50 cursor-pointer transition-colors group">
                  <UploadCloud className="w-8 h-8 text-[#0a58ca] mb-3 group-hover:scale-110 transition-transform" />
                  <p className="text-[14px] text-slate-700 font-bold text-center mb-2">Drag & drop your file here</p>
                  <p className="text-[12px] text-slate-500 text-center mb-3">or</p>
                  <button className="bg-[#0a58ca] text-white text-[13px] font-bold py-2 px-5 rounded-md mb-3">
                    Browse File
                  </button>
                  <p className="text-[12px] text-slate-500 font-medium">PDF, DOCX, PPTX (Max. 20MB)</p>
                </div>
              </div>

              <div>
                <label className="block text-[14px] font-bold text-slate-800 mb-2">Description <span className="text-slate-500 font-normal">(Optional)</span></label>
                <textarea 
                  rows={3} 
                  placeholder="Enter short description about this notes..." 
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-3 text-[14px] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none resize-none transition-all"
                ></textarea>
              </div>
            </div>

            <div className="px-6 py-5 border-t border-slate-200 flex justify-end gap-3 rounded-b-xl bg-white">
              <button 
                onClick={() => setIsUploading(false)} 
                className="px-6 py-2.5 border border-slate-300 rounded-lg text-[14px] font-bold text-slate-700 bg-white hover:bg-slate-50 hover:text-slate-900 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleUpload}
                className="px-6 py-2.5 bg-[#0a58ca] hover:bg-blue-700 text-white rounded-lg text-[14px] font-bold transition-colors shadow-sm"
              >
                Upload Notes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
