import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../api/api";
import {
  FaSignInAlt,
  FaUserPlus,
  FaEnvelope,
  FaLock,
  FaUser,
  FaEye,
  FaEyeSlash,
  FaBookOpen,
  FaHandsHelping,
  FaLeaf,
  FaShieldAlt,
  FaCheckCircle,
  FaArrowRight,
  FaFacebookF,
} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

/* Custom Hanging Brass Lantern SVG */
const HangingLantern = ({ className = "" }) => (
  <svg
    viewBox="0 0 100 220"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Chain */}
    <line x1="50" y1="0" x2="50" y2="58" stroke="#8a6418" strokeWidth="3" strokeDasharray="5 3" />
    {/* Top Cap */}
    <path d="M35 68 Q50 48 65 68 Z" fill="#c9972c" stroke="#785310" strokeWidth="2" />
    <rect x="28" y="68" width="44" height="7" rx="3" fill="#e2b44b" stroke="#785310" strokeWidth="1.5" />
    {/* Glowing Glass Body */}
    <path
      d="M31 75 L69 75 L76 125 L66 168 L34 168 L24 125 Z"
      fill="url(#lanternGlow)"
      stroke="#9a6e17"
      strokeWidth="2.5"
    />
    {/* Inner Lattice */}
    <path d="M50 75 L50 168 M31 122 L69 122" stroke="#9a6e17" strokeWidth="1.5" opacity="0.7" />
    <circle cx="50" cy="122" r="14" fill="#fff6c7" opacity="0.85" />
    {/* Bottom Base & Finial */}
    <rect x="31" y="168" width="38" height="7" rx="3" fill="#d6a539" stroke="#785310" strokeWidth="1.5" />
    <path d="M38 175 L62 175 L50 198 Z" fill="#b88420" />
    <circle cx="50" cy="203" r="4" fill="#d6a539" />
    <defs>
      <radialGradient id="lanternGlow" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#fff9d2" />
        <stop offset="55%" stopColor="#f5c654" />
        <stop offset="100%" stopColor="#c48a1e" />
      </radialGradient>
    </defs>
  </svg>
);

/* Golden Mosque Silhouette inside Arch */
const GoldenMosqueGraphic = () => (
  <svg
    viewBox="0 0 260 110"
    className="w-44 sm:w-52 h-auto mx-auto"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="goldDome" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fff3b8" />
        <stop offset="50%" stopColor="#e5be53" />
        <stop offset="100%" stopColor="#b0811e" />
      </linearGradient>
    </defs>
    {/* Crescent */}
    <path
      d="M130 6 C124 6 120 11 120 16 C120 21 124 26 130 26 C126 24 124 20 124 16 C124 12 126 8 130 6 Z"
      fill="#fff3b8"
    />
    <line x1="126" y1="25" x2="126" y2="34" stroke="#ebd082" strokeWidth="2" />
    {/* Main Central Dome */}
    <path
      d="M92 68 C92 44 112 34 126 32 C140 34 160 44 160 68 Z"
      fill="url(#goldDome)"
    />
    {/* Side Small Domes */}
    <path d="M64 76 C64 62 74 56 80 55 C86 56 96 62 96 76 Z" fill="url(#goldDome)" opacity="0.9" />
    <path d="M156 76 C156 62 166 56 172 55 C178 56 188 62 188 76 Z" fill="url(#goldDome)" opacity="0.9" />
    {/* Left & Right Minarets */}
    <rect x="44" y="46" width="8" height="58" fill="url(#goldDome)" />
    <path d="M42 46 L48 34 L54 46 Z" fill="#fff3b8" />
    <rect x="200" y="46" width="8" height="58" fill="url(#goldDome)" />
    <path d="M198 46 L204 34 L210 46 Z" fill="#fff3b8" />
    {/* Mosque Base & Arches */}
    <rect x="56" y="74" width="140" height="30" rx="2" fill="url(#goldDome)" />
    <path d="M116 104 V88 Q126 80 136 88 V104 Z" fill="#07311e" />
    <path d="M96 104 V91 Q103 85 110 91 V104 Z" fill="#07311e" />
    <path d="M142 104 V91 Q149 85 156 91 V104 Z" fill="#07311e" />
    <path d="M74 104 V92 Q80 87 86 92 V104 Z" fill="#07311e" />
    <path d="M166 104 V92 Q172 87 178 92 V104 Z" fill="#07311e" />
  </svg>
);

function AuthPage({ initialMode = "login" }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState(initialMode); // "login" | "register"

  // Login State
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Register State
  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Alerts
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setSuccess("");
  };

  const handleLoginChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (error) setError("");
    if (success) setSuccess("");
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError("");
    if (success) setSuccess("");
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    if (!loginData.email.trim() || !loginData.password) {
      setError("Please enter your Email Address and Password.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const data = await loginUser({
        email: loginData.email.trim(),
        password: loginData.password,
      });

      if (!data?.token || !data?.user) {
        throw new Error(data?.message || "Login response is invalid.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("role", data.user.role);

      setSuccess(data.message || "Login successful!");

      if (data.user.role === "admin") {
        navigate("/admindashboard");
      } else if (data.user.role === "user") {
        navigate("/");
      } else {
        navigate("/auth");
      }
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();

    if (
      !registerData.username.trim() ||
      !registerData.email.trim() ||
      !registerData.password ||
      !registerData.confirmPassword
    ) {
      setError("Please fill in Username, Email, Password and Confirm Password.");
      return;
    }

    if (registerData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (registerData.password !== registerData.confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const data = await registerUser({
        username: registerData.username.trim(),
        email: registerData.email.trim(),
        password: registerData.password,
      });

      setLoginData({
        email: registerData.email.trim(),
        password: "",
        rememberMe: false,
      });

      setRegisterData({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setMode("login");
      setSuccess(data.message || "Registration successful! Please login.");
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#eef3ec] font-sans flex flex-col justify-between select-none">
      {/* FULL BACKGROUND MOSQUE COURTYARD IMAGE */}
      <div
        className="pointer-events-none fixed inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=2000&auto=format&fit=crop')`,
        }}
      />
      {/* Soft Bright Courtyard Atmospheric Overlay */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#f3f7ee]/75 via-[#f7f5eb]/65 to-[#e5ebe0]/85 backdrop-blur-[1.5px]" />

      {/* TOP DECORATIVE HANGING LANTERNS (Desktop) */}
      <HangingLantern className="pointer-events-none hidden md:block fixed top-0 left-[4%] lg:left-[6%] w-16 lg:w-20 z-20 drop-shadow-xl" />
      <HangingLantern className="pointer-events-none hidden md:block fixed top-0 right-[4%] lg:right-[6%] w-16 lg:w-20 z-20 drop-shadow-xl" />

      {/* CENTER MAIN CONTAINER */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center px-3 pt-10 pb-6 sm:px-6">
        <div className="relative w-full max-w-[960px] flex flex-col lg:flex-row items-stretch">
          {/* LEFT POINTED ISLAMIC ARCH PANEL (Overlapping & Raised at Top) */}
          <div className="relative z-20 w-full lg:w-[41%] lg:-mr-4 lg:-mt-7 lg:-mb-2 flex justify-center">
            <div className="relative w-full max-w-[390px] lg:max-w-none flex flex-col">
              {/* Top Pointed Islamic Dome Cap */}
              <div className="relative w-full h-16 sm:h-20 overflow-visible flex items-end justify-center">
                <svg
                  viewBox="0 0 400 95"
                  className="w-full h-full block drop-shadow-md"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="archGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#0e4d30" />
                      <stop offset="100%" stopColor="#093c24" />
                    </linearGradient>
                  </defs>
                  {/* Pointed Islamic Arch Fill */}
                  <path
                    d="M 4 95 C 4 58, 70 35, 145 20 C 175 13, 192 6, 200 2 C 208 6, 225 13, 255 20 C 330 35, 396 58, 396 95 Z"
                    fill="url(#archGrad)"
                  />
                  {/* Thick Gold Arch Border */}
                  <path
                    d="M 4 95 C 4 58, 70 35, 145 20 C 175 13, 192 6, 200 2 C 208 6, 225 13, 255 20 C 330 35, 396 58, 396 95"
                    fill="none"
                    stroke="#d4af37"
                    strokeWidth="4.5"
                  />
                </svg>
              </div>

              {/* Arch Main Body */}
              <div className="relative flex-grow bg-gradient-to-b from-[#093c24] via-[#07301d] to-[#052415] border-x-[3.5px] border-b-[3.5px] border-[#d4af37] rounded-b-[24px] shadow-[0_20px_50px_rgba(3,30,19,0.45)] flex flex-col justify-between overflow-hidden text-white text-center">
                {/* Top Mosque Illustration + Title */}
                <div className="px-5 pt-1 pb-3 relative z-10">
                  <GoldenMosqueGraphic />

                  <h2 className="font-serif text-[26px] sm:text-[29px] font-bold tracking-wide text-[#fffdf6] leading-tight -mt-1">
                    Khanqah-e-Tariqi
                  </h2>
                  <p className="text-xs sm:text-[13px] text-[#e7d08a] font-medium mt-0.5">
                    Ruhani Ilaj &amp; Spiritual Guidance
                  </p>

                  {/* Gold Ornamental Flourish */}
                  <div className="my-2.5 flex items-center justify-center gap-2">
                    <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#d4af37]" />
                    <span className="text-xs text-[#ebd082]">❧ ❖ ☙</span>
                    <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#d4af37]" />
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[27px] font-bold text-[#fffaf0] mt-1">
                    {mode === "login" ? "Welcome Back!" : "Welcome!"}
                  </h3>
                  <p className="mt-1.5 mx-auto max-w-[240px] text-xs sm:text-[13px] text-emerald-50/90 leading-relaxed">
                    {mode === "login"
                      ? "Log in to continue your spiritual journey with us."
                      : "Register now to begin your spiritual journey with us."}
                  </p>
                </div>

                {/* Blended Quran on Rehal Image */}
                <div className="relative w-full h-44 sm:h-48 mt-1 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1609599006353-e629aaabfeae?q=80&w=900&auto=format&fit=crop"
                    alt="Holy Quran on Rehal"
                    className="w-full h-full object-cover object-center"
                  />
                  {/* Top & Bottom Seamless Dark Green Blend */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#07301d] via-transparent to-[#052415]" />
                </div>

                {/* Bottom 3 Feature Icons */}
                <div className="relative z-10 grid grid-cols-3 gap-1 px-3 py-3.5 bg-[#052415]/95 border-t border-[#d4af37]/35 text-[11px] text-amber-50/95">
                  <div className="flex flex-col items-center gap-1">
                    <FaBookOpen className="text-base text-[#ebd082]" />
                    <span className="leading-tight font-medium">
                      Spiritual
                      <br />
                      Knowledge
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1 border-x border-[#d4af37]/25 px-1">
                    <FaHandsHelping className="text-base text-[#ebd082]" />
                    <span className="leading-tight font-medium">
                      Guidance &amp;
                      <br />
                      Support
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <FaLeaf className="text-base text-[#ebd082]" />
                    <span className="leading-tight font-medium">
                      Herbal
                      <br />
                      Products
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CREAM WHITE CARD */}
          <div className="relative z-10 w-full lg:w-[61%] bg-[#fbf9f3]/95 backdrop-blur-md rounded-[26px] lg:rounded-l-none lg:rounded-r-[26px] border border-[#d4af37]/40 shadow-[0_20px_55px_rgba(3,30,19,0.18)] px-6 py-7 sm:px-11 sm:py-8 lg:pl-14 flex flex-col justify-center mt-4 lg:mt-0">
            {/* TOP PILL SWITCHER (Login | Register) */}
            <div className="mb-6">
              <div className="grid grid-cols-2 rounded-full bg-[#f1eee6] p-1 border border-stone-200/80">
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className={`flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition-all duration-300 ${mode === "login"
                      ? "bg-[#083b24] text-white shadow-md"
                      : "text-[#1b3a2b] hover:text-[#083b24]"
                    }`}
                >
                  <FaSignInAlt className="text-xs" />
                  <span>Login</span>
                </button>

                <button
                  type="button"
                  onClick={() => switchMode("register")}
                  className={`flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition-all duration-300 ${mode === "register"
                      ? "bg-[#083b24] text-white shadow-md"
                      : "text-[#1b3a2b] hover:text-[#083b24]"
                    }`}
                >
                  <FaUserPlus className="text-xs" />
                  <span>Register</span>
                </button>
              </div>

              {/* Active Golden Underline Indicator */}
              <div className="grid grid-cols-2 mt-1.5 px-2">
                <div className="flex justify-center">
                  <span
                    className={`h-[3px] w-4/5 rounded-full transition-all duration-300 ${mode === "login" ? "bg-[#d4af37]" : "bg-transparent"
                      }`}
                  />
                </div>
                <div className="flex justify-center">
                  <span
                    className={`h-[3px] w-4/5 rounded-full transition-all duration-300 ${mode === "register" ? "bg-[#d4af37]" : "bg-transparent"
                      }`}
                  />
                </div>
              </div>
            </div>

            {/* HEADING */}
            <div className="text-center mb-5">
              <h1 className="font-serif text-[26px] sm:text-[31px] font-bold text-[#0c3521] tracking-tight">
                {mode === "login"
                  ? "Login to Your Account"
                  : "Create Your Account"}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-stone-600">
                {mode === "login"
                  ? "Enter your details to continue"
                  : "Enter your details to register"}
              </p>
            </div>

            {/* FEEDBACK ALERTS */}
            {error && (
              <div className="mb-4 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-700 font-medium">
                {error}
              </div>
            )}
            {success && (
              <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-800 font-medium">
                <FaCheckCircle className="shrink-0 text-emerald-600" />
                <span>{success}</span>
              </div>
            )}

            {/* LOGIN FORM */}
            {mode === "login" ? (
              <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                {/* Email Address */}
                <div className="relative flex items-center">
                  <FaEnvelope className="pointer-events-none absolute left-4 text-sm text-[#18432e]" />
                  <input
                    type="email"
                    name="email"
                    value={loginData.email}
                    onChange={handleLoginChange}
                    placeholder="Email Address"
                    className="w-full rounded-xl border border-stone-300/80 bg-[#f7f5ef] py-3 pl-11 pr-4 text-sm text-stone-800 placeholder:text-stone-500 focus:border-[#083b24] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]/30 transition"
                  />
                </div>

                {/* Password */}
                <div className="relative flex items-center">
                  <FaLock className="pointer-events-none absolute left-4 text-sm text-[#18432e]" />
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    name="password"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    placeholder="Password"
                    className="w-full rounded-xl border border-stone-300/80 bg-[#f7f5ef] py-3 pl-11 pr-11 text-sm text-stone-800 placeholder:text-stone-500 focus:border-[#083b24] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]/30 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3.5 text-stone-500 hover:text-[#083b24]"
                  >
                    {showLoginPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between text-xs sm:text-sm pt-0.5">
                  <label className="inline-flex items-center gap-2 text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={loginData.rememberMe}
                      onChange={handleLoginChange}
                      className="h-4 w-4 rounded border-stone-400 text-[#083b24] focus:ring-[#083b24]"
                    />
                    <span>Remember Me</span>
                  </label>

                  <a
                    href="#forgot-password"
                    className="font-medium text-[#115e3a] hover:underline"
                  >
                    Forgot Password?
                  </a>
                </div>

                {/* Login Now Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#083b24] hover:bg-[#052919] disabled:cursor-not-allowed disabled:opacity-60 py-3.5 px-6 text-sm sm:text-[15px] font-semibold text-white shadow-md transition-all duration-300"
                >
                  <FaSignInAlt className="text-xs" />
                  <span>{loading ? "Logging in..." : "Login Now"}</span>
                </button>
              </form>
            ) : (
              /* REGISTER FORM (Username, Email, Password, Confirm Password) */
              <form onSubmit={handleRegisterSubmit} className="space-y-3">
                {/* Username */}
                <div className="relative flex items-center">
                  <FaUser className="pointer-events-none absolute left-4 text-sm text-[#18432e]" />
                  <input
                    type="text"
                    name="username"
                    value={registerData.username}
                    onChange={handleRegisterChange}
                    placeholder="Username"
                    className="w-full rounded-xl border border-stone-300/80 bg-[#f7f5ef] py-2.5 pl-11 pr-4 text-sm text-stone-800 placeholder:text-stone-500 focus:border-[#083b24] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]/30 transition"
                  />
                </div>

                {/* Email Address */}
                <div className="relative flex items-center">
                  <FaEnvelope className="pointer-events-none absolute left-4 text-sm text-[#18432e]" />
                  <input
                    type="email"
                    name="email"
                    value={registerData.email}
                    onChange={handleRegisterChange}
                    placeholder="Email Address"
                    className="w-full rounded-xl border border-stone-300/80 bg-[#f7f5ef] py-2.5 pl-11 pr-4 text-sm text-stone-800 placeholder:text-stone-500 focus:border-[#083b24] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]/30 transition"
                  />
                </div>

                {/* Password */}
                <div className="relative flex items-center">
                  <FaLock className="pointer-events-none absolute left-4 text-sm text-[#18432e]" />
                  <input
                    type={showRegPassword ? "text" : "password"}
                    name="password"
                    value={registerData.password}
                    onChange={handleRegisterChange}
                    placeholder="Password"
                    className="w-full rounded-xl border border-stone-300/80 bg-[#f7f5ef] py-2.5 pl-11 pr-11 text-sm text-stone-800 placeholder:text-stone-500 focus:border-[#083b24] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]/30 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3.5 text-stone-500 hover:text-[#083b24]"
                  >
                    {showRegPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                {/* Confirm Password */}
                <div className="relative flex items-center">
                  <FaLock className="pointer-events-none absolute left-4 text-sm text-[#18432e]" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={registerData.confirmPassword}
                    onChange={handleRegisterChange}
                    placeholder="Confirm Password"
                    className="w-full rounded-xl border border-stone-300/80 bg-[#f7f5ef] py-2.5 pl-11 pr-11 text-sm text-stone-800 placeholder:text-stone-500 focus:border-[#083b24] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]/30 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label="Toggle confirm password visibility"
                    className="absolute right-3.5 text-stone-500 hover:text-[#083b24]"
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                {/* Register Now Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#083b24] hover:bg-[#052919] disabled:cursor-not-allowed disabled:opacity-60 py-3.5 px-6 text-sm sm:text-[15px] font-semibold text-white shadow-md transition-all duration-300"
                >
                  <FaUserPlus className="text-xs" />
                  <span>{loading ? "Registering..." : "Register Now"}</span>
                </button>
              </form>
            )}

            {/* OR DIVIDER */}
            <div className="my-4 flex items-center gap-3 text-xs font-medium text-stone-500">
              <span className="h-[1px] flex-1 bg-stone-300/80" />
              <span>OR</span>
              <span className="h-[1px] flex-1 bg-stone-300/80" />
            </div>

            {/* SOCIAL BUTTONS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                className="flex items-center justify-center gap-2.5 rounded-xl border border-stone-300/80 bg-white hover:bg-stone-50 py-2.5 px-4 text-xs sm:text-[13px] font-medium text-stone-700 shadow-2xs transition"
              >
                <FcGoogle className="text-lg shrink-0" />
                <span>Continue with Google</span>
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-2.5 rounded-xl border border-stone-300/80 bg-white hover:bg-stone-50 py-2.5 px-4 text-xs sm:text-[13px] font-medium text-stone-700 shadow-2xs transition"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1877F2] text-white text-[11px] shrink-0">
                  <FaFacebookF />
                </span>
                <span>Continue with Facebook</span>
              </button>
            </div>

            {/* BOTTOM REGISTER / LOGIN SWITCH LINK */}
            <div className="mt-5 text-center text-xs sm:text-[13px] text-stone-700">
              {mode === "login" ? (
                <>
                  Don&apos;t have an account?{" "}
                  <button
                    type="button"
                    onClick={() => switchMode("register")}
                    className="inline-flex items-center gap-1 font-semibold text-[#115e3a] hover:underline"
                  >
                    <span>Register Now</span>
                    <FaArrowRight className="text-[10px]" />
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => switchMode("login")}
                    className="inline-flex items-center gap-1 font-semibold text-[#115e3a] hover:underline"
                  >
                    <span>Login Now</span>
                    <FaArrowRight className="text-[10px]" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* SECURITY INFO ROW BELOW CARD */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs sm:text-[13px] font-medium text-[#1b3a2b]">
          <div className="flex items-center gap-2">
            <FaLock className="text-[#083b24]" />
            <span>Your information is safe with us</span>
          </div>
          <span className="text-stone-400">|</span>
          <div className="flex items-center gap-2">
            <FaShieldAlt className="text-[#083b24]" />
            <span>Secure &amp; Encrypted</span>
          </div>
        </div>
      </main>

      {/* BOTTOM CURVED DARK GREEN & GOLD WAVE FOOTER */}
      <div className="relative z-10 w-full h-10 sm:h-12 pointer-events-none">
        <svg
          viewBox="0 0 1440 70"
          className="w-full h-full block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,15 Q160,65 360,30 T720,30 T1080,30 T1440,15 L1440,70 L0,70 Z"
            fill="#083b24"
          />
          <path
            d="M0,15 Q160,65 360,30 T720,30 T1080,30 T1440,15"
            fill="none"
            stroke="#d4af37"
            strokeWidth="4"
          />
        </svg>
      </div>
    </div>
  );
}

export default AuthPage;