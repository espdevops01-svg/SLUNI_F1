// src/pages/WithdrawalRequests.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import tutorService from "../services/tutorService";

const WithdrawalRequests = () => {
  const [withdrawals, setWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchWithdrawals();
  }, []);

  const fetchWithdrawals = async () => {
    try {
      const data = await tutorService.getWithdrawalRequests();
      setWithdrawals(data);
    } catch (err) {
      setError("Failed to fetch withdrawal requests. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Withdrawal Requests
        </h1>
        <Link
          to="/tutor/withdrawals/new"
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        >
          Request Withdrawal
        </Link>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-2">Amount</th>
                <th className="px-4 py-2">Bank Details</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Processed By</th>
                <th className="px-4 py-2">Rejection Reason</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {withdrawals.map((withdrawal) => (
                <tr key={withdrawal.id} className="bg-gray-100">
                  <td className="border px-4 py-2">LKR {withdrawal.amount}</td>
                  <td className="border px-4 py-2">{withdrawal.bankDetails}</td>
                  <td className="border px-4 py-2">
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        withdrawal.status === "APPROVED"
                          ? "bg-green-200 text-green-800"
                          : withdrawal.status === "PENDING"
                          ? "bg-yellow-200 text-yellow-800"
                          : "bg-red-200 text-red-800"
                      }`}
                    >
                      {withdrawal.status}
                    </span>
                  </td>
                  <td className="border px-4 py-2">
                    {new Date(withdrawal.createdAt).toLocaleDateString()}
                  </td>
                  <td className="border px-4 py-2">
                    {withdrawal.processedBy
                      ? withdrawal.processedBy.fullName
                      : "N/A"}
                  </td>
                  <td className="border px-4 py-2">
                    {withdrawal.rejectionReason || "N/A"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WithdrawalRequests;
