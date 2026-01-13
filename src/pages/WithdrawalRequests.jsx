// // src/pages/WithdrawalRequests.jsx
// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import tutorService from "../services/tutorService";

// const WithdrawalRequests = () => {
//   const [withdrawals, setWithdrawals] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchWithdrawals();
//   }, []);

//   const fetchWithdrawals = async () => {
//     try {
//       const data = await tutorService.getWithdrawalRequests();
//       setWithdrawals(data);
//     } catch (err) {
//       setError("Failed to fetch withdrawal requests. Please try again.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>;
//   }

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-3xl font-bold text-gray-800">
//           Withdrawal Requests
//         </h1>
//         <Link
//           to="/tutor/withdrawals/new"
//           className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
//         >
//           Request Withdrawal
//         </Link>
//       </div>

//       <div className="bg-white shadow-md rounded-lg p-6">
//         <div className="overflow-x-auto">
//           <table className="min-w-full bg-white">
//             <thead className="bg-gray-800 text-white">
//               <tr>
//                 <th className="px-4 py-2">Amount</th>
//                 <th className="px-4 py-2">Bank Details</th>
//                 <th className="px-4 py-2">Status</th>
//                 <th className="px-4 py-2">Date</th>
//                 <th className="px-4 py-2">Processed By</th>
//                 <th className="px-4 py-2">Rejection Reason</th>
//               </tr>
//             </thead>
//             <tbody className="text-gray-700">
//               {withdrawals.map((withdrawal) => (
//                 <tr key={withdrawal.id} className="bg-gray-100">
//                   <td className="border px-4 py-2">LKR {withdrawal.amount}</td>
//                   <td className="border px-4 py-2">{withdrawal.bankDetails}</td>
//                   <td className="border px-4 py-2">
//                     <span
//                       className={`px-2 py-1 rounded text-xs ${
//                         withdrawal.status === "APPROVED"
//                           ? "bg-green-200 text-green-800"
//                           : withdrawal.status === "PENDING"
//                           ? "bg-yellow-200 text-yellow-800"
//                           : "bg-red-200 text-red-800"
//                       }`}
//                     >
//                       {withdrawal.status}
//                     </span>
//                   </td>
//                   <td className="border px-4 py-2">
//                     {new Date(withdrawal.createdAt).toLocaleDateString()}
//                   </td>
//                   <td className="border px-4 py-2">
//                     {withdrawal.processedBy
//                       ? withdrawal.processedBy.fullName
//                       : "N/A"}
//                   </td>
//                   <td className="border px-4 py-2">
//                     {withdrawal.rejectionReason || "N/A"}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WithdrawalRequests;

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
      setWithdrawals(data || []);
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
    return <div className="text-red-600 text-center py-10">{error}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold text-gray-800">
          Withdrawal Requests
        </h1>
        <Link
          to="/tutor/withdrawals/new"
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition"
        >
          New Withdrawal Request
        </Link>
      </div>

      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Amount
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Bank Details
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Requested Date
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Processed By
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Rejection Reason
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {withdrawals.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No withdrawal requests found
                  </td>
                </tr>
              ) : (
                withdrawals.map((w) => (
                  <tr key={w.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 whitespace-nowrap font-medium">
                      LKR {Number(w.amount).toFixed(2)}
                    </td>
                    <td className="px-6 py-4">{w.bankDetails || "-"}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          w.status === "APPROVED"
                            ? "bg-green-100 text-green-800"
                            : w.status === "PENDING"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {w.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {w.createdAt
                        ? new Date(w.createdAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {w.processedBy?.fullName || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {w.rejectionReason || "-"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WithdrawalRequests;
