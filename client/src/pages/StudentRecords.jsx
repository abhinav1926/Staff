import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Eye, Filter, X, Phone, User, Users, Home, GraduationCap, Calendar, Download, ClipboardCheck, Award, Star } from 'lucide-react';
import { getStudentsForClassAndSection } from '../data/students';

export default function StudentRecords() {
  const navigate = useNavigate();
  const [selectedClass, setSelectedClass] = useState('10');
  const [selectedSection, setSelectedSection] = useState('A');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Fetch base students list
  const studentsList = useMemo(() => {
    const list = getStudentsForClassAndSection(selectedClass, selectedSection);
    return list.map(s => ({
      ...s,
      studentId: `ST${selectedClass}${selectedSection}${s.roll}`,
      avatar: `https://i.pravatar.cc/150?u=${s.id}`
    }));
  }, [selectedClass, selectedSection]);

  // Apply search filter
  const filteredStudents = useMemo(() => {
    if (!searchQuery) return studentsList;
    const lowerQuery = searchQuery.toLowerCase();
    return studentsList.filter(s => 
      s.name.toLowerCase().includes(lowerQuery) || 
      s.roll.includes(lowerQuery) ||
      s.studentId.toLowerCase().includes(lowerQuery)
    );
  }, [studentsList, searchQuery]);

  // Pagination
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const paginatedStudents = filteredStudents.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // Reset page on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedClass, selectedSection, searchQuery]);

  return (
    <div className="max-w-[1200px] mx-auto pb-12 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1">Student Records</h1>
          <p className="text-[14px] font-medium text-slate-500">View complete student information and academic records</p>
        </div>
        <div className="flex gap-3">
          <div className="relative w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by Name or Roll No."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] font-medium focus:ring-2 focus:ring-blue-600 outline-none transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm whitespace-nowrap">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      {/* Filters Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <label className="block text-[13px] font-bold text-slate-800 mb-2">Class</label>
          <div className="relative">
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] font-medium appearance-none focus:ring-2 focus:ring-blue-600 outline-none cursor-pointer"
            >
              {[...Array(12)].map((_, i) => <option key={i+1} value={i+1}>Class {i+1}</option>)}
            </select>
            <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
          </div>
        </div>
        <div className="flex-1">
          <label className="block text-[13px] font-bold text-slate-800 mb-2">Section</label>
          <div className="relative">
            <select 
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] font-medium appearance-none focus:ring-2 focus:ring-blue-600 outline-none cursor-pointer"
            >
              {['A', 'B', 'C'].map(s => <option key={s} value={s}>Section {s}</option>)}
            </select>
            <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
          </div>
        </div>
        <div className="flex-[2]">
          <label className="block text-[13px] font-bold text-slate-800 mb-2">Search by Name / Roll No.</label>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search student..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] font-medium focus:ring-2 focus:ring-blue-600 outline-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        <div className="flex justify-between items-center p-6 border-b border-slate-200">
          <h2 className="text-[15px] font-bold text-slate-800">Total Students: {filteredStudents.length}</h2>
          <button className="flex items-center gap-2 px-4 py-2 border border-blue-200 text-blue-600 rounded-lg text-[13px] font-bold hover:bg-blue-50 transition-colors">
            <Download className="w-4 h-4" />
            Export List
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f8faff] border-b border-slate-200">
                <th className="py-4 px-6 text-[13px] font-bold text-slate-700 text-center w-24">Roll No.</th>
                <th className="py-4 px-6 text-[13px] font-bold text-slate-700">Student Name</th>
                <th className="py-4 px-6 text-[13px] font-bold text-slate-700 text-center">Class</th>
                <th className="py-4 px-6 text-[13px] font-bold text-slate-700 text-center">Section</th>
                <th className="py-4 px-6 text-[13px] font-bold text-slate-700 text-center">Student ID</th>
                <th className="py-4 px-6 text-[13px] font-bold text-slate-700 text-center w-32">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedStudents.map((student) => (
                <tr key={student.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6 text-[14px] font-bold text-slate-700 text-center">{student.roll}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img src={student.avatar} alt="avatar" className="w-9 h-9 rounded-full object-cover border border-slate-200 shadow-sm" />
                      <span className="text-[15px] font-bold text-slate-800">{student.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center text-[14px] font-semibold text-slate-600">Class {selectedClass}</td>
                  <td className="py-4 px-6 text-center text-[14px] font-semibold text-slate-600">{selectedSection}</td>
                  <td className="py-4 px-6 text-center text-[14px] font-semibold text-slate-600">{student.studentId}</td>
                  <td className="py-4 px-6 text-center">
                    <button 
                      onClick={() => setSelectedStudent(student)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-1.5 border border-blue-200 text-blue-600 rounded-md text-[13px] font-bold hover:bg-blue-50 transition-colors w-full"
                    >
                      <Eye className="w-4 h-4" />
                      View Record
                    </button>
                  </td>
                </tr>
              ))}
              
              {paginatedStudents.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-500 font-medium">
                    No students found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 0 && (
          <div className="p-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-[14px] font-medium text-slate-600">
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredStudents.length)} of {filteredStudents.length} students
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50"
              >
                &lt;
              </button>
              
              {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                let pageNum = i + 1;
                if (totalPages > 5 && currentPage > 3) {
                  pageNum = currentPage - 2 + i;
                  if (pageNum > totalPages) pageNum = totalPages - (4 - i);
                }
                return (
                  <button 
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-8 h-8 flex items-center justify-center rounded border text-[13px] font-bold ${
                      currentPage === pageNum 
                        ? 'border-[#0a58ca] bg-[#0a58ca] text-white' 
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50"
              >
                &gt;
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Student Details Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex justify-between items-start p-6 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-5">
                <img src={selectedStudent.avatar} alt="avatar" className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-sm" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">{selectedStudent.name}</h2>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="inline-flex px-2.5 py-0.5 rounded text-[12px] font-bold bg-[#e8f0fe] text-[#1a73e8]">
                      Class {selectedClass}-{selectedSection}
                    </span>
                    <span className="inline-flex px-2.5 py-0.5 rounded text-[12px] font-bold bg-slate-100 text-slate-700">
                      Roll No: {selectedStudent.roll}
                    </span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setSelectedStudent(null)}
                className="p-2 bg-white border border-slate-200 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body (Quick View) */}
            <div className="p-6 overflow-y-auto max-h-[70vh] space-y-6">
              
              {/* Quick Marks Overview */}
              <div>
                <h3 className="text-[14px] font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  Recent Marks (Quick View)
                </h3>
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden text-[13px]">
                  <div className="flex justify-between border-b border-slate-100 p-3.5 bg-slate-50/50">
                    <span className="font-bold text-slate-600">Subject</span>
                    <span className="font-bold text-slate-600">Unit Test 1 (50)</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 p-3.5">
                    <span className="font-semibold text-slate-700">Mathematics</span>
                    <span className="font-bold text-[#0a58ca]">42 / 50</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 p-3.5">
                    <span className="font-semibold text-slate-700">Science</span>
                    <span className="font-bold text-[#0a58ca]">45 / 50</span>
                  </div>
                  <div className="flex justify-between p-3.5">
                    <span className="font-semibold text-slate-700">English</span>
                    <span className="font-bold text-[#0a58ca]">38 / 50</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-slate-200 bg-slate-50 flex justify-end">
               <button 
                 onClick={() => {
                   navigate(`/students/${selectedStudent.id}`);
                 }}
                 className="px-6 py-2.5 bg-[#0a58ca] text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
               >
                 View Full Details
               </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
