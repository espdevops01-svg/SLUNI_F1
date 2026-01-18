// src/pages/TutorDashboard.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import tutorService from "../services/tutorService";

const TutorDashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const data = await tutorService.getDashboardData();
      setDashboardData(data);
    } catch (err) {
      setError("Failed to fetch dashboard data. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (error)
    return <div className="text-red-600 text-center py-10">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Tutor Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">
            Wallet Balance
          </h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            LKR {(dashboardData?.walletBalance || 0).toFixed(2)}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">
            Total Enrollments
          </h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {dashboardData?.totalEnrollments || 0}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Total Revenue</h3>
          <p className="text-3xl font-bold text-purple-600 mt-2">
            LKR {(dashboardData?.totalRevenue || 0).toFixed(2)}
          </p>
        </div>
      </div>

      {/* My Kuppis */}
      <div className="bg-white shadow rounded-lg p-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">My Kuppis</h2>
          <Link
            to="/tutor/kuppis/new"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Create New Kuppi
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left">Title</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Price</th>
                <th className="px-4 py-3 text-left">Enrollments</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {dashboardData?.kuppis?.map((kuppi) => (
                <tr key={kuppi.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{kuppi.title}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        kuppi.status === "APPROVED"
                          ? "bg-green-100 text-green-800"
                          : kuppi.status === "PENDING"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {kuppi.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">LKR {kuppi.price}</td>
                  <td className="px-4 py-3">{kuppi.enrollments}</td>
                  <td className="px-4 py-3 space-x-2">
                    <Link
                      to={`/tutor/kuppis/${kuppi.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </Link>
                    <Link
                      to={`/tutor/kuppis/${kuppi.id}/edit`}
                      className="text-green-600 hover:underline"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Withdrawal & Questions Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Withdrawal Card */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Withdrawal Requests
          </h2>
          <p className="text-gray-600 mb-4">Manage your earnings withdrawals</p>
          <div className="flex space-x-4">
            <Link
              to="/tutor/withdrawals/new"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Request Withdrawal
            </Link>
            <Link
              to="/tutor/withdrawals"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              See All Requests
            </Link>
          </div>
        </div>

        {/* Questions Card */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Student Questions
          </h2>
          <p className="text-gray-600 mb-4">
            Answer questions from your students
          </p>
          <Link
            to="/tutor/questions"
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
          >
            View Questions
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TutorDashboard;
