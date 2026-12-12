import React, { useState } from "react";
import DashboardMain from "./DashboardMain";
import Sidebar from "../components/Sidebar";

function AdminDashboard() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-[#f4f2ea] font-sans text-[#1b2e24] flex overflow-x-hidden">
      <Sidebar
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Yaha activeNav prop pass kiya hai */}
      <DashboardMain
        activeNav={activeNav}
        setSidebarOpen={setSidebarOpen}
      />
    </div>
  );
}

export default AdminDashboard;