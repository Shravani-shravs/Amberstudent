import React from "react";
import { NavLink } from "react-router-dom";
import { FiHome, FiBox, FiHeart, FiMessageCircle, FiUser, FiLogOut } from "react-icons/fi";

function Sidebar({ isOpen }) {
  return (
    <div
      className={`fixed top-0 left-0 h-screen w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-lg z-50 transition-transform duration-300 ${
        isOpen ? "translate-x-0" : "-translate-x-64"
      }`}
    >
      <div className="p-6 text-2xl font-bold tracking-wide">AmberStudent</div>
      <nav className="flex flex-col gap-4 px-6 mt-6">
        <NavLink to="/" className="flex items-center gap-3 hover:text-amber-400">
          <FiHome /> Home
        </NavLink>
        <NavLink to="/dashboard" className="flex items-center gap-3 hover:text-amber-400">
          <FiBox /> Bookings
        </NavLink>
        <NavLink to="/saved" className="flex items-center gap-3 hover:text-amber-400">
          <FiHeart /> Saved Properties
        </NavLink>
        <NavLink to="/messages" className="flex items-center gap-3 hover:text-amber-400">
          <FiMessageCircle /> Messages
        </NavLink>
         <NavLink to="/profile" className="flex items-center gap-3 hover:text-amber-400">
          <FiUser /> Profile
        </NavLink>
        <NavLink to="/logout" className="flex items-center gap-3 hover:text-red-400 mt-6">
          <FiLogOut /> Logout
        </NavLink>
      </nav>
    </div>
  );
}

export default Sidebar;
