import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { GithubIcon, EyeIcon, MailIcon, LockIcon, UserIcon } from "../components/icons/AuthIcons";
import SyncrovaLogo from "../components/icons/SyncrovaLogo";

export default function SignupPage() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");

    if (!formData.terms) {
      setErrorMessage("Please accept Terms and Conditions");
      return;
    }

    setLoading(true);

    try {
      const apiUrl = import.meta.env.DEV
        ? "http://localhost:5000/api/auth/signup"
        : "https://syncrova-z7sn.onrender.com/api/auth/signup";

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors && Array.isArray(data.errors)) {
          const validationMessages = data.errors.map((err) => err.message).join(" | ");
          throw new Error(validationMessages);
        }
        throw new Error(data.error || data.message || "Signup failed");
      }

      if (data.accesstoken) {
        localStorage.setItem("token", data.accesstoken);
      }

      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      setSuccessMessage("Account created successfully! Redirecting...");

      setTimeout(() => {
        navigate("/home");
      }, 2000);
    } catch (error) {
      console.error(error);
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#060608] text-white selection:bg-white selection:text-black">
      {/* ── Left Branding Panel ── */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden border-r border-white/[0.08] bg-[#060608]">
        {/* Subtle ambient radial glows */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_35%,rgba(30,27,45,0.4)_0%,rgba(6,6,8,0.95)_70%,#060608_100%)] pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-[420px] h-[320px] bg-white/[0.025] rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-[260px] h-[220px] bg-orange-500/[0.04] rounded-full blur-[90px] pointer-events-none" />

        {/* Top Brand Link */}
        <div className="relative z-10">
          <Link to="/" aria-label="Syncrova Home">
            <SyncrovaLogo textClassName="text-xl" />
          </Link>
        </div>

        {/* Center Content */}
        <div className="relative z-10 max-w-lg mx-auto my-auto">
          <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium bg-white/[0.04] text-neutral-300 border border-white/10 backdrop-blur-md mb-8">
            <Sparkles size={13} className="text-orange-400" />
            <span>Built for Modern Teams</span>
          </div>

          <h1 className="text-4xl xl:text-[52px] font-normal text-white leading-[1.1] tracking-[-0.03em] mb-6">
            Launch your team&apos;s{" "}
            <span className="font-medium text-orange-400">
              unified workspace
            </span>
            .
          </h1>

          <p className="text-base text-neutral-400 leading-relaxed mb-10">
            Create servers, organize channels, and collaborate through real-time messaging and voice rooms—all in one place.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="p-5 bg-white/[0.03] border border-white/[0.08] backdrop-blur-md rounded-2xl">
              <div className="text-3xl font-semibold text-white tracking-tight mb-1">99.9%</div>
              <div className="text-xs font-medium text-neutral-400">System Uptime</div>
            </div>
            <div className="p-5 bg-white/[0.03] border border-white/[0.08] backdrop-blur-md rounded-2xl">
              <div className="text-3xl font-semibold text-white tracking-tight mb-1">Instant</div>
              <div className="text-xs font-medium text-neutral-400">Channel Setup</div>
            </div>
          </div>

          <div className="space-y-3.5">
            {[
              "Onboard your whole team in minutes",
              "Real-time messaging, file sharing & voice calls",
              "Free to start — no credit card required",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-5 h-5 shrink-0 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-orange-400">
                  <Check size={12} />
                </div>
                <p className="text-neutral-300 text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Status */}
        <div className="relative z-10 flex items-center justify-between text-xs text-neutral-500">
          <span className="inline-flex items-center gap-2 text-neutral-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            All systems operational
          </span>
          <span>Syncrova Workspace</span>
        </div>
      </div>

      {/* ── Right Form Panel ── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 sm:px-12 md:px-20 relative bg-[#060608] overflow-hidden">
        {/* Subtle ambient glow */}
        <div className="absolute top-1/4 right-1/4 w-[380px] h-[380px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-[280px] h-[280px] bg-orange-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

        <div className="w-full max-w-md relative z-10">
          {/* Mobile logo */}
          <div className="flex items-center justify-between mb-10 lg:hidden">
            <Link to="/" aria-label="Syncrova Home">
              <SyncrovaLogo textClassName="text-xl" />
            </Link>
            <Link to="/" className="text-xs text-neutral-400 hover:text-white transition-colors">
              Back to Home
            </Link>
          </div>

          <div className="mb-8 text-center lg:text-left">
            <h2 className="text-3xl lg:text-[38px] font-normal text-white mb-2.5 tracking-[-0.03em]">
              Create an Account
            </h2>
            <p className="text-sm sm:text-base text-neutral-400">
              Start collaborating with your team in seconds.
            </p>
          </div>

          {/* Social buttons */}
          <div className="space-y-3 mb-7">
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 px-5 py-3 bg-white/[0.04] border border-white/10 rounded-xl text-sm font-medium text-neutral-200 hover:bg-white/[0.08] hover:border-white/20 hover:text-white active:scale-[0.99] transition-all"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z"
                />
              </svg>
              Continue with Google
            </button>

            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 px-5 py-3 bg-white/[0.04] border border-white/10 rounded-xl text-sm font-medium text-neutral-200 hover:bg-white/[0.08] hover:border-white/20 hover:text-white active:scale-[0.99] transition-all"
            >
              <GithubIcon />
              Continue with GitHub
            </button>
          </div>

          {/* Divider */}
          <div className="relative mb-7">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/[0.08]" />
            </div>
            <div className="relative flex justify-center text-[11px] font-medium uppercase tracking-widest">
              <span className="px-4 bg-[#060608] text-neutral-500">Or continue with email</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label htmlFor="username" className="block text-xs font-medium text-neutral-300 mb-2">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500">
                  <UserIcon />
                </span>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  placeholder="Alex Morgan"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 bg-white/[0.04] border border-white/10 rounded-xl text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/30 transition-all"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-neutral-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500">
                  <MailIcon />
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 bg-white/[0.04] border border-white/10 rounded-xl text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/30 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs font-medium text-neutral-300 mb-2">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500">
                  <LockIcon />
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-11 pr-11 py-3 bg-white/[0.04] border border-white/10 rounded-xl text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/30 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white transition-colors"
                  aria-label="Toggle password visibility"
                >
                  <EyeIcon open={showPassword} />
                </button>
              </div>
              <p className="text-[11px] text-neutral-500 mt-2 pl-1">
                Must be at least 8 characters with one special symbol.
              </p>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-2.5 pt-1">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                checked={formData.terms}
                onChange={handleChange}
                className="w-4 h-4 mt-0.5 rounded border-white/20 bg-white/5 accent-white cursor-pointer shrink-0"
              />
              <label htmlFor="terms" className="text-xs sm:text-sm text-neutral-400 leading-relaxed cursor-pointer select-none">
                I agree to the{" "}
                <a href="#" className="text-white font-medium hover:text-orange-400 transition-colors">
                  Terms and Conditions
                </a>{" "}
                and{" "}
                <a href="#" className="text-white font-medium hover:text-orange-400 transition-colors">
                  Privacy Policy
                </a>
                .
              </label>
            </div>

            {/* Success Message */}
            {successMessage && (
              <div className="flex items-center gap-3 p-3.5 text-sm font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl">
                <Check size={18} className="text-emerald-400 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* Error Message */}
            {errorMessage && (
              <div className="flex items-center gap-3 p-3.5 text-sm font-medium text-rose-300 bg-rose-500/10 border border-rose-500/25 rounded-xl">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-rose-400">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`group w-full py-3.5 mt-2 text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 ${
                loading
                  ? "bg-white/40 text-black/70 cursor-not-allowed"
                  : "bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:bg-neutral-200 hover:shadow-[0_0_40px_rgba(255,255,255,0.35)] hover:scale-[1.01] active:scale-[0.99]"
              }`}
            >
              <span>{loading ? "Creating Account..." : "Create Account"}</span>
              {!loading && (
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              )}
            </button>
          </form>

          {/* Login link */}
          <p className="mt-7 text-center text-sm text-neutral-400">
            Already have an account?{" "}
            <Link to="/login" className="text-white font-medium hover:text-orange-400 transition-colors">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
