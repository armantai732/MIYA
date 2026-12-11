import React from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaChevronRight,
  FaMosque,
  FaShieldAlt,
  FaLock,
  FaUserShield,
  FaDatabase,
  FaCookieBite,
  FaEnvelope,
  FaCheckCircle,
  FaQuoteLeft,
  FaArrowRight,
} from "react-icons/fa";

const summaryCards = [
  {
    id: 1,
    title: "Data Protection",
    description: "Your personal and spiritual details are handled with strict care.",
    icon: <FaShieldAlt />,
  },
  {
    id: 2,
    title: "Confidentiality",
    description: "Counseling, Istikhara, and guidance requests remain private.",
    icon: <FaLock />,
  },
  {
    id: 3,
    title: "Your Control",
    description: "You can request updates or removal of your information anytime.",
    icon: <FaUserShield />,
  },
];

const privacySections = [
  {
    id: "information-we-collect",
    number: "01",
    title: "Information We Collect",
    icon: <FaDatabase />,
    intro:
      "When you visit our website, register an account, book a spiritual consultation, or reach out to us, we may collect certain information to serve you better:",
    points: [
      "Personal details such as your name, username, email address, and phone number when you register or submit a form.",
      "Consultation or service details you voluntarily share for guidance, appointments, or inquiries.",
      "Basic technical and usage data (such as browser type, device info, and page visits) to keep the website secure and reliable.",
    ],
  },
  {
    id: "how-we-use-information",
    number: "02",
    title: "How We Use Your Information",
    icon: <FaCheckCircle />,
    intro:
      "We use the information collected strictly for legitimate spiritual, educational, and operational purposes:",
    points: [
      "To provide spiritual guidance, consultations, courses, and requested services.",
      "To respond to your questions, appointments, and support messages promptly.",
      "To improve our articles, knowledge categories, and overall website experience.",
      "To maintain platform security, prevent misuse, and comply with applicable laws.",
    ],
  },
  {
    id: "spiritual-confidentiality",
    number: "03",
    title: "Spiritual & Consultation Privacy",
    icon: <FaLock />,
    intro:
      "We deeply respect the trust and Amanah (sacred trust) placed in us when individuals seek spiritual support:",
    points: [
      "Personal circumstances shared during counseling, Istikhara, Ruqyah, or guidance requests are treated with confidentiality.",
      "We do not sell, rent, or trade your personal or spiritual information to third parties for advertising.",
      "Information is only shared when necessary to deliver your requested service or when required by law.",
    ],
  },
  {
    id: "data-security",
    number: "04",
    title: "Data Security & Protection",
    icon: <FaShieldAlt />,
    intro:
      "We take reasonable technical and organizational safeguards to protect your information against unauthorized access, loss, or alteration:",
    points: [
      "Secure connections and access controls are used to protect account and communication data.",
      "Access to sensitive records is restricted to authorized team members only.",
      "While we strive to protect your data at all times, no method of internet transmission is 100% immune to risk.",
    ],
  },
  {
    id: "cookies-preferences",
    number: "05",
    title: "Cookies & Browser Storage",
    icon: <FaCookieBite />,
    intro:
      "Our website may use cookies or local browser storage to enhance your experience:",
    points: [
      "To remember your session preferences, such as login state or display settings.",
      "To understand which pages and articles are most helpful to visitors.",
      "You can manage or clear cookies anytime through your browser settings.",
    ],
  },
  {
    id: "your-rights",
    number: "06",
    title: "Your Rights & Choices",
    icon: <FaUserShield />,
    intro:
      "You remain in control of your personal information and communication preferences:",
    points: [
      "You may request access to, correction of, or deletion of your account details.",
      "You can opt out of non-essential updates or notifications at any time.",
      "To exercise any of these rights, contact our support team using the details below.",
    ],
  },
];

function Privacypage() {
  return (
    <div className="min-h-screen w-full bg-[#fcf8ed] font-sans text-amber-950 overflow-x-hidden">
      <main>
        {/* 1. HERO BANNER */}
        <section className="relative w-full overflow-hidden bg-[#031e13] border-y border-[#d4af37]/40 shadow-xl">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1564769625405-d9e0655ef958?q=80&w=1800&auto=format&fit=crop')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#031e13] via-[#031e13]/90 to-[#031e13]/65" />

          {/* Corner Gold Accents */}
          <div className="pointer-events-none absolute top-0 left-0 h-20 w-20 sm:h-28 sm:w-28 border-t-2 border-l-2 border-[#d4af37]/50" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-20 w-20 sm:h-28 sm:w-28 border-b-2 border-r-2 border-[#d4af37]/50" />

          <div className="relative z-10 mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
            <div className="max-w-3xl">
              {/* Breadcrumb */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/60 bg-[#062417]/90 px-3.5 py-1.5 text-xs sm:text-sm text-amber-100 mb-5">
                <FaHome className="text-amber-300" />
                <Link to="/" className="hover:text-amber-300 transition-colors">
                  Home
                </Link>
                <FaChevronRight className="text-[10px] text-amber-300/70" />
                <span className="font-medium text-[#ebd082]">
                  Privacy Policy
                </span>
              </div>

              {/* Top Gold Divider */}
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[1.5px] w-10 bg-[#d4af37]" />
                <FaMosque className="text-[#d4af37] text-base" />
                <span className="h-[1.5px] w-10 bg-[#d4af37]" />
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#fffaf0] tracking-wide leading-tight mb-4">
                Privacy <span className="text-[#ebd082]">Policy</span>
              </h1>

              <p className="text-emerald-50/85 text-sm sm:text-base lg:text-lg font-light leading-relaxed max-w-2xl mb-6">
                Your trust is sacred to us. Learn how we collect, protect, and
                respect your personal and spiritual information.
              </p>

              <div className="inline-flex items-center gap-2 rounded-xl border border-[#d4af37]/40 bg-[#072b1b]/90 px-4 py-2 text-xs text-amber-200/90">
                <FaShieldAlt className="text-[#ebd082]" />
                <span>Last Updated: December 2026</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. SUMMARY PILLARS */}
        <section className="relative w-full py-12 px-4 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {summaryCards.map((card) => (
                <div
                  key={card.id}
                  className="relative rounded-2xl border border-[#d4af37]/40 bg-white/80 backdrop-blur-sm p-6 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#09261b] text-[#ebd082] text-xl border border-[#d4af37]/40 shadow">
                    {card.icon}
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#0d3b28] mb-1">
                      {card.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-amber-950/75 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. DETAILED PRIVACY SECTIONS */}
        <section className="relative w-full pb-16 px-4 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-7xl space-y-6">
            {privacySections.map((sec) => (
              <div
                key={sec.id}
                className="relative rounded-2xl border border-[#d4af37]/40 bg-[#f7f2e1]/85 backdrop-blur-sm p-6 sm:p-8 shadow-sm hover:border-[#d4af37]/75 transition-all"
              >
                {/* Corner Accents */}
                <div className="pointer-events-none absolute top-2 left-2 h-4 w-4 rounded-tl-lg border-t border-l border-[#d4af37]/60" />
                <div className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 rounded-br-lg border-b border-r border-[#d4af37]/60" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#09261b] text-[#ebd082] text-lg border border-[#d4af37]/40">
                      {sec.icon}
                    </div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0d3b28]">
                      {sec.title}
                    </h2>
                  </div>

                  <span className="font-serif text-sm font-bold tracking-widest text-[#b18a2d]/70">
                    {sec.number}
                  </span>
                </div>

                <p className="text-xs sm:text-sm md:text-base text-amber-950/85 leading-relaxed mb-4">
                  {sec.intro}
                </p>

                <ul className="space-y-2.5 pl-1">
                  {sec.points.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-amber-950/80 leading-relaxed"
                    >
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-[#c29b38] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 4. QUOTE & CONTACT CARD */}
        <section className="relative w-full pb-20 px-4 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Contact Box (7 cols) */}
              <div className="lg:col-span-7 rounded-2xl bg-[#031e13] text-white border border-[#d4af37]/50 p-6 sm:p-8 flex flex-col justify-between shadow-lg">
                <div>
                  <div className="inline-flex items-center gap-2 text-[#ebd082] text-xs font-semibold uppercase tracking-wider mb-2">
                    <FaEnvelope />
                    <span>Questions &amp; Support</span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#fffaf0] mb-3">
                    Contact Us About <span className="text-[#ebd082]">Privacy</span>
                  </h2>

                  <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed mb-6 max-w-xl">
                    If you have any questions about this Privacy Policy, how
                    your data is handled, or would like to update or delete your
                    information, please reach out to our team.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ebd082] via-[#dfb85a] to-[#cba03a] hover:brightness-110 px-6 py-3 text-xs sm:text-sm font-semibold text-amber-950 shadow-md transition-all"
                  >
                    <span>Contact Support</span>
                    <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#d4af37]/50 bg-[#082c1d] hover:bg-[#0c3b28] px-5 py-3 text-xs sm:text-sm font-medium text-amber-100 transition"
                  >
                    <span>Explore Services</span>
                  </Link>
                </div>
              </div>

              {/* Quote Card (5 cols) */}
              <div className="lg:col-span-5 rounded-2xl border border-[#d4af37]/50 bg-[#f7f2e1] p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-sm">
                <FaQuoteLeft className="text-3xl text-[#c29b38] mb-3 opacity-85" />
                <p className="font-serif italic text-base sm:text-lg text-[#0d3b28] leading-relaxed mb-4">
                  &ldquo;Honesty and trust are the foundation of peace in every
                  heart and community.&rdquo;
                </p>
                <div className="flex items-center gap-2 w-28">
                  <span className="h-[1px] flex-1 bg-[#d4af37]" />
                  <span className="text-xs text-[#c29b38]">❖</span>
                  <span className="h-[1px] flex-1 bg-[#d4af37]" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Privacypage;