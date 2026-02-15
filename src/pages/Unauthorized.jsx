// src/pages/Unauthorized.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";

const Unauthorized = () => {
  const { isAdmin, isTutor, isStudent } = useAuth();

  const getDashboardLink = () => {
    if (isAdmin) return "/master-data";
    if (isTutor) return "/tutor/dashboard";
    if (isStudent) return "/student/dashboard";
    return "/";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 border border-gray-200/50 dark:border-gray-700/50">
          <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-red-100 dark:bg-red-900/30 mb-6">
            <svg
              className="h-12 w-12 text-red-600 dark:text-red-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Access Denied
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            You don't have permission to access this page.
          </p>
          <Link
            to={getDashboardLink()}
            className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
