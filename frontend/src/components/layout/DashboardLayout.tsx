import { Outlet } from "react-router-dom";
import Sidebar from "../app/Sidebar";
import { useState } from "react";
import { Menu } from "lucide-react";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen">
      {/* Mobile Menu Button - Hidden when sidebar is open */}
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed md:hidden top-4 left-4 z-50 p-2 hover:bg-gray-100 rounded-lg bg-white"
        >
          <Menu className="h-6 w-6" />
        </button>
      )}

      {/* Sidebar - Hidden on mobile, visible on tablet+ */}
      <div
        className={`fixed md:relative md:translate-x-0 transition-transform duration-300 z-40 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-100 w-full md:w-auto">
        <Outlet />
      </main>
    </div>
  );
}
