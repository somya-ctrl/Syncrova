import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Grid3x3,
  Palette,
  Rocket,
  Plus,
  Compass,
  Home as HomeIcon,
  Inbox,
  Calendar,
  Hash,
  Search,
  Server,
  Bell,
  Users,
  Video,
  Smile,
  Image as ImageIcon,
  Send,
  Mic,
  ArrowUpRight,
  X,
  Loader2,
  Pin,
  HelpCircle,
  Download,
  Gift,
  Sticker,
  MoreVertical,
  ChevronDown,
  ChevronRight,
  Settings
} from "lucide-react";
import { createChannel, getChannelsInServer } from "../services/ChannelService";
import { getMyServers, createServer } from "../services/ServerService";

const team = [
  { name: "Sarah Chen", role: "Designing next-gen UI", status: "online", avatar: "SC", color: "bg-purple-100 text-purple-600" },
  { name: "Jordan Peters", role: "Coding in coffee shops", status: "online", avatar: "JP", color: "bg-blue-100 text-blue-600" },
];

const awayTeam = [
  { name: "Marcus Wright", role: "Out to lunch", status: "away", avatar: "MW", color: "bg-orange-100 text-orange-600" },
];

const offlineTeam = [
  { name: "Elena Rossi", role: "", status: "offline", avatar: "ER", color: "bg-gray-200 text-gray-500" },
  { name: "David Kim", role: "", status: "offline", avatar: "DK", color: "bg-gray-200 text-gray-500" },
];

const stats = [
  { icon: Server, value: 14, label: "Servers online", badge: "+2 live" },
  { icon: Bell, value: 12, label: "Unread alerts", badge: "Action required", danger: true },
  { icon: Users, value: 128, label: "Total members", badge: "42 active" },
  { icon: Calendar, value: 3, label: "Today's sessions", badge: "Coming up" },
];

const clusters = [
  { name: "DevTeam Alpha", desc: "Primary development hub for frontend services.", online: 12, total: 128 },
  { name: "MarketReady HQ", desc: "Marketing and analytics production environment.", online: 4, total: 42 },
];

const NavItem = ({ icon: Icon, label, badge, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-bold transition-colors ${
      active ? "bg-[#f1edfa] text-[#6d3df5]" : "text-[#69657a] hover:bg-[#f4effc] hover:text-[#15131d]"
    }`}
  >
    <Icon size={18} />
    {label}
    {badge && (
      <span className="ml-auto bg-[#6d3df5] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
        {badge}
      </span>
    )}
  </button>
);

const Home = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Overview");
  
  // NEW STATE: Manage active view and channel
  const [activeView, setActiveView] = useState("overview"); // "overview" | "chat"
  const [activeChannel, setActiveChannel] = useState(null);

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const username = user?.username || "Alex Morgan"; // Fallback name
  const initial = username.charAt(0).toUpperCase();

  const [textChannels, setTextChannels] = useState([]);
  const [voiceChannels, setVoiceChannels] = useState([]);

  const [servers, setServers] = useState([]);
  const [selectedServerId, setSelectedServerId] = useState("");
  const [serversLoading, setServersLoading] = useState(true);
  const [serversError, setServersError] = useState("");
  const [channelsLoading, setChannelsLoading] = useState(false);

  useEffect(() => {
    getMyServers()
      .then((data) => {
        setServers(data);
        if (data.length > 0) setSelectedServerId(data[0]._id);
      })
      .catch((err) => setServersError(err.message))
      .finally(() => setServersLoading(false));
  }, []);

  useEffect(() => {
    if (selectedServerId) {
      setChannelsLoading(true);
      getChannelsInServer(selectedServerId)
        .then((data) => {
          setTextChannels(data.filter(c => c.type === "text" || !c.type));
          setVoiceChannels(data.filter(c => c.type === "voice"));
        })
        .catch((err) => console.error("Failed to fetch channels", err))
        .finally(() => setChannelsLoading(false));
    } else {
      setTextChannels([]);
      setVoiceChannels([]);
    }
  }, [selectedServerId]);

  // Creation logic (preserved)
  const [showCreateChannel, setShowCreateChannel] = useState(false);
  const [newChannelName, setNewChannelName] = useState("");
  const [newChannelType, setNewChannelType] = useState("text");
  const [creatingChannel, setCreatingChannel] = useState(false);
  const [createChannelError, setCreateChannelError] = useState("");

  const handleCreateChannel = async (e) => {
    e.preventDefault();
    setCreateChannelError("");
    if (!newChannelName.trim()) {
      setCreateChannelError("Channel name is required");
      return;
    }
    if (!selectedServerId) {
      setCreateChannelError("No server selected");
      return;
    }
    setCreatingChannel(true);
    try {
      const channel = await createChannel({
        name: newChannelName.trim(),
        serverId: selectedServerId,
        type: newChannelType,
      });
      if (newChannelType === "voice") {
        setVoiceChannels((prev) => [...prev, channel]);
      } else {
        setTextChannels((prev) => [...prev, channel]);
      }
      setNewChannelName("");
      setNewChannelType("text");
      setShowCreateChannel(false);
    } catch (err) {
      setCreateChannelError(err.message);
    } finally {
      setCreatingChannel(false);
    }
  };

  const [showCreateServer, setShowCreateServer] = useState(false);
  const [newServerName, setNewServerName] = useState("");
  const [creatingServer, setCreatingServer] = useState(false);
  const [createServerError, setCreateServerError] = useState("");

  const handleCreateServer = async (e) => {
    e.preventDefault();
    setCreateServerError("");
    if (newServerName.trim().length < 3) {
      setCreateServerError("Server name must be at least 3 characters");
      return;
    }
    setCreatingServer(true);
    try {
      const { server, defaultChannel } = await createServer({ name: newServerName.trim() });
      setServers((prev) => [...prev, server]);
      setSelectedServerId(server._id);
      if (defaultChannel) {
        if (defaultChannel.type === "voice") {
           setVoiceChannels([defaultChannel]);
        } else {
           setTextChannels([defaultChannel]);
        }
      }
      setNewServerName("");
      setShowCreateServer(false);
    } catch (err) {
      setCreateServerError(err.message);
    } finally {
      setCreatingServer(false);
    }
  };

  const handleChannelClick = (channelName) => {
    setActiveChannel(channelName);
    setActiveView("chat");
  };

  return (
    <div className="flex h-screen bg-[#fbfaff] font-geist overflow-hidden text-[#15131d]">
      
      {/* ── 1. Icon Rail (Far Left) ── */}
      <nav className="w-[72px] shrink-0 bg-white border-r border-[#eeeaf7] flex flex-col items-center py-5 gap-3">
        <div className="w-12 h-12 bg-[#6d3df5] rounded-2xl flex items-center justify-center text-white font-black text-xl cursor-pointer shadow-[0_8px_20px_rgba(109,61,245,0.3)]">
          *
        </div>
        <div className="w-8 h-px bg-[#eeeaf7] my-2" />
          {servers.map(server => (
            <button
              key={server._id}
              onClick={() => setSelectedServerId(server._id)}
              className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg relative cursor-pointer transition-colors ${
                selectedServerId === server._id 
                  ? "bg-[#15131d] text-white" 
                  : "bg-white text-[#69657a] hover:bg-[#eeeaf7]"
              }`}
            >
               {selectedServerId === server._id && <div className="w-6 h-6 bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] rounded-sm blur-[4px] absolute" />}
               <div className="relative z-10 font-bold">{server.name.charAt(0).toUpperCase()}</div>
            </button>
          ))}
          
          <div className="mt-auto flex flex-col gap-3">
          <button 
            onClick={() => setShowCreateServer(true)}
            className="w-12 h-12 rounded-full bg-[#fbfaff] border-2 border-dashed border-[#ddd6ef] text-[#6d3df5] hover:border-[#6d3df5] hover:bg-[#f1edfa] flex items-center justify-center transition-all cursor-pointer"
          >
            <Plus size={20} />
          </button>
          <button className="w-12 h-12 rounded-full bg-white text-[#69657a] hover:bg-[#eeeaf7] flex items-center justify-center transition-colors cursor-pointer">
            <Compass size={20} />
          </button>
          <button className="w-12 h-12 rounded-full bg-white text-[#69657a] hover:bg-[#eeeaf7] flex items-center justify-center transition-colors cursor-pointer mb-2">
            <Download size={20} />
          </button>
        </div>
      </nav>

      {/* ── 2. Channel Sidebar ── */}
      <aside className="w-64 shrink-0 bg-[#fcfbfe] border-r border-[#eeeaf7] flex flex-col">
        {/* Header */}
        <div className="h-14 px-4 border-b border-[#eeeaf7] flex items-center justify-between cursor-pointer hover:bg-white transition-colors">
          <h2 className="font-extrabold text-[#15131d]">Syncrova</h2>
          <ChevronDown size={18} className="text-[#69657a]" />
        </div>

        <div className="flex-1 overflow-y-auto pt-4 flex flex-col">
          <div className="px-3 mb-6 space-y-1">
             <NavItem icon={Server} label="Servers" active={activeView === "overview"} onClick={() => { setActiveView("overview"); setActiveChannel(null); }} />
             <NavItem icon={Inbox} label="Direct Messages" />
          </div>

          {/* Text Channels */}
          <div className="mb-6">
            <div className="flex items-center justify-between px-4 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#69657a] flex items-center gap-1">
                <ChevronDown size={12} /> Text Channels
              </span>
              <button
                onClick={() => setShowCreateChannel(true)}
                disabled={!selectedServerId}
                className="text-[#69657a] hover:text-[#6d3df5] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                title={selectedServerId ? "Create channel" : "No server available"}
              >
                <Plus size={14} />
              </button>
            </div>
            <div className="space-y-0.5 px-2">
              {textChannels.map((c) => (
                <button
                  key={c._id || c.name}
                  onClick={() => handleChannelClick(c.name)}
                  className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-[13px] font-bold transition-colors ${
                    activeChannel === c.name 
                      ? "bg-[#f1edfa] text-[#6d3df5]" 
                      : "text-[#69657a] hover:bg-white hover:text-[#15131d]"
                  }`}
                >
                  <Hash size={16} className={activeChannel === c.name ? "text-[#6d3df5]" : "text-[#94a3b8]"} />
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Voice Channels */}
          <div className="mb-6">
            <div className="flex items-center justify-between px-4 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#69657a] flex items-center gap-1">
                <ChevronDown size={12} /> Voice Channels
              </span>
              <button className="text-[#69657a] hover:text-[#6d3df5] transition-colors">
                <Plus size={14} />
              </button>
            </div>
            <div className="space-y-0.5 px-2">
              {voiceChannels.map((c) => (
                <button
                  key={c._id || c.name}
                  className="w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-[13px] font-bold text-[#69657a] hover:bg-white hover:text-[#15131d] transition-colors"
                >
                  <Mic size={16} className="text-[#94a3b8]" />
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Profile Area */}
        <div className="h-16 px-3 bg-[#f4effc]/50 border-t border-[#eeeaf7] flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer p-1 rounded-md hover:bg-white transition-colors">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#a586ff] to-[#6d3df5] flex items-center justify-center text-white text-xs font-bold">
              {initial}
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-[#15131d] leading-none mb-1">{username}</span>
              <span className="text-[10px] text-[#69657a] leading-none">#8509</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[#69657a]">
            <button className="p-1.5 hover:bg-white rounded-md hover:text-[#15131d]"><Mic size={16}/></button>
            <button onClick={() => navigate("/settings")} className="p-1.5 hover:bg-white rounded-md hover:text-[#15131d]"><Settings size={16}/></button>
          </div>
        </div>
      </aside>

      {/* ── Conditional Render: Chat vs Overview ── */}
      {activeView === "chat" ? (
        <>
          {/* ── 3. Main Chat Area ── */}
          <main className="flex-1 flex flex-col bg-white">
            {/* Header */}
            <header className="h-14 px-6 border-b border-[#eeeaf7] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Hash size={20} className="text-[#94a3b8]" />
                  <h1 className="font-extrabold text-[#15131d]">{activeChannel}</h1>
                </div>
                <div className="h-4 w-px bg-[#eeeaf7]" />
                <p className="text-xs text-[#69657a] truncate max-w-sm">
                  Main hub for team announcements and daily standups
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="relative">
                  <input type="text" placeholder="Search..." className="w-48 h-8 pl-8 pr-3 text-xs bg-[#f4effc] border border-[#ddd6ef] rounded-md focus:outline-none focus:border-[#6d3df5] focus:bg-white transition-all text-[#15131d]" />
                  <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
                </div>
                <div className="flex items-center gap-3 text-[#69657a]">
                  <Bell size={18} className="cursor-pointer hover:text-[#15131d]" />
                  <Pin size={18} className="cursor-pointer hover:text-[#15131d]" />
                  <Users size={18} className="cursor-pointer hover:text-[#15131d]" />
                  <HelpCircle size={18} className="cursor-pointer hover:text-[#15131d]" />
                </div>
              </div>
            </header>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col bg-white">
              <div className="flex justify-center mb-6">
                <button className="text-[11px] font-bold text-[#6d3df5] bg-[#f1edfa] px-3 py-1 rounded-full border border-[#ddd6ef] hover:bg-[#6d3df5] hover:text-white transition-colors">
                  Load older messages
                </button>
              </div>

              {/* Message 1 */}
              <div className="flex gap-4 mb-8">
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-[#f1edfa]">
                  <img src="https://ui-avatars.com/api/?name=Sarah+Chen&background=f1edfa&color=6d3df5" alt="Avatar" />
                </div>
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-bold text-[#15131d] hover:underline cursor-pointer">Sarah Chen</span>
                    <span className="text-[11px] font-medium text-[#94a3b8]">Today at 10:24 AM</span>
                  </div>
                  <p className="text-[#15131d] text-[13.5px] leading-relaxed">
                    Has everyone seen the updated Figma specs for the message lifecycle animations? I've added the hover states for edit and delete actions. <span className="text-[#6d3df5] bg-[#f1edfa] px-1 rounded cursor-pointer">@Design Team</span> let me know if you have feedback.
                  </p>
                </div>
              </div>

              {/* Date Divider */}
              <div className="flex items-center gap-4 mb-8">
                <div className="flex-1 h-px bg-[#eeeaf7]" />
                <span className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-widest">Yesterday</span>
                <div className="flex-1 h-px bg-[#eeeaf7]" />
              </div>

              {/* Message 2: Image Attachment */}
              <div className="flex gap-4 mb-8">
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-[#e0f2fe]">
                  <img src="https://ui-avatars.com/api/?name=Jordan+Peters&background=e0f2fe&color=0284c7" alt="Avatar" />
                </div>
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-bold text-[#15131d] hover:underline cursor-pointer">Jordan Peters</span>
                    <span className="text-[11px] font-medium text-[#94a3b8]">Yesterday at 4:15 PM</span>
                  </div>
                  <p className="text-[#15131d] text-[13.5px] leading-relaxed mb-3">
                    Check out these nebula-inspired color tokens for the new theme!
                  </p>
                  <div className="bg-[#fcfbfe] border border-[#eeeaf7] rounded-xl p-2 inline-block max-w-sm w-full shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-full h-40 bg-gradient-to-br from-[#111827] to-[#0f172a] rounded-lg mb-2 relative overflow-hidden flex items-center justify-center">
                       {/* Abstract waves SVG mockup */}
                       <svg viewBox="0 0 800 400" className="absolute inset-0 w-full h-full opacity-70">
                         <path d="M-100,100 C150,300 350,-100 500,100 C650,300 900,-50 900,-50 L900,500 L-100,500 Z" fill="none" stroke="#2dd4bf" strokeWidth="6" />
                         <path d="M-100,150 C200,350 400,-50 600,150 C800,350 900,50 900,50 L900,500 L-100,500 Z" fill="none" stroke="#818cf8" strokeWidth="6" />
                       </svg>
                    </div>
                    <div className="flex items-center justify-between px-1">
                       <div className="flex items-center gap-2">
                         <div className="w-6 h-6 rounded bg-[#f1edfa] flex items-center justify-center text-[#6d3df5]">
                           <ImageIcon size={12} />
                         </div>
                         <span className="text-xs font-bold text-[#15131d]">Indigo-Nebula-Tokens.png</span>
                       </div>
                       <button className="text-[#94a3b8] hover:text-[#6d3df5] p-1"><Download size={14} /></button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message 3: Code Block */}
              <div className="flex gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-[11px] shadow-sm">
                  JS
                </div>
                <div className="flex-1 max-w-2xl">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="font-bold text-[#15131d] hover:underline cursor-pointer">Bot-Deployer</span>
                    <span className="bg-[#6d3df5] text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">Bot</span>
                    <span className="text-[11px] font-medium text-[#94a3b8]">Yesterday at 5:00 PM</span>
                  </div>
                  <div className="bg-[#110e17] rounded-xl p-4 font-mono text-[13px] text-white/90 shadow-md">
                     <div className="text-[#c084fc]">const <span className="text-[#60a5fa]">syncrovaStatus</span> <span className="text-white">=</span> {'{'}</div>
                     <div className="pl-4">platform: <span className="text-[#34d399]">'Syncrova'</span>,</div>
                     <div className="pl-4">uptime: <span className="text-[#34d399]">'99.9%'</span>,</div>
                     <div className="pl-4">activeUsers: <span className="text-[#fba918]">12450</span></div>
                     <div>{'}'};</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="p-6 pt-0 bg-white">
              <div className="bg-[#fbfaff] border border-[#eeeaf7] rounded-xl flex items-center px-4 py-2.5 focus-within:ring-2 focus-within:ring-[#6d3df5]/20 focus-within:border-[#6d3df5] transition-all shadow-sm">
                <button className="w-7 h-7 rounded-full bg-[#f1edfa] text-[#6d3df5] flex items-center justify-center hover:bg-[#6d3df5] hover:text-white transition-colors shrink-0">
                  <Plus size={16} />
                </button>
                <input 
                  type="text" 
                  placeholder={`Message #${activeChannel}`} 
                  className="flex-1 bg-transparent px-4 py-2 text-sm text-[#15131d] placeholder-[#94a3b8] focus:outline-none" 
                />
                <div className="flex items-center gap-3 text-[#94a3b8] shrink-0">
                  <Gift size={20} className="cursor-pointer hover:text-[#15131d]" />
                  <Sticker size={20} className="cursor-pointer hover:text-[#15131d]" />
                  <Smile size={20} className="cursor-pointer hover:text-[#15131d]" />
                  <button className="w-8 h-8 rounded-lg bg-[#6d3df5] flex items-center justify-center text-white hover:bg-[#582fe0] transition-colors ml-1 shadow-md">
                    <Send size={14} className="ml-0.5" />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-1 mt-2 px-2 text-[10px] text-[#94a3b8]">
                <span>Enter to send • Shift + Enter for new line</span>
                <span className="mx-2 flex gap-1">
                  <div className="w-3 h-3 rounded-full bg-[#6d3df5] animate-pulse"></div>
                  Sarah and 2 others are typing...
                </span>
              </div>
            </div>
          </main>

          {/* ── 4. Members Sidebar (Far Right) ── */}
          <aside className="w-64 shrink-0 bg-[#fbfaff] border-l border-[#eeeaf7] flex flex-col">
            <div className="h-14 px-4 border-b border-[#eeeaf7] flex items-center justify-between">
              <h3 className="font-bold text-[11px] text-[#94a3b8] tracking-widest uppercase">Members — 14</h3>
              <X size={16} className="text-[#94a3b8] cursor-pointer hover:text-[#15131d]" />
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* Online */}
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#94a3b8] mb-3">Online — {team.length}</h4>
                <div className="space-y-1">
                  {team.map((member) => (
                    <div key={member.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white cursor-pointer group transition-colors border border-transparent hover:border-[#eeeaf7] hover:shadow-sm">
                      <div className="relative">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${member.color}`}>
                          {member.avatar}
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#34d399] border-2 border-[#fbfaff] group-hover:border-white rounded-full transition-colors" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#15131d] truncate group-hover:text-[#6d3df5] transition-colors">{member.name}</p>
                        <p className="text-[10px] text-[#69657a] truncate">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Away */}
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#94a3b8] mb-3">Away — {awayTeam.length}</h4>
                <div className="space-y-1">
                  {awayTeam.map((member) => (
                    <div key={member.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white cursor-pointer group transition-colors border border-transparent hover:border-[#eeeaf7] hover:shadow-sm">
                      <div className="relative">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${member.color}`}>
                          {member.avatar}
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#fba918] border-2 border-[#fbfaff] group-hover:border-white rounded-full transition-colors" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#15131d] truncate group-hover:text-[#6d3df5] transition-colors">{member.name}</p>
                        <p className="text-[10px] text-[#69657a] truncate">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Offline */}
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#94a3b8] mb-3">Offline — 8</h4>
                <div className="space-y-1 opacity-60">
                  {offlineTeam.map((member) => (
                    <div key={member.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white hover:opacity-100 cursor-pointer group transition-all border border-transparent hover:border-[#eeeaf7]">
                      <div className="relative">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${member.color}`}>
                          {member.avatar}
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#94a3b8] border-2 border-[#fbfaff] group-hover:border-white rounded-full transition-colors" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#15131d] truncate">{member.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-white border-t border-[#eeeaf7]">
              <button className="w-full flex items-center justify-center gap-2 py-2 bg-[#fbfaff] border border-[#ddd6ef] rounded-lg text-sm font-bold text-[#15131d] hover:bg-[#f1edfa] hover:text-[#6d3df5] hover:border-[#a586ff] transition-all shadow-sm">
                <Users size={16} /> Invite Members
              </button>
            </div>
          </aside>
        </>
      ) : (
        <>
          {/* ── Original Overview Main Content ── */}
          <main className="flex-1 overflow-y-auto bg-[#fbfaff]">
            <div className="flex items-center justify-between px-8 pt-6 pb-4 border-b border-[#eeeaf7] bg-white">
              <div className="flex items-center gap-8">
                {["Overview", "Network", "Deployments"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-sm font-extrabold pb-1.5 border-b-2 transition-colors ${
                      activeTab === tab
                        ? "text-[#6d3df5] border-[#6d3df5]"
                        : "text-[#69657a] border-transparent hover:text-[#15131d]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="relative w-72">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
                <input
                  type="text"
                  placeholder="Search resources..."
                  className="w-full pl-9 pr-3 py-2 bg-[#f4effc] border border-[#eeeaf7] rounded-lg text-sm text-[#15131d] placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#6d3df5]/30 focus:border-[#6d3df5] transition-all"
                />
              </div>
            </div>

            <div className="p-8 space-y-8 max-w-6xl mx-auto">
              {/* Welcome card */}
              <div className="rounded-2xl p-8 bg-gradient-to-br from-white to-[#fbfaff] border border-[#eeeaf7] shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#f1edfa] rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#059669] bg-[#d1fae5] px-2.5 py-1 rounded-full mb-6 border border-[#34d399]/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" /> All systems operational
                </span>
                <h1 className="text-3xl lg:text-[40px] font-extrabold text-[#15131d] mb-4 tracking-tight">Welcome back, {username}.</h1>
                <p className="text-[#69657a] max-w-xl mb-8 text-sm leading-relaxed">
                  You have 2 meetings starting soon and 12 unread alerts in the DesignOps workspace.
                </p>
                <div className="flex items-center gap-3 flex-wrap relative z-10">
                  <button className="inline-flex items-center gap-2 bg-[#6d3df5] hover:bg-[#582fe0] text-white text-sm font-bold px-5 py-3 rounded-xl shadow-[0_8px_20px_rgba(109,61,245,0.25)] hover:-translate-y-0.5 transition-all">
                    <Send size={15} /> Quick Message
                  </button>
                  <button className="inline-flex items-center gap-2 bg-white border border-[#ddd6ef] text-[#15131d] text-sm font-bold px-5 py-3 rounded-xl hover:bg-[#fbfaff] hover:border-[#a586ff] shadow-sm transition-all">
                    <Plus size={15} /> New Meeting
                  </button>
                  <button
                    onClick={() => setShowCreateServer(true)}
                    className="text-sm font-bold text-[#69657a] hover:text-[#6d3df5] px-4 transition-colors"
                  >
                    Create Server
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s) => (
                   <div key={s.label} className="bg-white border border-[#eeeaf7] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                     <div className="flex items-center justify-between mb-4">
                       <div className="w-10 h-10 rounded-xl bg-[#f1edfa] flex items-center justify-center text-[#6d3df5]">
                         <s.icon size={18} />
                       </div>
                       <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${s.danger ? "bg-[#ffe4e6] text-[#e11d48]" : "bg-[#f1edfa] text-[#6d3df5]"}`}>
                         {s.badge}
                       </span>
                     </div>
                     <p className="text-3xl font-black text-[#15131d] mb-1">{s.value}</p>
                     <p className="text-xs text-[#69657a] font-bold tracking-wide uppercase">{s.label}</p>
                   </div>
                ))}
              </div>

              {/* Schedule + clusters */}
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-extrabold text-[#15131d] mb-5 flex items-center gap-2 text-lg">
                    <Calendar size={20} className="text-[#a586ff]" /> Today's schedule
                  </h3>
                  <div className="space-y-3">
                     {/* Schedule Items Preserved */}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-extrabold text-[#15131d] flex items-center gap-2 text-lg">
                      <Server size={20} className="text-[#a586ff]" /> Core clusters
                    </h3>
                    <a href="#" className="text-xs font-bold text-[#6d3df5] hover:underline flex items-center gap-1">
                      View all <ArrowUpRight size={14} />
                    </a>
                  </div>
                    {servers.map((s) => (
                      <div key={s._id} className="bg-white border border-[#eeeaf7] rounded-2xl p-5 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <span className="w-12 h-12 rounded-xl bg-[#f4effc] flex items-center justify-center text-lg font-black text-[#6d3df5] shadow-inner">
                            {s.name.charAt(0).toUpperCase()}
                          </span>
                          <div>
                            <p className="font-bold text-[#15131d] text-base mb-1">{s.name}</p>
                            <span className="text-[10px] font-bold text-[#059669] bg-[#d1fae5] border border-[#34d399]/30 px-2 py-0.5 rounded-md uppercase tracking-wider">
                              Active
                            </span>
                          </div>
                        </div>
                        <button 
                          onClick={() => { setSelectedServerId(s._id); setShowCreateChannel(true); }}
                          className="flex items-center gap-1.5 text-xs font-bold text-[#6d3df5] bg-[#f1edfa] border border-[#ddd6ef] px-3 py-2 rounded-lg hover:bg-[#6d3df5] hover:text-white hover:border-[#6d3df5] transition-all shadow-sm"
                        >
                          <Plus size={14} /> Add Channel
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </main>

          {/* ── Original Overview Right Panel ── */}
          <aside className="w-72 shrink-0 border-l border-[#eeeaf7] bg-[#fbfaff] p-6 space-y-8 hidden xl:block overflow-y-auto">
             <div className="bg-white rounded-2xl p-5 border border-[#eeeaf7] shadow-sm">
                <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#94a3b8] mb-4">
                  Active Voice
                </h4>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-bold text-[#15131d] flex items-center gap-2">
                    <Mic size={16} className="text-[#059669]" /> General voice
                  </p>
                  <button className="text-[11px] font-bold text-white bg-[#6d3df5] px-3 py-1.5 rounded-lg hover:bg-[#582fe0] transition-colors shadow-sm">
                    Join
                  </button>
                </div>
                <div className="flex -space-x-2">
                  <span className="w-8 h-8 rounded-full bg-purple-100 border-2 border-white flex items-center justify-center text-xs font-bold text-purple-600">SC</span>
                  <span className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-xs font-bold text-blue-600">JP</span>
                  <span className="w-8 h-8 rounded-full bg-[#f4effc] border-2 border-white flex items-center justify-center text-xs font-bold text-[#69657a]">+12</span>
                </div>
             </div>
          </aside>
        </>
      )}

      {/* Modals for Create Channel/Server preserved */}
      {showCreateChannel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#15131d]/60 backdrop-blur-sm px-4">
          <div className="w-full max-w-sm bg-white border border-[#eeeaf7] rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-extrabold text-[#15131d] text-lg">Create channel</h3>
              <button
                onClick={() => setShowCreateChannel(false)}
                className="text-[#94a3b8] hover:text-[#15131d] bg-[#f4effc] rounded-full p-1 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateChannel} className="space-y-5">
              {servers.length > 1 && (
                <div>
                  <label className="block text-xs font-bold text-[#15131d] uppercase tracking-wide mb-2">Server</label>
                  <select
                    value={selectedServerId}
                    onChange={(e) => setSelectedServerId(e.target.value)}
                    className="w-full px-3 py-3 bg-white border border-[#ddd6ef] rounded-xl text-sm font-medium text-[#15131d] focus:outline-none focus:ring-4 focus:ring-[#6d3df5]/10 focus:border-[#6d3df5] shadow-sm transition-all"
                  >
                    {servers.map((s) => (
                      <option key={s._id} value={s._id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#15131d] uppercase tracking-wide mb-2">Channel name</label>
                <div className="relative">
                  <Hash size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
                  <input
                    autoFocus
                    type="text"
                    value={newChannelName}
                    onChange={(e) => setNewChannelName(e.target.value)}
                    placeholder="e.g. design-review"
                    className="w-full pl-11 pr-4 py-3 bg-white border border-[#ddd6ef] rounded-xl text-sm font-medium text-[#15131d] focus:outline-none focus:ring-4 focus:ring-[#6d3df5]/10 focus:border-[#6d3df5] shadow-sm transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#15131d] uppercase tracking-wide mb-2">Type</label>
                <div className="flex gap-2">
                  {["text", "voice"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNewChannelType(t)}
                      className={`flex-1 text-sm font-bold py-3 rounded-xl capitalize transition-colors border shadow-sm ${
                        newChannelType === t
                          ? "bg-[#f1edfa] text-[#6d3df5] border-[#6d3df5]"
                          : "bg-white text-[#69657a] border-[#ddd6ef] hover:border-[#a586ff]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {createChannelError && <p className="text-xs font-bold text-[#e11d48]">{createChannelError}</p>}
              {serversError && <p className="text-xs font-bold text-[#e11d48]">{serversError}</p>}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateChannel(false)}
                  className="flex-1 text-sm font-bold py-3.5 rounded-xl bg-white border border-[#ddd6ef] text-[#15131d] hover:bg-[#fbfaff] hover:border-[#a586ff] transition-all shadow-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creatingChannel || serversLoading}
                  className="flex-1 inline-flex items-center justify-center gap-2 text-sm font-bold py-3.5 rounded-xl bg-[#6d3df5] text-white hover:bg-[#582fe0] transition-all shadow-sm disabled:opacity-50"
                >
                  {creatingChannel && <Loader2 size={16} className="animate-spin" />}
                  {creatingChannel ? "Creating..." : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showCreateServer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#15131d]/60 backdrop-blur-sm px-4">
          <div className="w-full max-w-sm bg-white border border-[#eeeaf7] rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-extrabold text-[#15131d] text-lg">Create server</h3>
              <button
                onClick={() => setShowCreateServer(false)}
                className="text-[#94a3b8] hover:text-[#15131d] bg-[#f4effc] rounded-full p-1 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateServer} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-[#15131d] uppercase tracking-wide mb-2">Server name</label>
                <input
                  autoFocus
                  type="text"
                  value={newServerName}
                  onChange={(e) => setNewServerName(e.target.value)}
                  placeholder="e.g. Product Team"
                  className="w-full px-4 py-3 bg-white border border-[#ddd6ef] rounded-xl text-sm font-medium text-[#15131d] focus:outline-none focus:ring-4 focus:ring-[#6d3df5]/10 focus:border-[#6d3df5] shadow-sm transition-all"
                />
              </div>

              {createServerError && <p className="text-xs font-bold text-[#e11d48]">{createServerError}</p>}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateServer(false)}
                  className="flex-1 text-sm font-bold py-3.5 rounded-xl bg-white border border-[#ddd6ef] text-[#15131d] hover:bg-[#fbfaff] hover:border-[#a586ff] transition-all shadow-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creatingServer}
                  className="flex-1 inline-flex items-center justify-center gap-2 text-sm font-bold py-3.5 rounded-xl bg-[#6d3df5] text-white hover:bg-[#582fe0] transition-all shadow-sm disabled:opacity-50"
                >
                  {creatingServer && <Loader2 size={16} className="animate-spin" />}
                  {creatingServer ? "Creating..." : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
