import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";

import {
  FaYoutube,
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaTimes,
  FaBars,
  FaCalendarAlt,
  FaMosque,
  FaChevronRight,
  FaArrowRight,
  FaGlobe,
  FaSignOutAlt,
  FaUser,
} from "react-icons/fa";

import { useLanguage } from "../context/LanguageContext";

const Header = () => {
  const { lang, toggleLanguage } = useLanguage();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem("token")
  );

  const navigate = useNavigate();
  const lastScrollY = useRef(0);

  // =====================================
  // TRANSLATIONS
  // =====================================

  const translations = {
    en: {
      nav: {
        home: "Home",
        about: "About",
        knowledge: "Spiritual Knowledge",
        services: "Services",
        appointment: "Appointment",
        donate: "Donate",
        contact: "Contact",
      },
      bookNow: "Book Now",
      bookAppointment: "Book an Appointment",
      welcomeBanner:
        "May Allah fill our lives with peace, guidance and barakah. Ameen!",
      exploreWebsite: "Explore Our Website",
      closeMenu: "Close menu",
      openMenu: "Open menu",
      brandSubtitle: "Spiritual Guidance & Hikmat",
      logout: "Logout",
      login: "Login",
      confirmLogout: "Confirm Logout?",
      logoutMessage: "Are you sure you want to logout from your account?",
      yesLogout: "Yes, Logout",
      noCancel: "No, Cancel",
    },

    hi: {
      nav: {
        home: "होम",
        about: "हमारे बारे में",
        knowledge: "आध्यात्मिक ज्ञान",
        services: "सेवाएं",
        appointment: "अपॉइंटमेंट",
        donate: "दान करें",
        contact: "संपर्क करें",
      },
      bookNow: "अभी बुक करें",
      bookAppointment: "अपॉइंटमेंट बुक करें",
      welcomeBanner:
        "अल्लाह हमारे जीवन को शांति, मार्गदर्शन और बरकत से भर दे। आमीन!",
      exploreWebsite: "हमारी वेबसाइट देखें",
      closeMenu: "मेन्यू बंद करें",
      openMenu: "मेन्यू खोलें",
      brandSubtitle: "आध्यात्मिक मार्गदर्शन और हिकमत",
      logout: "लॉग आउट",
      login: "लॉगिन",
      confirmLogout: "लॉग आउट की पुष्टि करें?",
      logoutMessage: "क्या आप वाकई अपने अकाउंट से लॉग आउट करना चाहते हैं?",
      yesLogout: "हाँ, लॉग आउट",
      noCancel: "नहीं, रद्द करें",
    },
  };

  const t = translations[lang] || translations.en;

  // =====================================
  // CHECK LOGIN STATUS
  // =====================================

  useEffect(() => {
    const checkLoginStatus = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };

    // Local storage changes from other tabs
    window.addEventListener("storage", checkLoginStatus);

    // Custom event for login/logout in same tab
    window.addEventListener("authChanged", checkLoginStatus);

    // Check when user returns to the page
    window.addEventListener("focus", checkLoginStatus);

    return () => {
      window.removeEventListener("storage", checkLoginStatus);
      window.removeEventListener("authChanged", checkLoginStatus);
      window.removeEventListener("focus", checkLoginStatus);
    };
  }, []);

  // =====================================
  // NAVIGATION LINKS
  // =====================================

  const navLinks = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.about, path: "/about" },
    { name: t.nav.knowledge, path: "/knowledge" },
    { name: t.nav.services, path: "/services" },
    { name: t.nav.appointment, path: "/appointment" },
    { name: t.nav.donate, path: "/donate" },
    { name: t.nav.contact, path: "/contact" },
  ];

  // =====================================
  // LOGIN / LOGOUT HANDLER
  // =====================================

  const handleAuthClick = () => {
    setIsMenuOpen(false);

    if (isLoggedIn) {
      setShowLogoutConfirm(true);
    } else {
      navigate("/auth");
    }
  };

  // =====================================
  // CONFIRM LOGOUT
  // =====================================

  const confirmLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");

    setIsLoggedIn(false);
    setShowLogoutConfirm(false);
    setIsMenuOpen(false);

    window.dispatchEvent(new Event("authChanged"));

    navigate("/auth", { replace: true });
  };

  // =====================================
  // CANCEL LOGOUT
  // =====================================

  const cancelLogout = () => {
    setShowLogoutConfirm(false);
  };

  // =====================================
  // PROTECTED NAVIGATION
  // =====================================

  const isProtectedPage = (path) => {
    return ["/appointment", "/donate", "/contact"].includes(path);
  };

  const handleNavigation = (e, path) => {
    const token = localStorage.getItem("token");

    if (isProtectedPage(path) && !token) {
      e.preventDefault();
      setIsMenuOpen(false);
      navigate("/auth");
      return;
    }

    setIsMenuOpen(false);
  };

  // =====================================
  // BOOK NOW
  // =====================================

  const handleBookNow = () => {
    const token = localStorage.getItem("token");

    setIsMenuOpen(false);

    if (!token) {
      navigate("/auth");
    } else {
      navigate("/appointment");
    }
  };

  // =====================================
  // SCROLL DIRECTION NAVBAR
  // =====================================

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (isMenuOpen || showLogoutConfirm) {
        setShowNavbar(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (currentScrollY <= 100) {
        setShowNavbar(true);
      } else if (currentScrollY < lastScrollY.current) {
        setShowNavbar(true);
      } else if (currentScrollY > lastScrollY.current) {
        setShowNavbar(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMenuOpen, showLogoutConfirm]);

  // =====================================
  // CLOSE MENU WITH ESCAPE
  // =====================================

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        setShowLogoutConfirm(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // =====================================
  // CLOSE MENU
  // =====================================

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // =====================================
  // JSX
  // =====================================

  return (
    <header className="relative z-50 w-full font-sans">
      {/* TOP ANNOUNCEMENT BAR */}

      <div className="bg-[#031e13] text-[#fff8e7]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2">
            <FaMosque className="shrink-0 text-sm text-[#ebd082]" />

            <p className="truncate text-[10px] font-medium tracking-wide text-emerald-50/90 sm:text-xs">
              {t.welcomeBanner}
            </p>
          </div>

          {/* DESKTOP SOCIAL LINKS */}

          <div className="hidden shrink-0 items-center gap-4 text-sm sm:flex">
            <a
              href="#youtube"
              aria-label="YouTube"
              className="text-emerald-100/85 transition-colors hover:text-[#ebd082]"
            >
              <FaYoutube />
            </a>

            <a
              href="#facebook"
              aria-label="Facebook"
              className="text-emerald-100/85 transition-colors hover:text-[#ebd082]"
            >
              <FaFacebookF />
            </a>

            <a
              href="#instagram"
              aria-label="Instagram"
              className="text-emerald-100/85 transition-colors hover:text-[#ebd082]"
            >
              <FaInstagram />
            </a>

            <a
              href="#whatsapp"
              aria-label="WhatsApp"
              className="text-emerald-100/85 transition-colors hover:text-[#ebd082]"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}

      <div
        className={`fixed left-0 top-0 z-50 w-full transition-transform duration-300 ease-in-out ${
          showNavbar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <nav className="border-b border-[#d4af37]/35 bg-[#fcf8ed] shadow-[0_5px_20px_rgba(3,30,19,0.06)]">
          <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
            {/* LOGO */}

            <Link
              to="/"
              onClick={closeMenu}
              className="group flex shrink-0 items-center gap-3"
            >
              <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#d4af37]/70 bg-[#031e13] shadow-md transition-transform duration-300 group-hover:rotate-3 sm:h-14 sm:w-14">
                <FaMosque className="text-2xl text-[#ebd082] sm:text-3xl" />

                <span className="absolute -bottom-1 h-2 w-2 rounded-full bg-[#d4af37]" />
              </div>

              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold leading-tight tracking-wide text-[#704b13] sm:text-2xl">
                  YOUR NAME
                </span>

                <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.13em] text-[#0d5034] sm:text-[10px] sm:tracking-[0.16em]">
                  {t.brandSubtitle}
                </span>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}

            <div className="hidden xl:flex xl:items-center xl:gap-3 2xl:gap-5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={(e) => handleNavigation(e, link.path)}
                  className={({ isActive }) =>
                    `group relative whitespace-nowrap py-3 text-[11px] font-semibold tracking-wide transition-colors duration-300 2xl:text-xs ${
                      isActive
                        ? "text-[#a4771e]"
                        : "text-[#263d2e] hover:text-[#a4771e]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}

                      <span
                        className={`absolute bottom-1 left-0 h-[2px] w-full origin-left rounded-full bg-gradient-to-r from-[#b78a36] via-[#f4d58b] to-[#b78a36] transition-transform duration-300 ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* DESKTOP BUTTONS */}

            <div className="hidden shrink-0 items-center gap-3 xl:flex">
              {/* LOGIN / LOGOUT ICON */}

              <button
                type="button"
                onClick={handleAuthClick}
                title={isLoggedIn ? t.logout : t.login}
                aria-label={isLoggedIn ? t.logout : t.login}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/60 bg-[#031e13] text-xl text-[#ebd082] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0d3b28] hover:shadow-lg"
              >
                {isLoggedIn ? <FaSignOutAlt /> : <FaUser />}
              </button>

              {/* LANGUAGE */}

              <button
                type="button"
                onClick={toggleLanguage}
                aria-label="Change language"
                className="flex items-center space-x-1.5 rounded-full border border-[#d4af37]/50 bg-[#031e13] px-3.5 py-3 text-xs font-bold text-[#ebd082] shadow-sm transition-all duration-300 hover:bg-[#0d3b28]"
              >
                <FaGlobe />
                <span>{lang === "en" ? "हिन्दी (Hindi)" : "English"}</span>
              </button>

              {/* BOOK NOW */}

              <button
                type="button"
                onClick={handleBookNow}
                className="flex items-center gap-2 rounded-full border border-[#d4af37] bg-gradient-to-r from-[#ebd082] to-[#d4af37] px-4 py-3 text-xs font-bold text-[#352609] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg 2xl:text-xs"
              >
                <FaCalendarAlt />
                {t.bookNow}
                <FaChevronRight className="text-[9px]" />
              </button>
            </div>

            {/* MOBILE MENU + AUTH + LANGUAGE */}

            <div className="flex items-center gap-2 xl:hidden">
              {/* MOBILE LOGIN / LOGOUT ICON */}

              <button
                type="button"
                onClick={handleAuthClick}
                title={isLoggedIn ? t.logout : t.login}
                aria-label={isLoggedIn ? t.logout : t.login}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d4af37]/50 bg-[#031e13] text-lg text-[#ebd082] shadow-sm transition-all hover:bg-[#0d3b28]"
              >
                {isLoggedIn ? <FaSignOutAlt /> : <FaUser />}
              </button>

              {/* MOBILE LANGUAGE */}

              <button
                type="button"
                onClick={toggleLanguage}
                aria-label="Change language"
                className="flex items-center space-x-1 rounded-xl border border-[#d4af37]/50 bg-[#031e13] px-3 py-2.5 text-xs font-bold text-[#ebd082] shadow-sm"
              >
                <FaGlobe />
                <span>{lang === "en" ? "हिन्दी" : "English"}</span>
              </button>

              {/* MENU BUTTON */}

              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d4af37]/50 bg-[#031e13] text-xl text-[#ebd082] shadow-sm transition-all hover:bg-[#0d3b28]"
                aria-label={isMenuOpen ? t.closeMenu : t.openMenu}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>

          {/* MOBILE MENU */}

          <div
            className={`overflow-hidden border-t border-[#d4af37]/25 bg-[#fcf8ed] transition-all duration-300 xl:hidden ${
              isMenuOpen
                ? "max-h-[85dvh] opacity-100"
                : "max-h-0 border-transparent opacity-0"
            }`}
            aria-hidden={!isMenuOpen}
          >
            <div className="max-h-[85dvh] space-y-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6">
              <div className="mb-3 flex items-center gap-2 border-b border-[#d4af37]/30 pb-3">
                <FaMosque className="text-lg text-[#a4771e]" />

                <span className="font-serif text-sm font-bold text-[#0d3b28]">
                  {t.exploreWebsite}
                </span>
              </div>

              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={(e) => handleNavigation(e, link.path)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "border-l-[3px] border-[#d4af37] bg-[#d4af37]/10 text-[#966d1b]"
                        : "border-l-[3px] border-transparent text-[#263d2e] hover:bg-[#d4af37]/10 hover:text-[#966d1b]"
                    }`
                  }
                >
                  {link.name}

                  <FaChevronRight className="text-[10px] opacity-50" />
                </NavLink>
              ))}

              {/* MOBILE LOGIN / LOGOUT BUTTON */}

              <button
                type="button"
                onClick={handleAuthClick}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#d4af37]/50 bg-[#031e13] py-3 text-sm font-bold text-[#ebd082] transition hover:bg-[#0d3b28]"
              >
                {isLoggedIn ? <FaSignOutAlt /> : <FaUser />}
                {isLoggedIn ? t.logout : t.login}
              </button>

              {/* MOBILE BOOK BUTTON */}

              <button
                type="button"
                onClick={handleBookNow}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ebd082] to-[#d4af37] py-3.5 text-sm font-bold text-[#352609] shadow-md transition-all hover:brightness-105"
              >
                <FaCalendarAlt />
                {t.bookAppointment}
                <FaArrowRight />
              </button>

              {/* MOBILE SOCIAL LINKS */}

              <div className="flex items-center justify-center gap-6 border-t border-[#d4af37]/30 pt-5 text-lg text-[#0d3b28]">
                <a href="#youtube" aria-label="YouTube">
                  <FaYoutube />
                </a>

                <a href="#facebook" aria-label="Facebook">
                  <FaFacebookF />
                </a>

                <a href="#instagram" aria-label="Instagram">
                  <FaInstagram />
                </a>

                <a href="#whatsapp" aria-label="WhatsApp">
                  <FaWhatsapp />
                </a>
              </div>
            </div>
          </div>
        </nav>
      </div>

      {/* LOGOUT CONFIRMATION MODAL */}

      {showLogoutConfirm && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
          onClick={cancelLogout}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-[#d4af37]/40 bg-[#fcf8ed] p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
          >
            {/* LOGOUT ICON */}

            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#031e13] text-2xl text-[#ebd082]">
              <FaSignOutAlt />
            </div>

            {/* TITLE */}

            <h2
              id="logout-title"
              className="font-serif text-2xl font-bold text-[#031e13]"
            >
              {t.confirmLogout}
            </h2>

            {/* MESSAGE */}

            <p className="mt-3 text-sm leading-6 text-gray-600">
              {t.logoutMessage}
            </p>

            {/* BUTTONS */}

            <div className="mt-6 flex items-center gap-3">
              {/* CANCEL */}

              <button
                type="button"
                onClick={cancelLogout}
                className="flex-1 rounded-xl border border-[#031e13]/20 bg-white px-4 py-3 text-sm font-bold text-[#031e13] transition hover:bg-gray-100"
              >
                {t.noCancel}
              </button>

              {/* CONFIRM LOGOUT */}

              <button
                type="button"
                onClick={confirmLogout}
                className="flex-1 rounded-xl bg-[#031e13] px-4 py-3 text-sm font-bold text-[#ebd082] shadow-md transition hover:bg-[#0d5034]"
              >
                {t.yesLogout}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;