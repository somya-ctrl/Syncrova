import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Server,
  MessageSquare,
  Shield,
  Lock,
  BarChart2,
  Settings as SettingsIcon,
  LogOut,
  Search,
  Bell,
  HelpCircle,
  ShieldCheck,
  RefreshCw,
  Monitor,
  Smartphone,
  LogOut as LogOutIcon,
  AlertCircle
} from "lucide-react";

export default function Settings() {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen bg-[#fbfaff] font-geist text-[#15131d] overflow-hidden">
      
      {/* ── Left Sidebar ── */}
      <aside className="w-[280px] shrink-0 bg-[#fbfaff] border-r border-[#eeeaf7] flex flex-col justify-between py-6">
        <div>
          {/* Logo */}
          <div className="px-6 mb-10 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#6d3df5] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-[0_4px_10px_rgba(109,61,245,0.3)]">
              *
            </div>
            <div>
              <h1 className="font-extrabold text-[#6d3df5] text-lg leading-tight tracking-tight">Syncrova</h1>
              <p className="text-[9px] font-bold text-[#94a3b8] uppercase tracking-widest leading-tight">Communication<br/>Platform</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="px-4 space-y-1">
            <button 
              onClick={() => navigate("/home")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-[#69657a] hover:bg-[#f1edfa] hover:text-[#6d3df5] transition-colors"
            >
              <Server size={18} /> Servers
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-[#69657a] hover:bg-[#f1edfa] hover:text-[#6d3df5] transition-colors">
              <MessageSquare size={18} /> Direct Messages
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-[#69657a] hover:bg-[#f1edfa] hover:text-[#6d3df5] transition-colors">
              <Shield size={18} /> Moderation
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-[#69657a] hover:bg-[#f1edfa] hover:text-[#6d3df5] transition-colors">
              <Lock size={18} /> Security
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-[#69657a] hover:bg-[#f1edfa] hover:text-[#6d3df5] transition-colors">
              <BarChart2 size={18} /> Analytics
            </button>
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="px-4 space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold bg-[#f1edfa] text-[#6d3df5] transition-colors">
            <SettingsIcon size={18} /> Settings
          </button>
          <button 
            onClick={() => navigate("/login")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-[#69657a] hover:bg-[#fff1f2] hover:text-[#e11d48] transition-colors"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* ── Main Content Area ── */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#fbfaff]">
        
        {/* Header */}
        <header className="h-20 px-10 flex items-center justify-between shrink-0 bg-[#fbfaff]">
          <h2 className="text-2xl font-extrabold text-[#6d3df5]">Settings</h2>
          
          <div className="flex items-center gap-6">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
              <input 
                type="text" 
                placeholder="Search settings..." 
                className="w-64 pl-9 pr-4 py-2 bg-[#f4effc] border border-transparent rounded-full text-sm text-[#15131d] placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#6d3df5]/30 focus:border-[#6d3df5] transition-all"
              />
            </div>
            
            <div className="flex items-center gap-4 text-[#69657a]">
              <button className="hover:text-[#15131d] transition-colors"><Bell size={18} /></button>
              <button className="hover:text-[#15131d] transition-colors"><HelpCircle size={18} /></button>
              <div className="w-8 h-8 rounded-full overflow-hidden border border-[#eeeaf7] cursor-pointer hover:opacity-80 transition-opacity">
                <img src="https://ui-avatars.com/api/?name=Alex+Rivera&background=6d3df5&color=fff" alt="User" />
              </div>
            </div>
          </div>
        </header>

        {/* Tabs */}
        <div className="px-10 border-b border-[#eeeaf7]">
          <div className="flex items-center gap-8">
            <button className="text-sm font-extrabold text-[#6d3df5] border-b-2 border-[#6d3df5] pb-3 px-2 flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#6d3df5] text-white flex items-center justify-center text-[10px]">A</div> Profile
            </button>
            <button className="text-sm font-bold text-[#69657a] hover:text-[#15131d] border-b-2 border-transparent hover:border-[#eeeaf7] pb-3 px-2 flex items-center gap-2 transition-all">
              <Shield size={16} /> Security
            </button>
            <button className="text-sm font-bold text-[#69657a] hover:text-[#15131d] border-b-2 border-transparent hover:border-[#eeeaf7] pb-3 px-2 flex items-center gap-2 transition-all">
              <SettingsIcon size={16} /> Account
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-10">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
            
            {/* Left Column (Profile Info) */}
            <div className="w-full lg:w-1/3 space-y-6">
              
              {/* Profile Card */}
              <div className="bg-white border border-[#eeeaf7] rounded-3xl p-8 flex flex-col items-center shadow-sm">
                <div className="w-28 h-28 rounded-full overflow-hidden bg-[#f4effc] border-4 border-white shadow-md mb-4">
                  <img src="https://ui-avatars.com/api/?name=Alex+Rivera&background=15131d&color=fff&size=200" alt="Alex Rivera" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-extrabold text-[#15131d] mb-1">Alex Rivera</h3>
                <p className="text-sm font-medium text-[#69657a] mb-6">alex.rivera@syncrova.io</p>
                <button className="w-full py-3 bg-[#3f31fb] hover:bg-[#3424d6] text-white text-sm font-bold rounded-xl transition-colors shadow-md">
                  Update Photo
                </button>
              </div>

              {/* Bio Card */}
              <div className="bg-white border border-[#eeeaf7] rounded-3xl p-8 shadow-sm">
                <h4 className="font-extrabold text-[#15131d] mb-4">Bio</h4>
                <textarea 
                  className="w-full h-24 p-4 bg-[#fbfaff] border border-[#eeeaf7] rounded-xl text-sm text-[#15131d] font-medium resize-none focus:outline-none focus:ring-2 focus:ring-[#6d3df5]/20 focus:border-[#6d3df5] transition-all mb-2"
                  defaultValue="Senior Product Designer focused on creating seamless collaborative experiences at Syncrova."
                ></textarea>
                <p className="text-[11px] text-[#94a3b8] font-medium leading-relaxed">
                  Maximum 200 characters. Bio is visible to other members.
                </p>
              </div>
            </div>

            {/* Right Column (Security & Sessions) */}
            <div className="flex-1 space-y-6">
              
              {/* Top Widgets Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 2FA Card */}
                <div className="bg-white border border-[#eeeaf7] rounded-3xl p-6 flex flex-col justify-center shadow-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#ccfbf1] text-[#0d9488] flex items-center justify-center">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-widest">Identity</p>
                      <h4 className="font-extrabold text-[#15131d] text-lg">2FA Enabled</h4>
                    </div>
                  </div>
                  <button className="text-sm font-extrabold text-[#3f31fb] hover:text-[#3424d6] transition-colors text-left">
                    Manage methods
                  </button>
                </div>

                {/* Session Card */}
                <div className="bg-gradient-to-br from-[#5340ff] to-[#402fe3] rounded-3xl p-6 text-white shadow-md relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                  <div className="flex items-center gap-4 mb-6 relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                      <RefreshCw size={24} className="text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest">JWT Session</p>
                      <h4 className="font-extrabold text-white text-lg">Token Health: Good</h4>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden mb-2">
                      <div className="h-full bg-white rounded-full w-3/4"></div>
                    </div>
                    <p className="text-[10px] font-bold text-white/70">Next refresh in 4 hours 12 minutes</p>
                  </div>
                </div>
              </div>

              {/* Active Sessions */}
              <div className="bg-white border border-[#eeeaf7] rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#eeeaf7]">
                  <h4 className="font-extrabold text-[#15131d] text-lg">Active Sessions</h4>
                  <button className="text-xs font-extrabold text-[#e11d48] hover:underline">
                    Log out all other devices
                  </button>
                </div>
                
                <div className="space-y-4">
                  {/* Session 1 */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#f4effc] flex items-center justify-center text-[#69657a]">
                        <Monitor size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-[#15131d] flex items-center gap-2">
                          Chrome on MacOS 
                          <span className="text-[9px] font-extrabold bg-[#d1fae5] text-[#059669] px-2 py-0.5 rounded-full tracking-wider uppercase">Current</span>
                        </p>
                        <p className="text-xs text-[#94a3b8] font-medium">San Francisco, USA • 192.168.1.1</p>
                      </div>
                    </div>
                    <button className="text-[#94a3b8] hover:text-[#15131d] transition-colors p-2">
                      <LogOutIcon size={18} />
                    </button>
                  </div>
                  
                  <div className="h-px w-full bg-[#eeeaf7]" />

                  {/* Session 2 */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#f4effc] flex items-center justify-center text-[#69657a]">
                        <Smartphone size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-[#15131d]">Syncrova App on iPhone 15</p>
                        <p className="text-xs text-[#94a3b8] font-medium">San Francisco, USA • 10.0.0.45 • 2 days ago</p>
                      </div>
                    </div>
                    <button className="text-[#e11d48] hover:bg-[#ffe4e6] rounded-md transition-colors p-2">
                      <LogOutIcon size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Login & Password */}
              <div className="bg-white border border-[#eeeaf7] rounded-3xl p-6 shadow-sm">
                <h4 className="font-extrabold text-[#15131d] text-lg mb-6">Login & Password</h4>
                <div className="space-y-5">
                  <div>
                    <label className="block text-[11px] font-extrabold text-[#69657a] uppercase tracking-wider mb-2">Display Name</label>
                    <input 
                      type="text" 
                      defaultValue="Alex Rivera"
                      className="w-full px-4 py-3 bg-[#fbfaff] border border-[#eeeaf7] rounded-xl text-sm font-medium text-[#15131d] focus:outline-none focus:ring-2 focus:ring-[#6d3df5]/20 focus:border-[#6d3df5] transition-all"
                    />
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="block text-[11px] font-extrabold text-[#69657a] uppercase tracking-wider mb-2">Current Password</label>
                      <input 
                        type="password" 
                        defaultValue="••••••••"
                        className="w-full px-4 py-3 bg-[#fbfaff] border border-[#eeeaf7] rounded-xl text-sm font-medium text-[#15131d] focus:outline-none focus:ring-2 focus:ring-[#6d3df5]/20 focus:border-[#6d3df5] transition-all"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-[11px] font-extrabold text-[#69657a] uppercase tracking-wider mb-2">New Password</label>
                      <input 
                        type="password" 
                        placeholder="Min. 12 characters"
                        className="w-full px-4 py-3 bg-[#fbfaff] border border-[#eeeaf7] rounded-xl text-sm font-medium text-[#15131d] placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#6d3df5]/20 focus:border-[#6d3df5] transition-all"
                      />
                    </div>
                  </div>
                  
                  <div className="pt-2 flex justify-end">
                    <button className="px-6 py-3 bg-[#3f31fb] hover:bg-[#3424d6] text-white text-sm font-bold rounded-xl transition-colors shadow-md">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="bg-[#fff6f7] border border-[#fecdd3] rounded-3xl p-6 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white border border-[#fecdd3] text-[#e11d48] flex items-center justify-center shadow-sm">
                    <AlertCircle size={20} />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-[#e11d48]">Delete Account</h4>
                    <p className="text-xs font-medium text-[#fb7185]">Permanently remove your account and all data.</p>
                  </div>
                </div>
                <button className="px-6 py-2.5 bg-white border border-[#fecdd3] text-[#e11d48] text-sm font-bold rounded-xl hover:bg-[#ffe4e6] transition-colors shadow-sm">
                  Start Deletion
                </button>
              </div>

            </div>
          </div>
        </div>
      </main>

    </div>
  );
}
