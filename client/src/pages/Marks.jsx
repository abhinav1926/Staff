import React, { useState, useEffect } from 'react';
import { Plus, FileText, Calendar, Save } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { getStudentsForClassAndSection } from '../data/students';

export default function Marks() {
  const [students, setStudents] = useState([]);
  const [selectedClass, setSelectedClass] = useState('10');
  const [selectedSection, setSelectedSection] = useState('A');
  const [selectedSubject, setSelectedSubject] = useState('Maths');
  const [selectedExam, setSelectedExam] = useState('Unit Test 1');
  const [maxMarks, setMaxMarks] = useState(50);

  // We need a local cache of marks so switching classes doesn't lose them for this session
  const [marksCache, setMarksCache] = useState({}); 

  useEffect(() => {
    const classStudents = getStudentsForClassAndSection(selectedClass, selectedSection);
    
    // Merge with existing marks from cache
    const withMarks = classStudents.map(s => {
      // The exact first 4 for 10-A had initial marks in original
      let initialMark = '';
      if (selectedClass === '10' && selectedSection === 'A') {
         if (s.roll === '01') initialMark = 42;
         if (s.roll === '02') initialMark = 38;
         if (s.roll === '03') initialMark = 18;
         if (s.roll === '04') initialMark = 45;
      }

      return {
        ...s,
        marks: marksCache[s.id] !== undefined ? marksCache[s.id] : initialMark
      };
    });
    setStudents(withMarks);
  }, [selectedClass, selectedSection, marksCache]);

  const handleAddTotalMarks = () => {
    const newMax = window.prompt('Enter new maximum marks for this test/exam:', maxMarks);
    if (newMax !== null) {
      const parsed = parseFloat(newMax);
      if (!isNaN(parsed) && parsed > 0) {
        setMaxMarks(parsed);
        toast.success(`Maximum marks updated to ${parsed}`);
      } else {
        toast.error('Please enter a valid positive number');
      }
    }
  };

  const handleMarkChange = (id, newMark) => {
    if (newMark === '') {
      setMarksCache(prev => ({ ...prev, [id]: '' }));
      return;
    }
    
    const value = parseFloat(newMark);
    if (isNaN(value) || value < 0 || value > maxMarks) {
      return; // prevent invalid input
    }
    
    setMarksCache(prev => ({ ...prev, [id]: newMark }));
  };

  const handleSave = () => {
    toast.success('Marks saved successfully!');
  };

  const getStatus = (marks) => {
    if (marks === '') return null;
    const value = parseFloat(marks);
    const percentage = (value / maxMarks) * 100;
    return percentage >= 40 ? 'Passed' : 'Failed';
  };

  return (
    <div className="max-w-[1200px] mx-auto pb-12 space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1">Marks</h1>
          <p className="text-[14px] font-medium text-slate-500">Enter and update student marks</p>
        </div>
        <button 
          onClick={handleAddTotalMarks}
          className="bg-[#0a58ca] hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-lg flex items-center transition-colors shadow-sm text-[14px]"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Total Marks
        </button>
      </div>

      {/* Filters Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <label className="block text-[14px] font-semibold text-slate-700 mb-2">Class</label>
          <div className="relative">
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] font-medium appearance-none focus:ring-2 focus:ring-blue-600 outline-none cursor-pointer"
            >
              {[...Array(12)].map((_, i) => <option key={i+1} value={i+1}>{i+1}</option>)}
            </select>
            <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
          </div>
        </div>
        <div className="flex-1">
          <label className="block text-[14px] font-semibold text-slate-700 mb-2">Section</label>
          <div className="relative">
            <select 
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] font-medium appearance-none focus:ring-2 focus:ring-blue-600 outline-none cursor-pointer"
            >
              {['A', 'B', 'C'].map(s => <option key={s}>{s}</option>)}
            </select>
            <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
          </div>
        </div>
        <div className="flex-[1.5]">
          <label className="block text-[14px] font-semibold text-slate-700 mb-2">Subject</label>
          <div className="relative">
            <select 
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] font-medium appearance-none focus:ring-2 focus:ring-blue-600 outline-none cursor-pointer"
            >
              {['Maths', 'Science', 'English', 'History'].map(s => <option key={s}>{s}</option>)}
            </select>
            <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
          </div>
        </div>
        <div className="flex-[1.5]">
          <label className="block text-[14px] font-semibold text-slate-700 mb-2">Test / Exam</label>
          <div className="relative">
            <select 
              value={selectedExam}
              onChange={(e) => setSelectedExam(e.target.value)}
              className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] font-medium appearance-none focus:ring-2 focus:ring-blue-600 outline-none cursor-pointer"
            >
              {['Unit Test 1', 'Mid Term', 'Unit Test 2', 'Final Exam'].map(s => <option key={s}>{s}</option>)}
            </select>
            <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
          </div>
        </div>
      </div>

      {/* Info Card */}
      <div className="bg-[#f8faff] rounded-xl border border-blue-100 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 bg-blue-100/50 rounded-xl flex items-center justify-center shrink-0">
            <FileText className="w-7 h-7 text-[#0a58ca]" />
          </div>
          <div>
            <h2 className="text-[19px] font-bold text-slate-900 mb-1">
              Class {selectedClass}-{selectedSection} <span className="mx-2 text-slate-400">•</span> 
              {selectedSubject === 'Maths' ? 'Mathematics' : selectedSubject} <span className="mx-2 text-slate-400">•</span> 
              {selectedExam}
            </h2>
            <p className="text-[14px] font-semibold text-slate-500">
              Maximum Marks: <span className="text-[#0a58ca]">{maxMarks}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-500 font-medium text-[14px]">
          <Calendar className="w-5 h-5" />
          Test Date: 20 Aug 2026
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200">
                <th className="py-4 px-8 text-[14px] font-bold text-slate-800 w-24">Roll No.</th>
                <th className="py-4 px-8 text-[14px] font-bold text-slate-800">Student Name</th>
                <th className="py-4 px-8 text-[14px] font-bold text-slate-800 text-center w-64">Marks (out of {maxMarks})</th>
                <th className="py-4 px-8 text-[14px] font-bold text-slate-800 text-center w-40">Percentage</th>
                <th className="py-4 px-8 text-[14px] font-bold text-slate-800 w-40">Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => {
                const value = parseFloat(student.marks);
                const percentage = student.marks !== '' && !isNaN(value) ? parseFloat(((value / maxMarks) * 100).toFixed(1)) + '%' : '-';
                const status = getStatus(student.marks);
                
                return (
                  <tr key={student.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-8 text-[15px] font-medium text-slate-600">{student.roll}</td>
                    <td className="py-4 px-8 text-[15px] font-semibold text-slate-800">{student.name}</td>
                    <td className="py-4 px-8 text-center">
                      <input 
                        type="number"
                        step="any"
                        value={student.marks}
                        onChange={(e) => handleMarkChange(student.id, e.target.value)}
                        className="w-24 px-3 py-2 border border-slate-200 rounded-lg text-center font-semibold text-[15px] focus:outline-none focus:ring-2 focus:ring-[#0a58ca] focus:border-transparent"
                      />
                    </td>
                    <td className="py-4 px-8 text-center text-[15px] font-bold text-slate-700">
                      {percentage}
                    </td>
                    <td className="py-4 px-8">
                      {status && (
                        <span className={`inline-flex px-3 py-1 rounded-md text-[13px] font-bold ${
                          status === 'Passed' 
                            ? 'bg-[#e6f4ea] text-[#1e8e3e]' 
                            : 'bg-[#fce8e6] text-[#d93025]'
                        }`}>
                          {status}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <button 
          onClick={handleSave}
          className="bg-[#0a58ca] hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-lg flex items-center transition-colors shadow-sm text-[15px]"
        >
          <Save className="w-5 h-5 mr-2" />
          Save Marks
        </button>
      </div>

    </div>
  );
}
