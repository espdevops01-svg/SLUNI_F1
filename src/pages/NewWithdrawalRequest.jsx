// // // src/pages/NewWithdrawalRequest.jsx
// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";
// // import tutorService from "../services/tutorService";

// // const NewWithdrawalRequest = () => {
// //   const { user } = useAuth();
// //   const navigate = useNavigate();

// //   const [formData, setFormData] = useState({
// //     amount: "",
// //     bankDetails: "",
// //   });

// //   const [error, setError] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [success, setSuccess] = useState(false);

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({
// //       ...prev,
// //       [name]: value,
// //     }));
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     setLoading(true);

// //     try {
// //       await tutorService.createWithdrawalRequest(formData);
// //       setSuccess(true);
// //     } catch (err) {
// //       setError(
// //         err.response?.data?.message ||
// //           "Failed to create withdrawal request. Please try again."
// //       );
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (success) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
// //         <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
// //           <div className="text-center">
// //             <svg
// //               className="mx-auto h-12 w-12 text-green-500"
// //               fill="none"
// //               viewBox="0 0 24 24"
// //               stroke="currentColor"
// //             >
// //               <path
// //                 strokeLinecap="round"
// //                 strokeLinejoin="round"
// //                 strokeWidth="2"
// //                 d="M5 13l4 4L19 7"
// //               />
// //             </svg>
// //             <h2 className="mt-4 text-xl font-semibold text-gray-900">
// //               Withdrawal Request Submitted!
// //             </h2>
// //             <p className="mt-2 text-sm text-gray-600">
// //               Your withdrawal request has been submitted and will be reviewed by
// //               an admin.
// //             </p>
// //             <div className="mt-6">
// //               <button
// //                 onClick={() => navigate("/tutor/withdrawals")}
// //                 className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
// //               >
// //                 View Withdrawal Requests
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="container mx-auto px-4 py-8">
// //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// //         Request Withdrawal
// //       </h1>

// //       <div className="bg-white shadow-md rounded-lg p-6">
// //         {error && (
// //           <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 mb-6">
// //             {error}
// //           </div>
// //         )}

// //         <form onSubmit={handleSubmit}>
// //           <div className="mb-6">
// //             <label
// //               className="block text-gray-700 text-sm font-bold mb-2"
// //               htmlFor="amount"
// //             >
// //               Amount (LKR)
// //             </label>
// //             <input
// //               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //               id="amount"
// //               name="amount"
// //               type="number"
// //               step="0.01"
// //               placeholder="Amount"
// //               value={formData.amount}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           <div className="mb-6">
// //             <label
// //               className="block text-gray-700 text-sm font-bold mb-2"
// //               htmlFor="bankDetails"
// //             >
// //               Bank Details
// //             </label>
// //             <textarea
// //               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //               id="bankDetails"
// //               name="bankDetails"
// //               rows="4"
// //               placeholder="Bank Name, Account Number, Account Holder Name"
// //               value={formData.bankDetails}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           <div className="flex justify-end">
// //             <button
// //               type="button"
// //               className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
// //               onClick={() => navigate("/tutor/withdrawals")}
// //             >
// //               Cancel
// //             </button>
// //             <button
// //               type="submit"
// //               disabled={loading}
// //               className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
// //             >
// //               {loading ? "Submitting..." : "Submit Request"}
// //             </button>
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default NewWithdrawalRequest;

// // src/pages/NewWithdrawalRequest.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import tutorService from "../services/tutorService";

// const NewWithdrawalRequest = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     amount: "",
//     bankDetails: "",
//   });

//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       await tutorService.createWithdrawalRequest(formData);
//       setSuccess(true);
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//           "Failed to submit withdrawal request. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (success) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
//         <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg text-center">
//           <svg
//             className="mx-auto h-16 w-16 text-green-500"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M5 13l4 4L19 7"
//             />
//           </svg>
//           <h2 className="mt-6 text-2xl font-bold text-gray-900">
//             Request Submitted!
//           </h2>
//           <p className="mt-3 text-gray-600">
//             Your withdrawal request has been sent successfully. It will be
//             reviewed by an admin soon.
//           </p>
//           <div className="mt-8">
//             <button
//               onClick={() => navigate("/tutor/dashboard")}
//               className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition"
//             >
//               Back to Dashboard
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto px-4 py-8 max-w-2xl">
//       <h1 className="text-3xl font-bold text-gray-800 mb-8">
//         Request Withdrawal
//       </h1>

//       <div className="bg-white shadow-xl rounded-xl p-8">
//         {error && (
//           <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div>
//             <label
//               htmlFor="amount"
//               className="block text-sm font-medium text-gray-700 mb-2"
//             >
//               Amount (LKR)
//             </label>
//             <input
//               id="amount"
//               name="amount"
//               type="number"
//               step="0.01"
//               min="1"
//               required
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               placeholder="Enter amount"
//               value={formData.amount}
//               onChange={handleChange}
//             />
//           </div>

//           <div>
//             <label
//               htmlFor="bankDetails"
//               className="block text-sm font-medium text-gray-700 mb-2"
//             >
//               Bank Details
//             </label>
//             <textarea
//               id="bankDetails"
//               name="bankDetails"
//               rows={4}
//               required
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               placeholder="Bank Name, Account Number, Branch, Account Holder Name..."
//               value={formData.bankDetails}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="flex flex-col sm:flex-row gap-4 justify-end pt-6">
//             <button
//               type="button"
//               onClick={() => navigate("/tutor/dashboard")}
//               className="px-8 py-3 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition"
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               disabled={loading}
//               className={`px-8 py-3 text-white font-medium rounded-lg transition ${
//                 loading
//                   ? "bg-green-400 cursor-not-allowed"
//                   : "bg-green-600 hover:bg-green-700"
//               }`}
//             >
//               {loading ? "Submitting..." : "Submit Request"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default NewWithdrawalRequest;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import tutorService from "../services/tutorService";

const NewWithdrawalRequest = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    amount: "",
    bankDetails: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await tutorService.createWithdrawalRequest(formData);
      setSuccess(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to submit withdrawal request. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 
                  dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 flex items-center justify-center py-12 px-4"
      >
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 max-w-md w-full text-center border border-gray-200/50 dark:border-gray-700/50">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/30 mb-6">
            <svg
              className="h-12 w-12 text-green-600 dark:text-green-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Request Submitted!
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
            Your withdrawal request has been sent successfully. It will be
            reviewed by an admin soon.
          </p>
          <div>
            <button
              onClick={() => navigate("/tutor/dashboard")}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                       text-white font-bold py-3 px-8 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 
                dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-2xl">
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">
            Request Withdrawal
          </h1>

          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 text-red-700 dark:text-red-300 rounded-2xl">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="amount"
                className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
              >
                Amount (LKR)
              </label>
              <input
                id="amount"
                name="amount"
                type="number"
                step="0.01"
                min="1"
                required
                className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                         bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                         focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                placeholder="Enter amount"
                value={formData.amount}
                onChange={handleChange}
              />
            </div>

            <div>
              <label
                htmlFor="bankDetails"
                className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
              >
                Bank Details
              </label>
              <textarea
                id="bankDetails"
                name="bankDetails"
                rows={4}
                required
                className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                         bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                         focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                placeholder="Bank Name, Account Number, Branch, Account Holder Name..."
                value={formData.bankDetails}
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-end pt-6">
              <button
                type="button"
                onClick={() => navigate("/tutor/dashboard")}
                className="px-8 py-4 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 
                         text-gray-800 dark:text-gray-200 rounded-2xl font-bold transition-colors text-lg"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className={`px-8 py-4 text-white font-bold rounded-2xl shadow-lg transition-all text-lg ${
                  loading
                    ? "bg-green-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 transform hover:scale-105"
                }`}
              >
                {loading ? "Submitting..." : "Submit Request"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewWithdrawalRequest;
