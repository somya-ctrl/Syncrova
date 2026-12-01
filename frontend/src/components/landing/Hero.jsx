import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import DotMatrixBackground from "./DotMatrixBackground";
import SyncrovaLogo from "../icons/SyncrovaLogo";

const navLinks = [
  { label: "Features", href: "#programs" },
  { label: "Team Chat", href: "#community" },
  { label: "Channels", href: "#resources" },
  { label: "About", href: "#about" },
];

const Hero = ({
  titleLine1 = "Sync Every Team",
  titleLine2 = "Ship Without Friction",
  subtitle = "Real-time servers, organized channels, and instant voice rooms—built so modern teams stay aligned and collaborate effortlessly.",
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section className="relative w-full bg-[#060608] text-white overflow-hidden min-h-[920px] lg:min-h-screen flex flex-col justify-between selection:bg-white selection:text-black">
      {/* Interactive Dot Matrix Canvas Background */}
      <DotMatrixBackground />

      {/* =========================================================
          TOP NAVBAR (Floats seamlessly on top of dot matrix canvas)
      ========================================================= */}
      <header className="relative z-20 w-full pt-4 sm:pt-6 px-4 sm:px-8 max-w-7xl mx-auto">
        <nav className="flex items-center justify-between h-14 sm:h-16 px-4 sm:px-6 rounded-2xl bg-white/[0.02] border border-white/[0.07] backdrop-blur-md">
          {/* Brand Logo */}
          <Link to="/" aria-label="Syncrova Home">
            <SyncrovaLogo />
          </Link>

          {/* Desktop Center Links */}
          <div className="hidden md:flex items-center gap-8 text-[13px] font-medium text-neutral-400">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-5">
            <Link
              to="/login"
              className="text-[13px] font-medium text-neutral-300 hover:text-white transition-colors duration-200"
            >
              Log In
            </Link>

            <Link
              to="/signup"
              className="group relative inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-black text-[13px] font-semibold tracking-tight shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:bg-neutral-200 hover:shadow-[0_0_28px_rgba(255,255,255,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <span>Get Started</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <Link
              to="/signup"
              className="px-3 py-1.5 rounded-lg bg-white text-black text-xs font-semibold shadow-sm"
            >
              Get Started
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-neutral-300 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mt-2 p-5 rounded-2xl bg-[#0c0c10]/95 border border-white/10 backdrop-blur-2xl space-y-4 shadow-2xl"
            >
              <div className="flex flex-col space-y-3 text-sm font-medium text-neutral-300">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-white py-1 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
                <Link
                  to="/login"
                  className="w-full py-2.5 text-center text-sm font-medium text-neutral-300 hover:text-white bg-white/5 rounded-xl transition"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 text-center text-sm font-semibold text-black bg-white rounded-xl shadow-lg hover:bg-neutral-200 transition"
                >
                  Get Started
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* =========================================================
          HERO CENTRAL CONTENT
      ========================================================= */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-12 sm:py-20 lg:py-24 text-center my-auto flex flex-col items-center justify-center">
        {/* Subtle pill badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-neutral-300 mb-8 backdrop-blur-md hover:bg-white/[0.08] transition-colors"
        >
          <Sparkles size={13} className="text-orange-400" />
          <span>Real-Time Team Communication Platform</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-normal tracking-[-0.035em] text-white leading-[1.08] sm:leading-[1.08] max-w-4xl mx-auto font-sans"
        >
          <span className="block font-normal text-white drop-shadow-sm">
            {titleLine1}
          </span>
          <span className="block font-medium text-white drop-shadow-sm mt-1 sm:mt-2">
            {titleLine2}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-8 max-w-xl mx-auto text-sm sm:text-base md:text-[17px] text-neutral-400 leading-relaxed font-normal"
        >
          {subtitle}
        </motion.p>

        {/* Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          {/* Primary Button: Get Started Free */}
          <Link
            to="/signup"
            className="group relative inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white text-black font-semibold text-sm tracking-tight shadow-[0_0_35px_rgba(255,255,255,0.25)] hover:shadow-[0_0_45px_rgba(255,255,255,0.45)] hover:bg-neutral-100 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            <span>Get Started Free</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          {/* Secondary Button: Explore Features */}
          <a
            href="#programs"
            className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-neutral-300 hover:text-white transition-colors duration-200"
          >
            <span>Explore Features</span>
            <ArrowRight
              size={14}
              className="text-neutral-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>

      {/* =========================================================
          BOTTOM TRUST BAR / SOCIAL PROOF
      ========================================================= */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-10 sm:pb-14 pt-4">
        <div className="flex flex-col items-center gap-6">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-neutral-500 text-center">
            TRUSTED BY PRODUCT &amp; ENGINEERING TEAMS AT
          </p>

          {/* Minimalist Monochrome Company Badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 text-neutral-400 opacity-60 hover:opacity-90 transition-opacity duration-300">
            {/* OpenAI */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider hover:text-white transition-colors">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7466-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1683a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4947zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1683a.0757.0757 0 0 1-.071 0l-4.8303-2.7866A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.6669zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.6606v.0252zm-12.641 4.1348l-2.02-1.1636a.0804.0804 0 0 1-.038-.0568V6.0747a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L6.704 5.4597a.7948.7948 0 0 0-.3927.6813v6.7274zm2.0343-1.4389l3.701-2.1332 3.701 2.1332v4.2664l-3.701 2.1332-3.701-2.1332z" />
              </svg>
              <span>OpenAI</span>
            </div>

            {/* GitHub */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider hover:text-white transition-colors">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </div>

            {/* Vercel */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider hover:text-white transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 22.525H0l12-21.05 12 21.05z" />
              </svg>
              <span>Vercel</span>
            </div>

            {/* Supabase */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider hover:text-white transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M21.362 9.354H12V.396a.396.396 0 0 0-.716-.233L2.21 12.82a.792.792 0 0 0 .616 1.265H12v8.958a.396.396 0 0 0 .716.233l9.074-12.657a.792.792 0 0 0-.428-1.265z" />
              </svg>
              <span>Supabase</span>
            </div>

            {/* Linear */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider hover:text-white transition-colors">
              <span className="w-2.5 h-2.5 rounded-sm bg-neutral-400" />
              <span>Linear</span>
            </div>

            {/* Y Combinator */}
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider hover:text-white transition-colors">
              <span className="w-4 h-4 rounded-sm bg-orange-500 text-black flex items-center justify-center font-bold text-[10px]">
                Y
              </span>
              <span>Combinator</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
