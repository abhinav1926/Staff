import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState('staff');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter both email and password');
      return;
    }
    
    // Simulate API call
    toast.success(`Logged in as ${role === 'management' ? 'Management' : 'Staff'}!`);
    setTimeout(() => {
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image/Branding */}
      <div className="hidden lg:flex w-1/2 relative bg-[#0a58ca]">
        <div className="absolute inset-0 bg-black/20 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Education" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 w-full p-16 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-white">
            <GraduationCap size={40} strokeWidth={2.5} />
            <span className="text-2xl font-bold tracking-tight">School Hub</span>
          </div>
          
          <div className="text-white space-y-6 max-w-xl">
            <h1 className="text-5xl font-bold leading-tight">Empowering Education Management</h1>
            <p className="text-lg text-blue-50 font-medium">Streamline your daily operations, manage student records, and enhance communication with our comprehensive portal.</p>
          </div>
          
          <div className="text-blue-100 text-sm font-medium">
            © 2026 School Hub. All rights reserved.
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 md:px-24 bg-white relative">
        {/* Mobile Logo */}
        <div className="lg:hidden flex items-center gap-2 text-[#0a58ca] mb-12">
          <GraduationCap size={32} strokeWidth={2.5} />
          <span className="text-xl font-bold tracking-tight">School Hub</span>
        </div>

        <div className="w-full max-w-md mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back! 👋</h2>
            <p className="text-slate-500 font-medium">Please enter your details to sign in.</p>
          </div>

          {/* Role Selection Tabs */}
          <div className="flex p-1 bg-slate-100 rounded-xl mb-8">
            <button
              onClick={() => setRole('management')}
              className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${
                role === 'management' 
                  ? 'bg-white text-[#0a58ca] shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Management
            </button>
            <button
              onClick={() => setRole('staff')}
              className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${
                role === 'staff' 
                  ? 'bg-white text-[#0a58ca] shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Staff Member
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-11 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="w-4 h-4 rounded border border-slate-300 flex items-center justify-center group-hover:border-[#0a58ca] transition-colors">
                  <input type="checkbox" className="hidden" />
                </div>
                <span className="text-sm font-medium text-slate-600">Remember for 30 days</span>
              </label>
              <button type="button" className="text-sm font-bold text-[#0a58ca] hover:text-blue-700 transition-colors">
                Forgot password?
              </button>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#0a58ca] hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all active:scale-[0.98] shadow-sm flex justify-center items-center gap-2"
            >
              Sign In to {role === 'management' ? 'Management' : 'Staff'} Portal
            </button>
          </form>

          <p className="mt-8 text-center text-sm font-medium text-slate-500">
            Having trouble logging in? <button className="font-bold text-[#0a58ca] hover:underline">Contact IT Support</button>
          </p>
        </div>
      </div>
    </div>
  );
}
