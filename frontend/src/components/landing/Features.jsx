import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MessageCircle,
  FileText,
  Hash,
  ArrowRight,
  MessageSquare,
  Users,
  Send,
  Image as ImageIcon,
  Mic,
  Sparkles,
  Check,
} from "lucide-react";

const FeatureMockup1 = () => {
  return (
    <div className="relative mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-[#0b0b0f]/95 shadow-[0_25px_80px_rgba(0,0,0,0.85)] overflow-hidden backdrop-blur-xl">
      {/* Subtle top highlight */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Header */}
      <div className="flex h-14 items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.06] border border-white/10 text-orange-400">
            <Hash size={14} />
          </div>
          <span className="text-sm font-medium text-white tracking-tight">
            project-launch
          </span>
        </div>
        <div className="flex items-center gap-2 text-neutral-400 text-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <Users size={14} />
          <span>12</span>
        </div>
      </div>

      <div className="p-6 flex flex-col items-center">
        <div className="w-11 h-11 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-orange-400 mb-4 shadow-inner">
          <FileText size={20} />
        </div>
        <h3 className="text-sm font-medium mb-6 text-white text-center tracking-tight">
          Project Launch Workflow
        </h3>

        <div className="w-full space-y-2.5 mb-8">
          <div className="w-full flex items-center justify-between bg-white/[0.03] border border-white/[0.07] hover:border-white/20 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium text-neutral-300 transition-colors">
            <span>Design Updates</span>
            <ArrowRight size={15} className="text-neutral-500" />
          </div>
          <div className="w-full flex items-center justify-between bg-white text-black rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold shadow-[0_0_25px_rgba(255,255,255,0.2)]">
            <span>Marketing Assets</span>
            <ArrowRight size={15} className="text-black/70" />
          </div>
          <div className="w-full flex items-center justify-between bg-white/[0.03] border border-white/[0.07] hover:border-white/20 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium text-neutral-300 transition-colors">
            <span>Development Status</span>
            <ArrowRight size={15} className="text-neutral-500" />
          </div>
        </div>

        <div className="w-full border-t border-white/[0.07] pt-4">
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-1.5 pl-3">
            <MessageSquare size={14} className="text-neutral-500 shrink-0" />
            <input
              type="text"
              placeholder="Message #project-launch"
              className="flex-1 bg-transparent text-xs text-neutral-200 outline-none placeholder:text-neutral-500"
              readOnly
            />
            <span className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-[10px] font-semibold text-black">
              Send <Send size={10} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureMockup2 = () => {
  return (
    <div className="relative mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-[#0b0b0f]/95 shadow-[0_25px_80px_rgba(0,0,0,0.85)] overflow-hidden backdrop-blur-xl">
      {/* Subtle top highlight */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Header */}
      <div className="flex h-14 items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.06] border border-white/10 text-orange-400">
            <Hash size={14} />
          </div>
          <span className="text-sm font-medium text-white tracking-tight">
            design-team
          </span>
        </div>
        <div className="flex items-center gap-2 text-neutral-400 text-xs">
          <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[10px] text-neutral-300">
            Live Thread
          </span>
        </div>
      </div>

      <div className="p-6 min-h-[340px] flex flex-col justify-between gap-5">
        <div className="space-y-5">
          {/* User Msg */}
          <div className="flex flex-row-reverse gap-3 items-start">
            <div className="h-7 w-7 shrink-0 rounded-full bg-gradient-to-br from-orange-400 to-amber-600 flex items-center justify-center text-[10px] font-bold text-black">
              AM
            </div>
            <div className="rounded-2xl rounded-tr-sm bg-white text-black px-4 py-3 text-xs font-medium shadow-[0_8px_25px_rgba(255,255,255,0.12)] leading-relaxed max-w-[80%]">
              Has everyone reviewed the latest UI layouts for the new Syncrova workspace?
            </div>
          </div>

          {/* Team Msg */}
          <div className="flex gap-3 items-start">
            <div className="h-7 w-7 shrink-0 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[10px] font-semibold text-white">
              SC
            </div>
            <div className="rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.04] p-3.5 max-w-[85%]">
              <div className="flex gap-2.5">
                <div className="h-20 w-24 bg-gradient-to-br from-neutral-800 to-neutral-900 border border-white/10 rounded-xl flex items-center justify-center text-orange-400/80">
                  <ImageIcon size={16} />
                </div>
                <div className="h-20 w-24 bg-gradient-to-br from-orange-500/20 to-neutral-900 border border-orange-400/20 rounded-xl flex items-center justify-center text-white/70">
                  <ImageIcon size={16} />
                </div>
              </div>
              <p className="text-[11px] text-neutral-400 mt-3 leading-relaxed">
                Layouts look super clean. I added inline feedback on the voice channel cards and live thread states.
              </p>
            </div>
          </div>
        </div>

        {/* Typing indicator */}
        <div className="flex items-center gap-2 text-[11px] text-neutral-500 pt-2 border-t border-white/[0.06]">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
          <span>Sarah and 2 others are collaborating...</span>
        </div>
      </div>
    </div>
  );
};

const featureCards = [
  {
    icon: MessageCircle,
    title: "Real-time Messaging",
    description:
      "Connect instantly with your team through low-latency direct messages and channels. Keep momentum without context switching.",
  },
  {
    icon: FileText,
    title: "File Sharing & Collab",
    description:
      "Share builds, screenshots, and documents directly inside your workspace with instant previews across every device.",
  },
  {
    icon: Hash,
    title: "Organized Channels",
    description:
      "Keep conversations focused with dedicated servers and channels tailored to each product, sprint, or community.",
  },
  {
    icon: Mic,
    title: "Voice & Video Calls",
    description:
      "Drop into crystal-clear WebRTC voice rooms and video syncs in one click—built for rapid pairing and team standups.",
  },
];

const Features = () => {
  return (
    <div className="relative bg-[#060608] text-white overflow-hidden">
      {/* Subtle dashed section divider matching Hero top border */}
      <div className="w-full h-[1px] bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.12),rgba(255,255,255,0.12)_4px,transparent_4px,transparent_10px)]" />

      {/* SECTION 1: Platform Features */}
      <section id="programs" className="relative py-24 sm:py-32">
        {/* Ambient radial glow */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[720px] h-[340px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-neutral-300 mb-6 backdrop-blur-md">
              <Sparkles size={13} className="text-orange-400" />
              <span>Syncrova Platform Capabilities</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.03em] text-white leading-[1.12] max-w-3xl">
              Everything Your Team Needs,
              <span className="block font-medium text-neutral-300 mt-1">
                Built for Speed and Flow
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-sm sm:text-base text-neutral-400 leading-relaxed">
              A focused communication stack combining structured servers, real-time messaging, and instant voice channels.
            </p>
          </motion.div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
            {featureCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative bg-white/[0.025] hover:bg-white/[0.045] border border-white/[0.08] hover:border-white/20 p-7 rounded-2xl transition-all duration-300 text-left overflow-hidden backdrop-blur-sm flex flex-col justify-between"
                >
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-orange-500/[0.06] rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-white group-hover:text-orange-400 group-hover:border-orange-400/30 mb-7 transition-colors duration-300">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-semibold text-lg mb-3 text-white tracking-tight">
                      {card.title}
                    </h3>
                    <p className="text-neutral-400 text-sm leading-relaxed mb-7">
                      {card.description}
                    </p>
                  </div>

                  <Link
                    to="/signup"
                    className="relative z-10 text-xs font-medium text-neutral-300 group-hover:text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Explore feature</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-1 text-orange-400"
                    />
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-14"
          >
            <Link
              to="/signup"
              className="group inline-flex items-center gap-2.5 bg-white text-black hover:bg-neutral-200 px-7 py-3.5 rounded-xl font-semibold text-sm tracking-tight shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <span>Get Started for Free</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* SECTION 2: Unified Team Chat */}
      <section id="community" className="relative py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            {/* Mockup Left */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-orange-500/[0.04] rounded-full blur-[90px] pointer-events-none" />
              <FeatureMockup1 />
            </motion.div>

            {/* Text Right */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-neutral-300 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                <span>Work Faster With Syncrova</span>
              </div>

              <h2 className="text-3xl sm:text-[42px] font-normal mb-6 text-white leading-[1.14] tracking-[-0.03em]">
                Communicate Smarter, Not Harder:
                <span className="block font-medium text-neutral-300 mt-1">
                  Unified Team Chat
                </span>
              </h2>

              <p className="text-neutral-400 mb-5 text-base leading-relaxed">
                Say goodbye to scattered threads and hello to instant, organized communication. Syncrova brings your servers, channels, and teammates together in one focused workspace.
              </p>
              <p className="text-neutral-400 mb-9 text-base leading-relaxed">
                Seamlessly integrated into your daily build cycle, Syncrova combines structured channel hierarchies, rich file sharing, and real-time presence.
              </p>

              <Link
                to="/signup"
                className="group inline-flex items-center gap-2.5 bg-white text-black hover:bg-neutral-200 px-7 py-3.5 rounded-xl font-semibold text-sm tracking-tight shadow-[0_0_28px_rgba(255,255,255,0.2)] transition-all duration-200"
              >
                <span>Create Your Workspace</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* SECTION 3: Organized Conversations */}
      <section id="resources" className="relative py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            {/* Text Left */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="order-2 lg:order-1"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-neutral-300 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Collaborate Securely</span>
              </div>

              <h2 className="text-3xl sm:text-[42px] font-normal mb-6 text-white leading-[1.14] tracking-[-0.03em]">
                Elevate Team Productivity
                <span className="block font-medium text-neutral-300 mt-1">
                  with Organized Conversations
                </span>
              </h2>

              <p className="text-neutral-400 mb-5 text-base leading-relaxed">
                Keep everyone aligned with dedicated channels, live voice syncs, and clear status indicators so key decisions never get buried in noise.
              </p>
              <p className="text-neutral-400 mb-8 text-base leading-relaxed">
                Built for distributed builders and hybrid teams—experience reliable real-time messaging across time zones and devices.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Instant Socket-powered delivery",
                  "Dedicated text & voice servers",
                  "Sub-50ms real-time presence",
                  "Zero-clutter workspace focus",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-neutral-300 bg-white/[0.02] border border-white/[0.06] rounded-xl px-3.5 py-2.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-white/[0.06] flex items-center justify-center text-orange-400 shrink-0">
                      <Check size={12} />
                    </span>
                    <span className="text-xs sm:text-[13px]">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Mockup Right */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative order-1 lg:order-2"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-white/[0.03] rounded-full blur-[90px] pointer-events-none" />
              <FeatureMockup2 />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
