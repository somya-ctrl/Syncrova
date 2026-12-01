import React from "react";
import { Link } from "react-router-dom";
import { Twitter, Linkedin, Github, ArrowRight, Sparkles } from "lucide-react";
import SyncrovaLogo from "../icons/SyncrovaLogo";

const Footer = () => {
  return (
    <footer
      id="about"
      className="bg-[#060608] text-white pt-24 pb-12 relative overflow-hidden"
    >
      {/* Subtle dashed divider matching Hero */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.14),rgba(255,255,255,0.14)_4px,transparent_4px,transparent_10px)]" />

      {/* Background radial glow matching Hero */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-white/[0.025] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-10 left-[44%] -translate-x-1/2 w-[260px] h-[200px] bg-orange-500/[0.04] blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* CTA Card */}
        <div className="mb-20 rounded-3xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-md px-6 py-14 sm:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-neutral-300 mb-6">
            <Sparkles size={13} className="text-orange-400" />
            <span>Start Building Together</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-normal mb-6 tracking-[-0.03em] leading-[1.12] text-white">
            Ready to <span className="font-medium text-orange-400">transform</span>
            <br className="hidden sm:block" /> your team's workflow?
          </h2>
          <p className="text-neutral-400 mb-9 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Join builders and product teams already using Syncrova to communicate, ship, and collaborate in real time.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/signup"
              className="group inline-flex items-center justify-center gap-2.5 w-full sm:w-auto bg-white text-black hover:bg-neutral-200 px-7 py-3.5 rounded-xl font-semibold text-sm tracking-tight shadow-[0_0_32px_rgba(255,255,255,0.22)] hover:shadow-[0_0_42px_rgba(255,255,255,0.38)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <span>Get Started for Free</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/[0.08] transition-all duration-200"
            >
              <span>Log In to Workspace</span>
            </Link>
          </div>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-14 border-t border-white/[0.08] pt-14">
          <div className="col-span-2 lg:col-span-2 pr-8">
            <Link to="/" className="inline-block mb-5" aria-label="Syncrova Home">
              <SyncrovaLogo textClassName="text-xl" />
            </Link>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-xs mb-7">
              The unified communication platform for modern teams. Bring conversations, channels, and voice rooms into one calm workspace.
            </p>
            <div className="flex gap-3">
              <a
                href="#programs"
                aria-label="Twitter"
                className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-neutral-400 hover:bg-white/[0.08] hover:text-white hover:border-white/20 transition-all"
              >
                <Twitter size={16} />
              </a>
              <a
                href="#community"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-neutral-400 hover:bg-white/[0.08] hover:text-white hover:border-white/20 transition-all"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="#resources"
                aria-label="GitHub"
                className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-neutral-400 hover:bg-white/[0.08] hover:text-white hover:border-white/20 transition-all"
              >
                <Github size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-5">
              Platform
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a
                  href="#programs"
                  className="text-neutral-400 hover:text-white text-sm transition-colors"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#community"
                  className="text-neutral-400 hover:text-white text-sm transition-colors"
                >
                  Team Chat
                </a>
              </li>
              <li>
                <a
                  href="#resources"
                  className="text-neutral-400 hover:text-white text-sm transition-colors"
                >
                  Channels
                </a>
              </li>
              <li>
                <Link
                  to="/home"
                  className="text-neutral-400 hover:text-white text-sm transition-colors"
                >
                  Workspace
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-5">
              Account
            </h4>
            <ul className="space-y-3.5">
              <li>
                <Link
                  to="/signup"
                  className="text-neutral-400 hover:text-white text-sm transition-colors"
                >
                  Sign Up
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="text-neutral-400 hover:text-white text-sm transition-colors"
                >
                  Log In
                </Link>
              </li>
              <li>
                <Link
                  to="/settings"
                  className="text-neutral-400 hover:text-white text-sm transition-colors"
                >
                  Settings
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-5">
              Resources
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a
                  href="#programs"
                  className="text-neutral-400 hover:text-white text-sm transition-colors"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="#community"
                  className="text-neutral-400 hover:text-white text-sm transition-colors"
                >
                  Privacy
                </a>
              </li>
              <li>
                <a
                  href="#resources"
                  className="text-neutral-400 hover:text-white text-sm transition-colors"
                >
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/[0.07] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-xs sm:text-sm">
            &copy; {new Date().getFullYear()} Syncrova Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs sm:text-sm text-neutral-500">
            <span className="inline-flex items-center gap-2 text-neutral-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              All systems operational
            </span>
            <span>English (US)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
