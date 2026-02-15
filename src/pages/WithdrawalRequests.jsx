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
//       setWithdrawals(data || []);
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
//     return <div className="text-red-600 text-center py-10">{error}</div>;
//   }

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
//         <h1 className="text-3xl font-bold text-gray-800">
//           Withdrawal Requests
//         </h1>
//         <Link
//           to="/tutor/withdrawals/new"
//           className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition"
//         >
//           New Withdrawal Request
//         </Link>
//       </div>

//       <div className="bg-white shadow-lg rounded-xl overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-800 text-white">
//               <tr>
//                 <th className="px-6 py-4 text-left text-sm font-semibold">
//                   Amount
//                 </th>
//                 <th className="px-6 py-4 text-left text-sm font-semibold">
//                   Bank Details
//                 </th>
//                 <th className="px-6 py-4 text-left text-sm font-semibold">
//                   Status
//                 </th>
//                 <th className="px-6 py-4 text-left text-sm font-semibold">
//                   Requested Date
//                 </th>
//                 <th className="px-6 py-4 text-left text-sm font-semibold">
//                   Processed By
//                 </th>
//                 <th className="px-6 py-4 text-left text-sm font-semibold">
//                   Rejection Reason
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200 bg-white">
//               {withdrawals.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="px-6 py-10 text-center text-gray-500"
//                   >
//                     No withdrawal requests found
//                   </td>
//                 </tr>
//               ) : (
//                 withdrawals.map((w) => (
//                   <tr key={w.id} className="hover:bg-gray-50 transition">
//                     <td className="px-6 py-4 whitespace-nowrap font-medium">
//                       LKR {Number(w.amount).toFixed(2)}
//                     </td>
//                     <td className="px-6 py-4">{w.bankDetails || "-"}</td>
//                     <td className="px-6 py-4">
//                       <span
//                         className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
//                           w.status === "APPROVED"
//                             ? "bg-green-100 text-green-800"
//                             : w.status === "PENDING"
//                             ? "bg-yellow-100 text-yellow-800"
//                             : "bg-red-100 text-red-800"
//                         }`}
//                       >
//                         {w.status}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
//                       {w.createdAt
//                         ? new Date(w.createdAt).toLocaleDateString()
//                         : "-"}
//                     </td>
//                     <td className="px-6 py-4 text-sm text-gray-600">
//                       {w.processedBy?.fullName || "-"}
//                     </td>
//                     <td className="px-6 py-4 text-sm text-gray-600">
//                       {w.rejectionReason || "-"}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WithdrawalRequests;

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
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-600 text-center py-10 font-medium">{error}</div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 
                dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">
            Withdrawal Requests
          </h1>
          <Link
            to="/tutor/withdrawals/new"
            className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 
                     text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            New Withdrawal Request
          </Link>
        </div>

        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden border border-gray-200/50 dark:border-gray-700/50">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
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
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800">
                {withdrawals.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-10 text-center text-gray-500 dark:text-gray-400"
                    >
                      No withdrawal requests found
                    </td>
                  </tr>
                ) : (
                  withdrawals.map((w) => (
                    <tr
                      key={w.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
                    >
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900 dark:text-white">
                        LKR {Number(w.amount).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                        {w.bankDetails || "-"}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                            w.status === "APPROVED"
                              ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                              : w.status === "PENDING"
                                ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                                : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                          }`}
                        >
                          {w.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                        {w.createdAt
                          ? new Date(w.createdAt).toLocaleDateString()
                          : "-"}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {w.processedBy?.fullName || "-"}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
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
    </div>
  );
};

export default WithdrawalRequests;
