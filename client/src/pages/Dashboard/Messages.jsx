import React from "react";
import { FiMessageCircle } from "react-icons/fi";

function Messages() {
  return (
    <div className="ml-64 px-8 py-10 min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100">
      <h1 className="text-3xl font-bold mb-4 flex items-center gap-2">
        <FiMessageCircle /> Messages
      </h1>
      <p className="mb-6 text-lg text-gray-600 dark:text-gray-300">
        Your inbox is empty. Agents will message you here once you start booking or saving properties.
      </p>

      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 max-w-xl">
        <h2 className="text-xl font-semibold mb-2">📬 How Messaging Works</h2>
        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300">
          <li>Chat with property managers directly</li>
          <li>Get updates on availability and offers</li>
          <li>Ask questions before booking</li>
        </ul>
        <button className="mt-6 px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600">
          Start Exploring
        </button>
      </div>
    </div>
  );
}

export default Messages;
