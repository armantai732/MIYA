import React, { useState } from "react";
import {
  FaTachometerAlt,
  FaBuilding,
  FaUsers,
  FaCalendarAlt,
  FaHeart,
  FaBookOpen,
  FaShoppingBag,
  FaNewspaper,
  FaEnvelope,
  FaCog,
  FaUserCircle,
  FaSignOutAlt,
  FaChevronRight,
  FaBars,
  FaSearch,
  FaBell,
  FaChevronDown,
  FaChartBar,
  FaBolt,
  FaPlusSquare,
  FaPenFancy,
  FaArrowUp,
  FaHome,
  FaInfoCircle,
  FaMosque,
} from "react-icons/fa";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: <FaTachometerAlt />, hasArrow: false },
  { id: "properties", label: "Properties", icon: <FaBuilding />, hasArrow: true },
  { id: "users", label: "Users", icon: <FaUsers />, hasArrow: true },
  { id: "appointments", label: "Appointments", icon: <FaCalendarAlt />, hasArrow: true },
  { id: "donations", label: "Donations", icon: <FaHeart />, hasArrow: true },
  { id: "courses", label: "Courses", icon: <FaBookOpen />, hasArrow: true },
  { id: "products", label: "Products", icon: <FaShoppingBag />, hasArrow: true },
  { id: "blog", label: "Blog & Updates", icon: <FaNewspaper />, hasArrow: true },
  { id: "messages", label: "Messages", icon: <FaEnvelope />, badge: 2 },
  { id: "settings", label: "Settings", icon: <FaCog />, hasArrow: false },
  { id: "profile", label: "Profile", icon: <FaUserCircle />, hasArrow: false },
  { id: "logout", label: "Logout", icon: <FaSignOutAlt />, hasArrow: false },
];

const kpiCards = [
  {
    id: 1,
    value: "12,540",
    label: "Total Users",
    growth: "↑ +12%",
    growthColor: "text-emerald-600",
    icon: <FaUsers className="text-lg text-[#0d5c38]" />,
    iconBg: "bg-emerald-100/80",
  },
  {
    id: 2,
    value: "842",
    label: "Total Appointments",
    growth: "↑ +8%",
    growthColor: "text-emerald-600",
    icon: <FaCalendarAlt className="text-lg text-[#b3861b]" />,
    iconBg: "bg-amber-100/90",
  },
  {
    id: 3,
    value: "₹1,24,500",
    label: "Total Donations",
    growth: "↑ +15%",
    growthColor: "text-emerald-600",
    icon: <FaHeart className="text-lg text-[#0d5c38]" />,
    iconBg: "bg-emerald-100/80",
  },
  {
    id: 4,
    value: "1,250",
    label: "Total Products Sold",
    growth: "↑ +20%",
    growthColor: "text-emerald-600",
    icon: <FaShoppingBag className="text-lg text-[#b3861b]" />,
    iconBg: "bg-amber-100/90",
  },
];

const activitiesData = [
  {
    id: 1,
    title: "New user registered",
    meta: "Ahmad Khan • 2 min ago",
    icon: <FaUserCircle className="text-[#1d6fd6]" />,
    bg: "bg-blue-100",
  },
  {
    id: 2,
    title: "New appointment booked",
    meta: "Fatima Shaikh • 5 min ago",
    icon: <FaCalendarAlt className="text-[#c5931d]" />,
    bg: "bg-amber-100",
  },
  {
    id: 3,
    title: "New donation received",
    meta: "₹1,000 • 10 min ago",
    icon: <FaHeart className="text-[#0e6b3e]" />,
    bg: "bg-emerald-100",
  },
  {
    id: 4,
    title: "New product order",
    meta: "Order #ORD1250 • 15 min ago",
    icon: <FaShoppingBag className="text-[#15803d]" />,
    bg: "bg-green-100",
  },
  {
    id: 5,
    title: "New contact message",
    meta: "Husain Patel • 20 min ago",
    icon: <FaEnvelope className="text-[#0284c7]" />,
    bg: "bg-sky-100",
  },
];

const topPagesData = [
  { page: "Home", views: "45,230", growth: "↑ +18%", icon: <FaHome className="text-[#15803d]" /> },
  { page: "About", views: "12,540", growth: "↑ +12%", icon: <FaInfoCircle className="text-[#0e6b3e]" /> },
  { page: "Knowledge", views: "10,320", growth: "↑ +10%", icon: <FaBookOpen className="text-[#064e3b]" /> },
  { page: "Products", views: "8,760", growth: "↑ +8%", icon: <FaShoppingBag className="text-[#b45309]" /> },
  { page: "Appointment", views: "7,920", growth: "↑ +7%", icon: <FaCalendarAlt className="text-[#d97706]" /> },
];

const recentAppointmentsData = [
  {
    id: 1,
    name: "Ayesha Khan",
    service: "Spiritual Guidance",
    date: "Dec 12, 2026",
    status: "Confirmed",
  },
  {
    id: 2,
    name: "Mohammad Ali",
    service: "Ruqyah Support",
    date: "Dec 12, 2026",
    status: "Pending",
  },
  {
    id: 3,
    name: "Sana Patel",
    service: "Istikhara",
    date: "Dec 13, 2026",
    status: "Confirmed",
  },
  {
    id: 4,
    name: "Rizwan Sheikh",
    service: "Spiritual Counselling",
    date: "Dec 14, 2026",
    status: "Pending",
  },
];

function AdminDashboard() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [rangeFilter, setRangeFilter] = useState("Last 30 Days");

  return (
    <div className="min-h-screen w-full bg-[#f4f2ea] font-sans text-[#1b2e24] flex overflow-x-hidden">
      {/* MOBILE SIDEBAR BACKDROP */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}

      {/* LEFT SIDEBAR */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-[228px] shrink-0 bg-gradient-to-b from-[#083c25] via-[#06311e] to-[#042315] text-white flex flex-col justify-between transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          {/* Brand Logo Header */}
          <div className="px-4 pt-4 pb-3 border-b border-white/10 text-center">
            <div className="mx-auto w-28 h-12 flex items-center justify-center text-[#e6c364]">
              <FaMosque className="text-3xl drop-shadow" />
            </div>
            <h2 className="font-serif text-lg font-bold tracking-wide text-[#fffdf6] leading-tight">
              Sufi Portal
            </h2>
            <p className="text-[11px] text-emerald-100/75 mt-0.5">
              Admin Panel
            </p>
          </div>

          {/* Navigation Menu */}
          <nav className="px-2.5 py-3 space-y-1">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-[13px] font-medium transition-all ${
                    isActive
                      ? "bg-[#f3c64f] text-[#092b1b] font-semibold shadow-sm"
                      : "text-emerald-50/85 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`text-sm ${
                        isActive ? "text-[#092b1b]" : "text-emerald-200/80"
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </span>

                  {item.badge && (
                    <span className="ml-auto inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1.5 text-[11px] font-bold text-white">
                      {item.badge}
                    </span>
                  )}

                  {item.hasArrow && !item.badge && (
                    <FaChevronRight
                      className={`text-[10px] ${
                        isActive ? "text-[#092b1b]" : "text-emerald-200/50"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom Quote */}
        <div className="px-4 py-4 border-t border-white/10 text-center">
          <p className="font-serif italic text-xs text-[#e8cf86] leading-relaxed">
            Spiritual Peace
            <br />
            Begins Here...
          </p>
        </div>
      </aside>

      {/* RIGHT MAIN CONTENT AREA */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* TOP HEADER BAR */}
        <header className="sticky top-0 z-20 h-14 bg-[#faf8f2]/95 backdrop-blur-sm border-b border-stone-200/80 px-4 lg:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Toggle sidebar"
              className="lg:hidden p-2 rounded-lg text-[#083c25] hover:bg-stone-200/60"
            >
              <FaBars className="text-base" />
            </button>

            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Menu"
              className="hidden lg:inline-flex p-2 rounded-lg text-[#083c25] hover:bg-stone-200/60"
            >
              <FaBars className="text-sm" />
            </button>

            <div className="relative flex-1">
              <FaSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search anything..."
                className="w-full rounded-lg border border-stone-200 bg-white py-1.5 pl-9 pr-3 text-xs sm:text-sm text-stone-700 placeholder:text-stone-400 focus:border-[#083c25] focus:outline-none"
              />
            </div>
          </div>

          {/* Right Notification & Admin Profile */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Notifications"
              className="relative p-1.5 text-stone-600 hover:text-[#083c25]"
            >
              <FaBell className="text-base" />
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                2
              </span>
            </button>

            <div className="flex items-center gap-2 cursor-pointer">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#083c25] text-xs font-bold text-white">
                A
              </span>
              <span className="text-xs sm:text-sm font-medium text-stone-700">
                Admin
              </span>
              <FaChevronDown className="text-[10px] text-stone-500" />
            </div>
          </div>
        </header>

        {/* WELCOME BANNER WITH SOFT MOSQUE BACKGROUND */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[#f7f4ea] via-[#f3f6f0] to-[#e9f0ec] border-b border-stone-200/70 px-4 lg:px-7 py-5">
          <div
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1564769625405-d9e0655ef958?q=80&w=1600&auto=format&fit=crop')`,
            }}
          />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#0c3622] flex items-center gap-2">
                <span>Welcome Back, Admin!</span>
                <span role="img" aria-label="wave">
                  👋
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                Manage your website and grow your spiritual community.
              </p>
            </div>

            <p className="font-serif italic text-sm sm:text-base text-[#1b3a2b] md:text-right">
              &ldquo;Faith, Knowledge
              <br />
              and Kindness...&rdquo;
            </p>
          </div>
        </section>

        {/* DASHBOARD BODY */}
        <main className="flex-1 px-4 lg:px-7 py-5 space-y-5">
          {/* 1. TOP 4 KPI STAT CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {kpiCards.map((card) => (
              <div
                key={card.id}
                className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 px-4 py-3.5 shadow-2xs flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`h-12 w-12 rounded-xl ${card.iconBg} flex items-center justify-center shrink-0`}
                  >
                    {card.icon}
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-[#0f2e1e] leading-tight">
                      {card.value}
                    </div>
                    <div className="text-xs text-stone-500 mt-0.5">
                      {card.label}
                    </div>
                  </div>
                </div>

                <span
                  className={`text-xs font-semibold whitespace-nowrap self-end ${card.growthColor}`}
                >
                  {card.growth}
                </span>
              </div>
            ))}
          </div>

          {/* 2. MIDDLE ROW: OVERVIEW ANALYTICS + RECENT ACTIVITIES + QUICK ACTIONS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Overview Analytics Chart (5 cols) */}
            <div className="lg:col-span-5 rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-4 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h2 className="font-serif text-base font-bold text-[#0f2e1e] flex items-center gap-2">
                    <FaChartBar className="text-sm text-[#0d5c38]" />
                    <span>Overview Analytics</span>
                  </h2>

                  <select
                    value={rangeFilter}
                    onChange={(e) => setRangeFilter(e.target.value)}
                    className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs text-stone-600 focus:outline-none"
                  >
                    <option>Last 30 Days</option>
                    <option>Last 7 Days</option>
                    <option>Last 90 Days</option>
                  </select>
                </div>

                {/* Legend */}
                <div className="flex items-center gap-4 text-[11px] text-stone-600 mb-2">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#15803d]" />
                    Users
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#eab308]" />
                    Appointments
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#d97706]" />
                    Donations
                  </span>
                </div>
              </div>

              {/* SVG Line Chart */}
              <div className="w-full pt-1">
                <svg viewBox="0 0 380 165" className="w-full h-44 overflow-visible">
                  {/* Y-axis labels & grid lines */}
                  {[
                    { label: "2K", y: 18 },
                    { label: "1.5K", y: 52 },
                    { label: "1K", y: 86 },
                    { label: "500", y: 120 },
                    { label: "0", y: 145 },
                  ].map((row) => (
                    <g key={row.label}>
                      <text
                        x="22"
                        y={row.y + 4}
                        textAnchor="end"
                        className="fill-stone-400 text-[9px]"
                      >
                        {row.label}
                      </text>
                      <line
                        x1="30"
                        y1={row.y}
                        x2="370"
                        y2={row.y}
                        stroke="#e7e5dc"
                        strokeWidth="1"
                      />
                    </g>
                  ))}

                  {/* Donations Line (Amber/Orange) */}
                  <path
                    d="M35 112 L75 104 L115 108 L155 102 L195 105 L235 101 L275 106 L315 103 L355 105"
                    fill="none"
                    stroke="#d97706"
                    strokeWidth="2"
                  />

                  {/* Appointments Line (Yellow) */}
                  <path
                    d="M35 92 L75 76 L115 84 L155 78 L195 82 L235 74 L275 79 L315 76 L355 77"
                    fill="none"
                    stroke="#eab308"
                    strokeWidth="2"
                  />

                  {/* Users Line (Green) */}
                  <path
                    d="M35 64 L75 42 L115 54 L155 46 L195 50 L235 36 L275 44 L315 39 L355 41"
                    fill="none"
                    stroke="#15803d"
                    strokeWidth="2.2"
                  />

                  {/* Data Points */}
                  {[35, 75, 115, 155, 195, 235, 275, 315, 355].map((x, idx) => {
                    const yUsers = [64, 42, 54, 46, 50, 36, 44, 39, 41][idx];
                    const yAppt = [92, 76, 84, 78, 82, 74, 79, 76, 77][idx];
                    const yDon = [112, 104, 108, 102, 105, 101, 106, 103, 105][idx];
                    return (
                      <g key={x}>
                        <circle cx={x} cy={yUsers} r="2.8" fill="#15803d" />
                        <circle cx={x} cy={yAppt} r="2.5" fill="#eab308" />
                        <circle cx={x} cy={yDon} r="2.5" fill="#d97706" />
                      </g>
                    );
                  })}

                  {/* X-axis Date Labels */}
                  {[
                    { label: "Nov 10", x: 42 },
                    { label: "Nov 15", x: 92 },
                    { label: "Nov 20", x: 142 },
                    { label: "Nov 25", x: 192 },
                    { label: "Nov 30", x: 242 },
                    { label: "Dec 05", x: 292 },
                    { label: "Dec 10", x: 342 },
                  ].map((d) => (
                    <text
                      key={d.label}
                      x={d.x}
                      y="160"
                      textAnchor="middle"
                      className="fill-stone-500 text-[9px]"
                    >
                      {d.label}
                    </text>
                  ))}
                </svg>
              </div>
            </div>

            {/* Recent Activities (4 cols) */}
            <div className="lg:col-span-4 rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-4 shadow-2xs">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-serif text-base font-bold text-[#0f2e1e] flex items-center gap-2">
                  <FaBolt className="text-sm text-[#d97706]" />
                  <span>Recent Activities</span>
                </h2>
                <a
                  href="#activities"
                  className="text-xs font-medium text-[#0d5c38] hover:underline"
                >
                  View All →
                </a>
              </div>

              <ul className="divide-y divide-stone-100">
                {activitiesData.map((act) => (
                  <li key={act.id} className="py-2.5 first:pt-1 last:pb-0 flex items-center gap-3">
                    <span
                      className={`h-8 w-8 rounded-full ${act.bg} flex items-center justify-center text-xs shrink-0`}
                    >
                      {act.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-[13px] font-semibold text-stone-800 truncate">
                        {act.title}
                      </p>
                      <p className="text-[11px] text-stone-500 truncate">
                        {act.meta}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Actions (3 cols) */}
            <div className="lg:col-span-3 rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-4 shadow-2xs">
              <h2 className="font-serif text-base font-bold text-[#0f2e1e] flex items-center gap-2 mb-3.5">
                <FaBolt className="text-sm text-[#d97706]" />
                <span>Quick Actions</span>
              </h2>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  className="flex flex-col items-center justify-center gap-1.5 rounded-lg bg-[#f5f3eb] hover:bg-[#ece8da] border border-stone-200/70 py-3 px-2 text-center transition"
                >
                  <FaPlusSquare className="text-base text-[#15803d]" />
                  <span className="text-xs font-medium text-stone-700">
                    Add Property
                  </span>
                </button>

                <button
                  type="button"
                  className="flex flex-col items-center justify-center gap-1.5 rounded-lg bg-[#f5f3eb] hover:bg-[#ece8da] border border-stone-200/70 py-3 px-2 text-center transition"
                >
                  <FaBookOpen className="text-base text-[#0e6b3e]" />
                  <span className="text-xs font-medium text-stone-700">
                    Add Course
                  </span>
                </button>

                <button
                  type="button"
                  className="flex flex-col items-center justify-center gap-1.5 rounded-lg bg-[#f5f3eb] hover:bg-[#ece8da] border border-stone-200/70 py-3 px-2 text-center transition"
                >
                  <FaShoppingBag className="text-base text-[#064e3b]" />
                  <span className="text-xs font-medium text-stone-700">
                    Add Product
                  </span>
                </button>

                <button
                  type="button"
                  className="flex flex-col items-center justify-center gap-1.5 rounded-lg bg-[#f5f3eb] hover:bg-[#ece8da] border border-stone-200/70 py-3 px-2 text-center transition"
                >
                  <FaPenFancy className="text-base text-[#b45309]" />
                  <span className="text-xs font-medium text-stone-700">
                    Write Blog
                  </span>
                </button>

                <button
                  type="button"
                  className="flex flex-col items-center justify-center gap-1.5 rounded-lg bg-[#f5f3eb] hover:bg-[#ece8da] border border-stone-200/70 py-3 px-2 text-center transition"
                >
                  <FaCalendarAlt className="text-base text-[#d97706]" />
                  <span className="text-xs font-medium text-stone-700">
                    View Appointments
                  </span>
                </button>

                <button
                  type="button"
                  className="flex flex-col items-center justify-center gap-1.5 rounded-lg bg-[#f5f3eb] hover:bg-[#ece8da] border border-stone-200/70 py-3 px-2 text-center transition"
                >
                  <FaHeart className="text-base text-[#e11d48]" />
                  <span className="text-xs font-medium text-stone-700">
                    Check Donations
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* 3. BOTTOM ROW: TOP PAGES + RECENT APPOINTMENTS + DONATE BANNER */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Top Pages Table (3 cols) */}
            <div className="lg:col-span-3 rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-4 shadow-2xs">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-serif text-base font-bold text-[#0f2e1e] flex items-center gap-2">
                  <FaChartBar className="text-sm text-[#0d5c38]" />
                  <span>Top Pages</span>
                </h2>
                <a
                  href="#pages"
                  className="text-[11px] font-medium text-[#0d5c38] hover:underline"
                >
                  View Details →
                </a>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-stone-200/80 text-[11px] text-stone-500">
                      <th className="py-1.5 font-medium">Page</th>
                      <th className="py-1.5 font-medium">Views</th>
                      <th className="py-1.5 font-medium text-right">Growth</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-xs">
                    {topPagesData.map((row) => (
                      <tr key={row.page}>
                        <td className="py-2 font-medium text-stone-800 flex items-center gap-2">
                          <span className="text-xs">{row.icon}</span>
                          <span>{row.page}</span>
                        </td>
                        <td className="py-2 text-stone-700">{row.views}</td>
                        <td className="py-2 text-right font-semibold text-emerald-600">
                          {row.growth}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Appointments Table (5 cols) */}
            <div className="lg:col-span-5 rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-4 shadow-2xs">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-serif text-base font-bold text-[#0f2e1e] flex items-center gap-2">
                  <FaCalendarAlt className="text-sm text-[#d97706]" />
                  <span>Recent Appointments</span>
                </h2>
                <a
                  href="#appointments"
                  className="text-xs font-medium text-[#0d5c38] hover:underline"
                >
                  View All →
                </a>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-stone-200/80 text-[11px] text-stone-500">
                      <th className="py-1.5 font-medium">Name</th>
                      <th className="py-1.5 font-medium">Service</th>
                      <th className="py-1.5 font-medium">Date</th>
                      <th className="py-1.5 font-medium text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-xs">
                    {recentAppointmentsData.map((apt) => (
                      <tr key={apt.id}>
                        <td className="py-2.5 font-semibold text-stone-800 whitespace-nowrap">
                          {apt.name}
                        </td>
                        <td className="py-2.5 text-stone-600 whitespace-nowrap">
                          {apt.service}
                        </td>
                        <td className="py-2.5 text-stone-500 whitespace-nowrap">
                          {apt.date}
                        </td>
                        <td className="py-2.5 text-right whitespace-nowrap">
                          {apt.status === "Confirmed" ? (
                            <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                              Confirmed
                            </span>
                          ) : (
                            <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                              Pending
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bottom Right Donation CTA Card (4 cols) */}
            <div className="lg:col-span-4 rounded-xl overflow-hidden relative min-h-[195px] flex items-center bg-[#062d1c] text-white shadow-sm border border-[#d4af37]/40">
              <img
                src="https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=1000&auto=format&fit=crop"
                alt="Spread Peace and Goodness"
                className="absolute inset-0 h-full w-full object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#042114]/95 via-[#062d1c]/75 to-transparent" />

              <div className="relative z-10 p-5 max-w-[260px]">
                <h3 className="font-serif text-xl sm:text-2xl font-bold leading-snug text-[#fffdf6]">
                  Spread Peace &amp;
                  <br />
                  Spread Goodness
                </h3>
                <p className="text-xs text-emerald-100/85 mt-1.5 mb-4">
                  Together for a better tomorrow...
                </p>

                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#f3c64f] hover:bg-[#e5b537] px-4 py-2 text-xs font-bold text-[#1c1606] shadow transition"
                >
                  <span>Donate Now</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;