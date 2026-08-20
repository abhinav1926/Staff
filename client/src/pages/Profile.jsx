import React from 'react';
import { 
  Camera, 
  Mail, 
  Phone, 
  Calendar, 
  Shield, 
  Pencil, 
  User, 
  GraduationCap, 
  PhoneCall, 
  Briefcase, 
  Lock, 
  UploadCloud, 
  Download 
} from 'lucide-react';

export default function Profile() {
  const InfoRow = ({ label, value }) => (
    <div className="flex py-3 border-b border-slate-100 last:border-0 last:pb-0">
      <span className="w-1/3 text-[14px] text-slate-500 font-medium">{label}</span>
      <span className="w-2/3 text-[14px] text-slate-800 font-semibold">{value}</span>
    </div>
  );

  return (
    <div className="max-w-[1200px] mx-auto pb-12 space-y-6">
      
      {/* Header Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
        <div className="flex flex-col md:flex-row items-center md:items-center gap-6">
          {/* Profile Image */}
          <div className="relative">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg bg-slate-100">
              <img 
                src="https://i.pravatar.cc/150?img=11" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-1 right-1 bg-[#0a58ca] text-white p-2 rounded-full shadow-md hover:bg-blue-700 transition-colors border-2 border-white">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          
          {/* Profile Info */}
          <div className="text-center md:text-left space-y-3">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-1">Mr. Rajesh Sharma</h1>
              <p className="text-[#0a58ca] font-bold text-[15px]">Teacher</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-[14px] font-medium text-slate-600">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>rajesh.sharma@school.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span>Joined on 15 Jun 2021</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-slate-400" />
                <span>Staff ID: ST1025</span>
              </div>
            </div>
          </div>
        </div>

        <button className="flex items-center gap-2 px-5 py-2.5 border border-slate-300 rounded-lg text-[14px] font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm whitespace-nowrap">
          <Pencil className="w-4 h-4" />
          Edit Profile
        </button>
      </div>

      {/* Main Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
        {/* Left Column */}
        <div className="space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-xl border border-slate-200 p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="text-[17px] font-bold text-slate-900">Personal Information</h2>
            </div>
            <div className="space-y-1">
              <InfoRow label="Full Name" value="Mr. Rajesh Sharma" />
              <InfoRow label="Date of Birth" value="12 Apr 1990" />
              <InfoRow label="Gender" value="Male" />
              <InfoRow label="Marital Status" value="Married" />
              <InfoRow label="Nationality" value="Indian" />
              <InfoRow label="Address" value="123, Green Park Colony, Lucknow, Uttar Pradesh, India - 226010" />
            </div>
          </div>

          {/* Qualifications */}
          <div className="bg-white rounded-xl border border-slate-200 p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-amber-600" />
              </div>
              <h2 className="text-[17px] font-bold text-slate-900">Qualifications</h2>
            </div>
            <div className="space-y-1">
              <InfoRow label="Highest Degree" value="M.Sc. (Physics)" />
              <InfoRow label="University" value="Lucknow University" />
              <InfoRow label="Year of Passing" value="2012" />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Contact Information */}
          <div className="bg-white rounded-xl border border-slate-200 p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                <PhoneCall className="w-5 h-5 text-emerald-600" />
              </div>
              <h2 className="text-[17px] font-bold text-slate-900">Contact Information</h2>
            </div>
            <div className="space-y-1">
              <InfoRow label="Email" value="rajesh.sharma@school.com" />
              <InfoRow label="Phone" value="+91 98765 43210" />
              <InfoRow label="Alternate Phone" value="+91 91234 56789" />
              <InfoRow label="Emergency Contact" value="Suresh Sharma (Father)" />
              <InfoRow label="Emergency Number" value="+91 99887 76655" />
            </div>
          </div>

          {/* Work Information */}
          <div className="bg-white rounded-xl border border-slate-200 p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-purple-600" />
              </div>
              <h2 className="text-[17px] font-bold text-slate-900">Work Information</h2>
            </div>
            <div className="space-y-1">
              <InfoRow label="Department" value="Science" />
              <InfoRow label="Designation" value="Senior Teacher" />
              <InfoRow label="Subjects" value="Physics" />
              <InfoRow label="Classes" value="9-A, 10-A" />
              <InfoRow label="Joining Date" value="15 Jun 2021" />
              <InfoRow label="Employee ID" value="ST1025" />
            </div>
          </div>
        </div>

      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-[17px] font-bold text-slate-900 mb-4 mt-2">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <button className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4 hover:shadow-md transition-shadow text-left">
            <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
              <Pencil className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-bold text-[14px] text-slate-900">Edit Profile</h3>
              <p className="text-[12px] font-medium text-slate-500 mt-0.5">Update your profile details</p>
            </div>
          </button>

          <button className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4 hover:shadow-md transition-shadow text-left">
            <div className="w-12 h-12 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
              <Lock className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-bold text-[14px] text-slate-900">Change Password</h3>
              <p className="text-[12px] font-medium text-slate-500 mt-0.5">Update your password</p>
            </div>
          </button>

          <button className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4 hover:shadow-md transition-shadow text-left">
            <div className="w-12 h-12 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
              <UploadCloud className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-bold text-[14px] text-slate-900">Upload Document</h3>
              <p className="text-[12px] font-medium text-slate-500 mt-0.5">Upload ID or other documents</p>
            </div>
          </button>

          <button className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4 hover:shadow-md transition-shadow text-left">
            <div className="w-12 h-12 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
              <Download className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-[14px] text-slate-900">Download ID Card</h3>
              <p className="text-[12px] font-medium text-slate-500 mt-0.5">Download your ID card</p>
            </div>
          </button>

        </div>
      </div>

    </div>
  );
}
