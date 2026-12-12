
import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import { LanguageProvider } from "./context/LanguageContext";

// Layout Components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Public Pages
import Homepage from "./pages/Homepage";
import Aboutpage from "./pages/Aboutpage";
import Knowledgepage from "./pages/Knowledgepage";
import Servicespage from "./pages/Servicespage";
import Appointmentpage from "./pages/Appointmentpage";
import Donatepage from "./pages/Donatepage";
import Contactpage from "./pages/Contactpage";
import AuthPage from "./pages/AuthPage";

// Dashboard Pages
import AdminDashboard from "./pages/AdminDashboard";
import Privacypage from "./pages/Privacypage";

// Payment Components
import AppointmentPaymentHeaderBanner from "./components/AppointmentPaymentHeaderBanner";
import ContactFormSection from "./components/ContactFormSection";
import ContactFAQSection from "./components/ContactFAQSection";

// Courses Components
import LearnReflectGrowBanner from "./components/LearnReflectGrowBanner";
import SpiritualCourses from "./components/SpiritualCourses";
import FeaturedCourseBanner from "./components/FeaturedCourseBanner";
import WhyChooseCoursesSection from "./components/WhyChooseCoursesSection";
import EnrollStepsSection from "./components/EnrollStepsSection";
import FAQSection from "./components/FAQSection";
import Paymentpage from "./pages/Paymentpage";
import AppointmentSuccessPage from "./pages/AppointmentSuccessPage";


// =====================================
// GET USER ROLE
// =====================================

const getUserRole = () => {
  try {
    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    return (
      user.role ||
      localStorage.getItem("role") ||
      null
    );

  } catch (error) {
    return localStorage.getItem("role") || null;
  }
};


// =====================================
// SCROLL TO TOP / SECTION
// =====================================

const ScrollToSection = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.replace("#", "");

      setTimeout(() => {
        const element = document.getElementById(sectionId);

        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 100);

    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [location]);

  return null;
};


// =====================================
// COURSES PAGE
// =====================================

const Courses = () => {
  return (
    <main>
      <LearnReflectGrowBanner />
      <SpiritualCourses />
      <FeaturedCourseBanner />
      <WhyChooseCoursesSection />
      <EnrollStepsSection />
      <FAQSection />
    </main>
  );
};


// =====================================
// PAYMENT PAGE
// =====================================

const Payment = () => {
  return (
    <main>
      <AppointmentPaymentHeaderBanner />
      <ContactFormSection />
      <ContactFAQSection />
    </main>
  );
};


// =====================================
// ROLE PROTECTED ROUTE
// =====================================

const RoleProtectedRoute = ({ allowedRole, children }) => {
  const role = getUserRole();
  const token = localStorage.getItem("token");

  if (!token || !role) {
    return <Navigate to="/auth" replace />;
  }

  if (role !== allowedRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};


// =====================================
// DASHBOARD ROLE REDIRECT
// =====================================

const RoleBasedDashboard = () => {
  const role = getUserRole();
  const token = localStorage.getItem("token");

  if (!token || !role) {
    return <Navigate to="/auth" replace />;
  }

  if (role === "admin") {
    return <Navigate to="/admindashboard" replace />;
  }

  if (role === "user") {
    return <Navigate to="/privacy" replace />;
  }

  return <Navigate to="/auth" replace />;
};


// =====================================
// NOT FOUND PAGE
// =====================================

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fcf8ed] px-4">

      <div className="text-center">

        <h1 className="text-8xl font-bold text-[#00351f]">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-[#00351f] mt-4">
          Page Not Found
        </h2>

        <p className="text-gray-600 mt-3">
          Sorry! The page you are looking for does not exist.
        </p>

        <button
          onClick={() => (window.location.href = "/")}
          className="mt-6 px-7 py-3 rounded-full bg-[#00351f] text-white hover:bg-[#031e13] transition"
        >
          Back to Home
        </button>

      </div>

    </div>
  );
};


// =====================================
// MAIN APP LAYOUT
// =====================================

const AppLayout = () => {

  const location = useLocation();

  // Hide Header and Footer on these pages
  const hideHeaderFooter =
    location.pathname === "/auth" ||
    location.pathname === "/admindashboard";

  return (
    <>

      {/* HEADER */}
      {!hideHeaderFooter && <Header />}


      {/* MAIN CONTENT */}
      <div className="min-h-screen bg-[#fcf8ed]">

        <Routes>

          {/* ================================= */}
          {/* PUBLIC PAGES */}
          {/* ================================= */}

          <Route
            path="/"
            element={<Homepage />}
          />

          <Route
            path="/about"
            element={<Aboutpage />}
          />

          <Route
            path="/knowledge"
            element={<Knowledgepage />}
          />

          <Route
            path="/courses"
            element={<Courses />}
          />

          <Route
            path="/services"
            element={<Servicespage />}
          />

          <Route
            path="/appointment"
            element={<Appointmentpage />}
          />

          <Route
            path="/donate"
            element={<Donatepage />}
          />

          <Route
            path="/contact"
            element={<Contactpage />}
          />

          {/* PAYMENT PAGE */}
          <Route
            path="/payment"
            element={<Payment />}
          />

          <Route
            path="/paymentpage"
            element={<Paymentpage />}
          />

          <Route
            path="/appointment-success"
            element={<AppointmentSuccessPage />}
          />


          {/* ================================= */}
          {/* LOGIN & REGISTER */}
          {/* ================================= */}

          <Route
            path="/auth"
            element={<AuthPage />}
          />


          {/* ================================= */}
          {/* ROLE BASED DASHBOARD */}
          {/* ================================= */}

          <Route
            path="/dashboard"
            element={<RoleBasedDashboard />}
          />


          {/* ================================= */}
          {/* ADMIN DASHBOARD */}
          {/* ONLY ADMIN CAN ACCESS */}
          {/* ================================= */}

          <Route
            path="/admindashboard"
            element={
              <RoleProtectedRoute allowedRole="admin">
                <AdminDashboard  />
              </RoleProtectedRoute>
            }
          />


          {/* ================================= */}
          {/* USER PRIVACY PAGE */}
          {/* ONLY USER CAN ACCESS */}
          {/* ================================= */}

          <Route
            path="/privacy"
            element={
              <RoleProtectedRoute allowedRole="user">
                <Privacypage />
              </RoleProtectedRoute>
            }
          />


          {/* ================================= */}
          {/* 404 PAGE */}
          {/* ================================= */}

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>

      </div>


      {/* FOOTER */}
      {!hideHeaderFooter && <Footer />}

    </>
  );
};


// =====================================
// APP COMPONENT
// =====================================

function App() {

  return (
    <LanguageProvider>

      <BrowserRouter>

        <ScrollToSection />

        <AppLayout />

      </BrowserRouter>

    </LanguageProvider>
  );
}

export default App;