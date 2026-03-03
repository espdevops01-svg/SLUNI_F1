import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const StudentProfile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await studentService.getStudentProfile();
      console.log("Student profile data:", data);
      setProfile(data);
    } catch (err) {
      console.error("Error fetching profile:", err);
      setError("Failed to load profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 text-red-600 font-medium">{error}</div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-10 text-gray-500">Profile not found</div>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 
                dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-5xl">
        {/* Header with back button */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/student/dashboard"
            className="inline-flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-xl shadow-sm transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            My Profile
          </h1>
        </div>

        {/* Main Profile Card */}
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden border border-gray-200/50 dark:border-gray-700/50">
          {/* Profile Header with Avatar */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-12 text-white">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Avatar */}
              <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center border-4 border-white/50">
                <span className="text-5xl font-bold text-white">
                  {profile.fullName?.charAt(0) || "S"}
                </span>
              </div>

              {/* Basic Info */}
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold mb-2">{profile.fullName}</h2>
                <p className="text-indigo-100 text-lg mb-1">{profile.email}</p>
                <p className="text-indigo-100">
                  Member since {formatDate(profile.joinedDate)}
                </p>
              </div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="p-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                  {profile.totalPurchasedKuppis || 0}
                </div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">
                  Purchased Kuppis
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/30 rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                  {profile.totalQuestionsAsked || 0}
                </div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">
                  Questions Asked
                </div>
              </div>

              <div className="bg-teal-50 dark:bg-teal-900/30 rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-2">
                  {profile.totalReviewsGiven || 0}
                </div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">
                  Reviews Given
                </div>
              </div>
            </div>

            {/* Academic Information */}
            <div className="bg-gray-50 dark:bg-gray-700/30 rounded-2xl p-6 mb-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <svg
                  className="w-6 h-6 mr-2 text-indigo-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
                Academic Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    University
                  </label>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {profile.university}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Department
                  </label>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {profile.department}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Degree
                  </label>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {profile.degree}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Academic Year
                  </label>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {profile.academicYear
                      ? `Year ${profile.academicYear}`
                      : "Not set"}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link
                to="/student/purchased-kuppis"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                         text-white font-bold py-4 px-6 rounded-2xl shadow-lg transform hover:scale-105 
                         transition-all duration-300 flex items-center justify-center gap-3"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                View My Purchased Kuppis
              </Link>

              <Link
                to="/student/my-university-subjects"
                className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 
                         text-white font-bold py-4 px-6 rounded-2xl shadow-lg transform hover:scale-105 
                         transition-all duration-300 flex items-center justify-center gap-3"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
                Browse University Subjects
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
