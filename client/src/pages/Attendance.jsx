import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Users, Save } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { getStudentsForClassAndSection } from '../data/students';

const CLASSES = [];
for (let i = 1; i <= 12; i++) {
  CLASSES.push(`${i}-A`, `${i}-B`);
}

export default function Attendance() {
  const [selectedClass, setSelectedClass] = useState('10-A');
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);
  
  const today = new Date();
  const dateString = today.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  useEffect(() => {
    const [classNum, section] = selectedClass.split('-');
    const classStudents = getStudentsForClassAndSection(classNum, section);
    
    // Map roll -> rollNo for compatibility with Attendance.jsx
    const formattedStudents = classStudents.map(s => ({
      ...s,
      rollNo: s.roll
    }));

    setStudents(formattedStudents);
    
    setAttendance(prev => {
      const newAttendance = { ...prev };
      formattedStudents.forEach(s => {
        if (!newAttendance[s.id]) {
           if (selectedClass === '10-A' && (s.rollNo === '03' || s.rollNo === '05' || s.rollNo === '06')) {
             newAttendance[s.id] = 'absent';
           } else {
             newAttendance[s.id] = 'present';
           }
        }
      });
      return newAttendance;
    });
  }, [selectedClass]);

  const handleMarkAllPresent = () => {
    const newAttendance = { ...attendance };
    students.forEach(s => {
      newAttendance[s.id] = 'present';
    });
    setAttendance(newAttendance);
  };

  const handleAttendanceChange = (id, status) => {
    setAttendance(prev => ({
      ...prev,
      [id]: status
    }));
  };

  const saveAttendance = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      toast.success(`Attendance for Class ${selectedClass} saved successfully!`);
    } catch (e) {
      toast.error("Failed to save attendance");
    } finally {
      setLoading(false);
    }
  };

  const presentCount = students.filter(s => attendance[s.id] === 'present').length;
  const absentCount = students.filter(s => attendance[s.id] === 'absent').length;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden text-slate-800">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 sm:px-8 py-5 border-b border-slate-200">
          <h1 className="text-2xl font-bold flex items-center text-slate-900">
            <CalendarIcon className="w-7 h-7 mr-3 text-blue-600" />
            Attendance
          </h1>
          <div className="flex items-center text-blue-600 font-semibold bg-blue-50/80 px-4 py-2 rounded-lg text-base w-fit">
            <CalendarIcon className="w-5 h-5 mr-2" />
            {dateString}
          </div>
        </div>

        {/* Class Selection */}
        <div className="px-6 sm:px-8 py-6 border-b border-slate-200 flex items-center">
          <span className="font-bold text-slate-800 mr-3 text-xl">Class:</span>
          <div className="relative">
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="text-blue-600 font-semibold text-xl bg-transparent border-none outline-none focus:ring-0 cursor-pointer appearance-none pr-6"
            >
              {CLASSES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-blue-600 text-sm">
               ▼
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="px-6 sm:px-8 py-5 border-b border-slate-200 flex flex-col sm:flex-row gap-4 sm:items-center justify-between bg-white">
          <div className="flex gap-8 text-lg font-semibold">
            <div className="text-green-600">Present: {presentCount}</div>
            <div className="text-red-500">Absent: {absentCount}</div>
          </div>
          <button 
            onClick={handleMarkAllPresent}
            className="flex items-center justify-center text-blue-600 border-2 border-blue-600 font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-50 transition-colors w-full sm:w-auto"
          >
            <Users className="w-5 h-5 mr-2" />
            Mark All Present
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead className="bg-[#f8f9fa] border-b border-slate-200 text-slate-800 font-bold text-base">
              <tr>
                <th className="px-8 py-5 w-32 text-center border-r border-slate-200">Roll No.</th>
                <th className="px-8 py-5 border-r border-slate-200">Student Name</th>
                <th className="px-8 py-5 text-center">Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-6 text-center font-semibold text-slate-800 border-r border-slate-200">{student.rollNo}</td>
                  <td className="px-8 py-6 font-medium text-slate-800 border-r border-slate-200 text-lg">{student.name}</td>
                  <td className="px-8 py-6">
                    <div className="flex justify-center gap-8 sm:gap-16">
                      {/* Present Radio */}
                      <label className="flex items-center cursor-pointer group">
                        <div className={`w-6 h-6 rounded-full border-[2.5px] flex items-center justify-center mr-3 transition-colors ${attendance[student.id] === 'present' ? 'border-[#18933b]' : 'border-slate-300 group-hover:border-[#18933b]/60'}`}>
                          {attendance[student.id] === 'present' && <div className="w-3 h-3 rounded-full bg-[#18933b]" />}
                        </div>
                        <span className="text-slate-800 font-medium text-lg">Present</span>
                        <input 
                          type="radio" 
                          name={`attendance-${student.id}`} 
                          value="present" 
                          checked={attendance[student.id] === 'present'} 
                          onChange={() => handleAttendanceChange(student.id, 'present')}
                          className="hidden" 
                        />
                      </label>
                      
                      {/* Absent Radio */}
                      <label className="flex items-center cursor-pointer group">
                        <div className={`w-6 h-6 rounded-full border-[2.5px] flex items-center justify-center mr-3 transition-colors ${attendance[student.id] === 'absent' ? 'border-[#dc2626]' : 'border-slate-300 group-hover:border-[#dc2626]/60'}`}>
                          {attendance[student.id] === 'absent' && <div className="w-3 h-3 rounded-full bg-[#dc2626]" />}
                        </div>
                        <span className="text-slate-800 font-medium text-lg">Absent</span>
                        <input 
                          type="radio" 
                          name={`attendance-${student.id}`} 
                          value="absent" 
                          checked={attendance[student.id] === 'absent'} 
                          onChange={() => handleAttendanceChange(student.id, 'absent')}
                          className="hidden" 
                        />
                      </label>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-8 border-t border-slate-200 flex justify-center bg-white">
          <button 
            onClick={saveAttendance}
            disabled={loading}
            className="flex items-center bg-[#18933b] hover:bg-[#157e33] text-white font-semibold px-10 py-3.5 rounded-lg transition-colors text-lg shadow-sm"
          >
            <Save className="w-6 h-6 mr-3" />
            {loading ? 'Saving...' : 'Save Attendance'}
          </button>
        </div>

      </div>
    </div>
  );
}
