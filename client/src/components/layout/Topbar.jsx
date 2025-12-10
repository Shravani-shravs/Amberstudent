import React from "react";
import NotificationBell from "../dashboard/NotificationBell";
import DarkModeToggle from "../common/DarkModeToggle";

function Topbar({ toggleSidebar, visible }) {
  return (
    <div
      className={`fixed top-0 left-0 right-0 px-6 py-4 flex justify-between items-center bg-white dark:bg-gray-900 shadow z-40 transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Left: ☰ + Logo */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="text-2xl font-bold text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-amber-400"
        >
          ☰
         </button>
        <span className="text-xl font-bold text-gray-800 dark:text-white">AmberStudent</span>
      </div>

      {/* Right: Notifications + Dark Mode */}
      <div className="flex items-center gap-6">
        <NotificationBell />
        <DarkModeToggle />
      </div>
    </div>
  );
}

export default Topbar;
