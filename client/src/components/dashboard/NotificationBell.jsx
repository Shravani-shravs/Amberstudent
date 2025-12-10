import React, { useState } from "react";
import { FiBell } from "react-icons/fi";

const notifications = [
  { id: 1, message: "New message from AXO Waterloo agent", time: "2h ago" },
  { id: 2, message: "Offer expires in 2 days", time: "1d ago" },
  { id: 3, message: "Booking confirmed for Moonraker Point", time: "3d ago" },
];

function NotificationBell() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-amber-400 transition"
      >
        <FiBell size={24} />
        {notifications.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">
            {notifications.length}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden z-50">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 font-semibold text-gray-800 dark:text-gray-100">
            Notifications
          </div>
          <ul className="max-h-60 overflow-y-auto">
            {notifications.map((note) => (
              <li key={note.id} className="px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                <p className="text-sm text-gray-700 dark:text-gray-200">{note.message}</p>
                <span className="text-xs text-gray-500 dark:text-gray-400">{note.time}</span>
              </li>
            ))}
          </ul>
          <div className="px-4 py-2 text-center text-sm text-blue-600 dark:text-amber-400 hover:underline cursor-pointer">
            View all
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
