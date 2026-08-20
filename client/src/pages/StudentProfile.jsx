import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, User, Users, ClipboardCheck, Award, Star } from 'lucide-react';
import { getStudentsForClassAndSection } from '../data/students';

export default function StudentProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Re-construct the student data from ID (e.g. 10-A-1)
  const student = useMemo(() => {
    if (!id) return null;
    const parts = id.split('-');
    if (parts.length !== 3) return null;
    const classNum = parts[0];
    const section = parts[1];
    
    const list = getStudentsForClassAndSection(classNum, section);
    const found = list.find(s => s.id === id);
    if (!found) return null;

    return {
      ...found,
      classNum,
      section,
      studentId: `ST${classNum}${section}${found.roll}`,
      avatar: `https://i.pravatar.cc/150?u=${found.id}`
    };
  }, [id]);

  if (!student) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4">
        <h2 className="text-2xl font-bold text-slate-700">Student Not Found</h2>
        <button onClick={() => navigate('/students')} className="text-blue-600 hover:underline">Return to Student Records</button>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto pb-12 space-y-6">
      
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate('/students')}
          className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1">Student Profile</h1>
          <p className="text-[14px] font-medium text-slate-500">Comprehensive academic and personal record</p>
        </div>
      </div>

      {/* Profile Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col md:flex-row items-center md:items-start p-8 gap-8">
        <img src={student.avatar} alt="avatar" className="w-32 h-32 rounded-full object-cover border-4 border-slate-100 shadow-sm" />
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">{student.name}</h2>
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-3">
            <span className="inline-flex px-3 py-1 rounded-md text-[13px] font-bold bg-[#e8f0fe] text-[#1a73e8]">
              Class {student.classNum}-{student.section}
            </span>
            <span className="inline-flex px-3 py-1 rounded-md text-[13px] font-bold bg-slate-100 text-slate-700">
              Roll No: {student.roll}
            </span>
            <span className="inline-flex px-3 py-1 rounded-md text-[13px] font-bold bg-green-100 text-green-700">
              Status: Active
            </span>
            <span className="inline-flex px-3 py-1 rounded-md text-[13px] font-bold bg-purple-100 text-purple-700">
              ID: {student.studentId}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Personal & Contact */}
        <div className="space-y-6">
          {/* Contact Information */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-[14px] font-bold text-slate-400 uppercase tracking-wider mb-5 flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Contact Information
            </h3>
            <div className="space-y-4">
              <div className="bg-blue-50/60 rounded-xl p-4 border border-blue-100/50">
                <p className="text-[12px] font-bold text-blue-600 mb-1 flex items-center gap-1.5"><User className="w-3.5 h-3.5"/> Student Phone</p>
                <p className="text-[15px] font-bold text-slate-800">+91 {Math.floor(8000000000 + Math.random() * 1000000000)}</p>
              </div>
              <div className="bg-emerald-50/60 rounded-xl p-4 border border-emerald-100/50">
                <p className="text-[12px] font-bold text-emerald-600 mb-1 flex items-center gap-1.5"><Users className="w-3.5 h-3.5"/> Parent/Guardian Phone</p>
                <p className="text-[15px] font-bold text-slate-800">+91 {Math.floor(9000000000 + Math.random() * 1000000000)}</p>
                <p className="text-[12px] font-medium text-slate-500 mt-0.5">Mr. {student.name.split(' ')[1]} (Father)</p>
              </div>
            </div>
          </div>

          {/* Personal Details */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-[14px] font-bold text-slate-400 uppercase tracking-wider mb-5 flex items-center gap-2">
              <User className="w-4 h-4" />
              Personal Details
            </h3>
            <div className="space-y-4 text-[14px]">
              <div>
                <p className="text-[12px] font-semibold text-slate-500 mb-1">Date of Birth</p>
                <p className="font-bold text-slate-800">14 Aug 2010 (15 yrs)</p>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-slate-500 mb-1">Blood Group</p>
                <p className="font-bold text-slate-800">O+</p>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-slate-500 mb-1">Address</p>
                <p className="font-bold text-slate-800 leading-snug">45, Model Town Extension<br/>City, State 123456</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Academics & Attendance */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Detailed Attendance */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-[14px] font-bold text-slate-400 uppercase tracking-wider mb-5 flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4" />
              Attendance Record
            </h3>
            <div className="flex flex-col sm:flex-row gap-8 items-center">
              <div className="w-32 h-32 rounded-full border-[10px] border-green-100 relative flex items-center justify-center shrink-0">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="54" cy="54" r="49" stroke="currentColor" strokeWidth="10" fill="none" className="text-green-500" strokeDasharray="307" strokeDashoffset="37" />
                </svg>
                <span className="text-2xl font-bold text-green-600">88%</span>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-4 w-full">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-[12px] font-semibold text-slate-500">Total Days</p>
                  <p className="text-xl font-bold text-slate-800">120</p>
                </div>
                <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                  <p className="text-[12px] font-semibold text-green-600">Present</p>
                  <p className="text-xl font-bold text-slate-800">106</p>
                </div>
                <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                  <p className="text-[12px] font-semibold text-red-500">Absent</p>
                  <p className="text-xl font-bold text-slate-800">10</p>
                </div>
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                  <p className="text-[12px] font-semibold text-amber-500">Half Days/Late</p>
                  <p className="text-xl font-bold text-slate-800">4</p>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Performance */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-[14px] font-bold text-slate-400 uppercase tracking-wider mb-5 flex items-center gap-2">
              <Award className="w-4 h-4" />
              Academic Performance
            </h3>
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse min-w-[500px]">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200">
                    <th className="py-3.5 px-6 text-[13px] font-bold text-slate-600">Subject</th>
                    <th className="py-3.5 px-6 text-[13px] font-bold text-slate-600 text-center">Unit Test 1 (50)</th>
                    <th className="py-3.5 px-6 text-[13px] font-bold text-slate-600 text-center">Mid Term (100)</th>
                    <th className="py-3.5 px-6 text-[13px] font-bold text-slate-600 text-center">Percentage</th>
                    <th className="py-3.5 px-6 text-[13px] font-bold text-slate-600 text-center">Grade</th>
                  </tr>
                </thead>
                <tbody className="text-[14px]">
                  <tr className="border-b border-slate-100">
                    <td className="py-4 px-6 font-semibold text-slate-700">Mathematics</td>
                    <td className="py-4 px-6 text-center font-bold text-slate-800">42</td>
                    <td className="py-4 px-6 text-center font-bold text-slate-800">88</td>
                    <td className="py-4 px-6 text-center font-bold text-blue-600">86.6%</td>
                    <td className="py-4 px-6 text-center font-bold text-green-600">A</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-4 px-6 font-semibold text-slate-700">Science</td>
                    <td className="py-4 px-6 text-center font-bold text-slate-800">45</td>
                    <td className="py-4 px-6 text-center font-bold text-slate-800">92</td>
                    <td className="py-4 px-6 text-center font-bold text-blue-600">91.3%</td>
                    <td className="py-4 px-6 text-center font-bold text-green-600">A+</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-4 px-6 font-semibold text-slate-700">English</td>
                    <td className="py-4 px-6 text-center font-bold text-slate-800">38</td>
                    <td className="py-4 px-6 text-center font-bold text-slate-800">79</td>
                    <td className="py-4 px-6 text-center font-bold text-blue-600">78.0%</td>
                    <td className="py-4 px-6 text-center font-bold text-green-600">B+</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-4 px-6 font-semibold text-slate-700">History</td>
                    <td className="py-4 px-6 text-center font-bold text-slate-800">40</td>
                    <td className="py-4 px-6 text-center font-bold text-slate-800">84</td>
                    <td className="py-4 px-6 text-center font-bold text-blue-600">82.6%</td>
                    <td className="py-4 px-6 text-center font-bold text-green-600">A</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-slate-700">Geography</td>
                    <td className="py-4 px-6 text-center font-bold text-slate-800">36</td>
                    <td className="py-4 px-6 text-center font-bold text-slate-800">75</td>
                    <td className="py-4 px-6 text-center font-bold text-blue-600">74.0%</td>
                    <td className="py-4 px-6 text-center font-bold text-green-600">B</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Remarks & Activities */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
            <h3 className="text-[14px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Star className="w-4 h-4" />
              Remarks & Activities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-[13px] font-bold text-slate-700 mb-2">Teacher's Remark</h4>
                <p className="text-[13px] text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 h-[100px]">
                  "{student.name.split(' ')[0]} is an attentive student who actively participates in class discussions. Needs to focus a bit more on Geography."
                </p>
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-slate-700 mb-3">Extra-Curricular</h4>
                <div className="flex flex-col gap-2">
                  <div className="px-4 py-2 bg-purple-50 text-purple-700 rounded-lg text-[13px] font-bold border border-purple-100 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-purple-500 mr-2"></span> School Choir
                  </div>
                  <div className="px-4 py-2 bg-orange-50 text-orange-700 rounded-lg text-[13px] font-bold border border-orange-100 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-orange-500 mr-2"></span> Debate Club
                  </div>
                  <div className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-[13px] font-bold border border-blue-100 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span> Science Fair Winner
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
