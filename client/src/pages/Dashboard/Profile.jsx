import React from "react";
import { FiMail, FiFacebook, FiUser, FiPhone } from "react-icons/fi";
import { FaApple } from "react-icons/fa";

function Profile() {
  return (
    <div className="ml-64 px-8 py-10 min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100">
      <h1 className="text-4xl font-bold mb-2">👤 Your Profile</h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Manage your identity and login preferences.</p>

      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 max-w-xl">
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-1">Full Name</label>
          <input type="text" placeholder="Putta" className="w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-semibold mb-1">Mobile Number</label>
          <div className="flex gap-2">
            <input type="text" value="+91" readOnly className="w-20 px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300" />
            <input type="text" placeholder="Enter your number" className="flex-1 px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-semibold mb-1">Email Address</label>
          <input type="email" placeholder="putta@example.com" className="w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <div className="mt-8">
          <p className="text-sm font-semibold mb-2">Or log in using</p>
          <div className="flex flex-col gap-3">
            <button className="flex items-center gap-3 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
              <FiMail /> Continue with Email
            </button>
            <button className="flex items-center gap-3 px-4 py-2 rounded-lg bg-blue-800 text-white hover:bg-blue-900">
              <FiFacebook /> Continue with Facebook
            </button>
            <button className="flex items-center gap-3 px-4 py-2 rounded-lg bg-black text-white hover:bg-gray-900">
              <FaApple /> Continue with Apple
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
