import React, { useState } from 'react';
import { Search, Plus, Eye, Download, UploadCloud, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'react-hot-toast';

const initialBooks = [
  {
    id: 1,
    title: 'Wings of Fire',
    author: 'A.P.J. Abdul Kalam',
    subject: 'Biography',
    forClass: 'All Classes',
    uploadedBy: 'Mr. Sharma',
    date: '20 Aug 2026',
    coverColor: 'bg-[#0f172a]'
  },
  {
    id: 2,
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    subject: 'Fiction',
    forClass: 'All Classes',
    uploadedBy: 'Mr. Sharma',
    date: '18 Aug 2026',
    coverColor: 'bg-[#ea580c]'
  },
  {
    id: 3,
    title: 'NCERT Mathematics Class 10',
    author: 'NCERT',
    subject: 'Mathematics',
    forClass: 'Class 10',
    uploadedBy: 'Mr. Sharma',
    date: '16 Aug 2026',
    coverColor: 'bg-[#047857]'
  },
  {
    id: 4,
    title: 'Science Textbook Class 9',
    author: 'NCERT',
    subject: 'Science',
    forClass: 'Class 9',
    uploadedBy: 'Mr. Sharma',
    date: '15 Aug 2026',
    coverColor: 'bg-[#7c3aed]'
  },
  {
    id: 5,
    title: 'English Grammar',
    author: 'Wren & Martin',
    subject: 'English',
    forClass: 'Class 6 - 8',
    uploadedBy: 'Mr. Sharma',
    date: '14 Aug 2026',
    coverColor: 'bg-[#1e3a8a]'
  }
];

export default function Library() {
  const [books, setBooks] = useState(initialBooks);
  const [activeTab, setActiveTab] = useState('All Books');
  const [isUploading, setIsUploading] = useState(true);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('All Classes');
  const [subjectFilter, setSubjectFilter] = useState('All Subjects');

  // Form State
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newSubject, setNewSubject] = useState('');
  const [newForClassType, setNewForClassType] = useState('All Classes');
  const [newSpecificClass, setNewSpecificClass] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const filteredBooks = books.filter(b => {
    const matchesTab = activeTab === 'All Books' || b.uploadedBy === 'Mr. Sharma';
    const matchesSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = classFilter === 'All Classes' || b.forClass.includes(classFilter);
    const matchesSubject = subjectFilter === 'All Subjects' || b.subject === subjectFilter;
    
    return matchesTab && matchesSearch && matchesClass && matchesSubject;
  });

  const getBadgeStyle = (forClass) => {
    if (forClass === 'All Classes') return 'bg-[#e8f0fe] text-[#1a73e8]';
    if (forClass === 'Class 10') return 'bg-[#e6f4ea] text-[#1e8e3e]';
    if (forClass === 'Class 9') return 'bg-[#f3e8fd] text-[#9333ea]';
    if (forClass.includes('6 - 8')) return 'bg-[#fef0c7] text-[#d97706]';
    return 'bg-slate-100 text-slate-700';
  };

  const handleUpload = () => {
    if (!newTitle || !newAuthor || !newSubject) {
      toast.error('Please fill all required fields');
      return;
    }

    if (newForClassType === 'Select Class' && !newSpecificClass) {
      toast.error('Please select a class');
      return;
    }

    const newBook = {
      id: books.length + 1,
      title: newTitle,
      author: newAuthor,
      subject: newSubject,
      forClass: newForClassType === 'All Classes' ? 'All Classes' : `Class ${newSpecificClass}`,
      uploadedBy: 'Mr. Sharma',
      date: '20 Aug 2026',
      coverColor: 'bg-[#0a58ca]'
    };

    setBooks([newBook, ...books]);
    toast.success('Book uploaded successfully!');
    
    setNewTitle('');
    setNewAuthor('');
    setNewSubject('');
    setNewForClassType('All Classes');
    setNewSpecificClass('');
    setNewDescription('');
    setIsUploading(false);
  };

  return (
    <div className="max-w-[1500px] mx-auto pb-12">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Library</h1>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 mb-6">
        {['All Books', 'My Uploaded Books'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-4 text-[15px] font-semibold border-b-2 transition-colors ${activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-600 hover:text-slate-800'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex gap-8 items-start">
        {/* Left Column (Main Content) */}
        <div className={`flex-1 transition-all ${isUploading ? 'max-w-4xl' : ''}`}>
          
          {/* Filters Bar */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex gap-4 shadow-sm items-end">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search books by title or author" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#f8f9fa] border border-slate-200 rounded-lg text-[14px] focus:ring-2 focus:ring-blue-600 outline-none transition-all"
              />
            </div>
            <div className="w-48">
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 ml-1">Class</label>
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
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 ml-1">Subject</label>
              <div className="relative">
                <select 
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value)}
                  className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] appearance-none focus:ring-2 focus:ring-blue-600 outline-none cursor-pointer"
                >
                  <option>All Subjects</option>
                  {['Biography', 'Fiction', 'Mathematics', 'Science', 'English', 'History'].map(s => <option key={s}>{s}</option>)}
                </select>
                <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
              </div>
            </div>
          </div>

          {/* Book List Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="flex justify-between items-center p-6 border-b border-slate-200">
              <h2 className="text-[19px] font-bold text-slate-900">Book List</h2>
              <button 
                onClick={() => setIsUploading(true)}
                className="bg-[#0a58ca] hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg flex items-center transition-colors text-[14px] shadow-sm"
              >
                <Plus className="w-4 h-4 mr-2" />
                Upload New Book
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead className="border-b border-slate-200 text-slate-700 font-bold text-[14px]">
                  <tr>
                    <th className="px-6 py-4 border-r border-slate-200">Book Title</th>
                    <th className="px-6 py-4 border-r border-slate-200">Author</th>
                    <th className="px-6 py-4 border-r border-slate-200">Subject</th>
                    <th className="px-6 py-4 border-r border-slate-200">For Class</th>
                    <th className="px-6 py-4 border-r border-slate-200">Uploaded By</th>
                    <th className="px-6 py-4 border-r border-slate-200">Date</th>
                    <th className="px-6 py-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredBooks.map((book) => (
                    <tr key={book.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-5 border-r border-slate-200">
                        <div className="flex items-center gap-4">
                          <div className={`w-11 h-14 rounded overflow-hidden flex items-center justify-center text-[8px] text-white text-center p-1 font-bold shadow-sm shrink-0 ${book.coverColor}`}>
                            {book.title}
                          </div>
                          <span className="font-bold text-slate-900 text-[14px]">{book.title}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 font-medium text-slate-700 text-[14px] border-r border-slate-200">{book.author}</td>
                      <td className="px-6 py-5 font-medium text-slate-700 text-[14px] border-r border-slate-200">{book.subject}</td>
                      <td className="px-6 py-5 border-r border-slate-200">
                        <span className={`inline-flex px-3 py-1 rounded-md text-[13px] font-semibold ${getBadgeStyle(book.forClass)}`}>
                          {book.forClass}
                        </span>
                      </td>
                      <td className="px-6 py-5 font-medium text-slate-700 text-[14px] border-r border-slate-200">{book.uploadedBy}</td>
                      <td className="px-6 py-5 font-medium text-slate-700 text-[14px] border-r border-slate-200 whitespace-nowrap">{book.date}</td>
                      <td className="px-6 py-5 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button className="p-1.5 text-blue-600 border border-slate-200 rounded hover:bg-blue-50 transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-1.5 text-blue-600 border border-slate-200 rounded hover:bg-blue-50 transition-colors">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 flex justify-between items-center text-sm font-medium text-slate-600 border-t border-slate-200 bg-white">
              <div>Showing 1 to {filteredBooks.length} of 25 books</div>
              <div className="flex items-center gap-1.5">
                <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-[#0a58ca] text-white font-bold">1</button>
                <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50 font-medium text-slate-700">2</button>
                <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50 font-medium text-slate-700">3</button>
                <span className="px-1 text-slate-400">...</span>
                <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50 font-medium text-slate-700">5</button>
                <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Form Panel) */}
        {isUploading && (
          <div className="w-[420px] shrink-0 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col sticky top-6">
            <div className="flex justify-between items-center px-6 py-5 border-b border-slate-200">
               <h2 className="text-[19px] font-bold text-slate-900">Upload New Book</h2>
               <button onClick={() => setIsUploading(false)} className="text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-100 transition-colors">
                 <X className="w-5 h-5" />
               </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <label className="block text-[14px] font-semibold text-slate-800 mb-2">
                  Book Title <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  placeholder="Enter book title" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-3 text-[14px] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all" 
                />
              </div>

              <div>
                <label className="block text-[14px] font-semibold text-slate-800 mb-2">
                  Author <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  placeholder="Enter author name" 
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-3 text-[14px] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all" 
                />
              </div>

              <div>
                <label className="block text-[14px] font-semibold text-slate-800 mb-2">
                  Subject <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select 
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-3 text-[14px] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none appearance-none bg-white"
                  >
                     <option value="">Select subject</option>
                     {['Biography', 'Fiction', 'Mathematics', 'Science', 'English', 'History', 'Physics', 'Chemistry'].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <div className="pointer-events-none absolute right-4 top-[18px] text-slate-400 text-xs">▼</div>
                </div>
              </div>

              <div>
                <label className="block text-[14px] font-semibold text-slate-800 mb-3">
                  For Class <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-6 mb-4">
                  {['All Classes', 'Select Class'].map(option => (
                     <label key={option} className="flex items-center cursor-pointer group">
                       <div className={`w-[18px] h-[18px] rounded-full border-[2px] flex items-center justify-center mr-2.5 transition-colors ${newForClassType === option ? 'border-[#0a58ca]' : 'border-slate-300 group-hover:border-slate-400'}`}>
                          {newForClassType === option && <div className="w-[8px] h-[8px] rounded-full bg-[#0a58ca]" />}
                       </div>
                       <input 
                         type="radio" 
                         name="newForClassType" 
                         value={option}
                         checked={newForClassType === option}
                         onChange={(e) => setNewForClassType(e.target.value)}
                         className="hidden"
                       />
                       <span className="text-[14px] font-medium text-slate-700">{option}</span>
                     </label>
                  ))}
                </div>
                
                <div className="relative">
                  <label className="block text-[13px] text-slate-400 mb-1.5 font-medium">Select Class</label>
                  <select 
                    value={newSpecificClass}
                    onChange={(e) => setNewSpecificClass(e.target.value)}
                    disabled={newForClassType === 'All Classes'}
                    className="w-full border border-slate-300 rounded-lg p-3 text-[14px] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none appearance-none disabled:bg-slate-50 disabled:text-slate-400"
                  >
                     <option value="">Select class</option>
                     {[...Array(12)].map((_, i) => <option key={i+1} value={i+1}>Class {i+1}</option>)}
                  </select>
                  <div className={`pointer-events-none absolute right-4 top-[38px] text-xs ${newForClassType === 'All Classes' ? 'text-slate-300' : 'text-slate-400'}`}>▼</div>
                </div>
              </div>

              <div>
                <label className="block text-[14px] font-semibold text-slate-800 mb-2">
                  Upload Book (PDF) <span className="text-red-500">*</span>
                </label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center bg-[#f8f9fa] hover:bg-slate-50 cursor-pointer transition-colors group">
                  <UploadCloud className="w-8 h-8 text-[#0a58ca] mb-3 group-hover:scale-110 transition-transform" />
                  <p className="text-[14px] text-slate-700 font-medium text-center">Click to upload <span className="font-normal text-slate-500">or drag and drop</span></p>
                  <p className="text-[13px] text-slate-500 mt-1">PDF only (Max. 50MB)</p>
                </div>
              </div>

              <div>
                <label className="block text-[14px] font-semibold text-slate-800 mb-2">Description <span className="text-slate-400 font-normal">(Optional)</span></label>
                <textarea 
                  rows={4} 
                  placeholder="Enter book description" 
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-3 text-[14px] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none resize-none transition-all"
                ></textarea>
              </div>
            </div>

            <div className="px-6 py-5 border-t border-slate-200 flex justify-end gap-3 rounded-b-xl bg-white">
              <button 
                onClick={() => setIsUploading(false)} 
                className="px-6 py-2.5 border border-slate-300 rounded-lg text-[14px] font-semibold text-slate-700 bg-white hover:bg-slate-50 hover:text-slate-900 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleUpload}
                className="px-6 py-2.5 bg-[#0a58ca] hover:bg-blue-700 text-white rounded-lg text-[14px] font-semibold transition-colors shadow-sm"
              >
                Upload Book
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
