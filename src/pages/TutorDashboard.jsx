// // // // src/pages/TutorDashboard.jsx
// // // import React, { useState, useEffect } from "react";
// // // import { Link } from "react-router-dom";
// // // import { useAuth } from "../utils/AuthContext";
// // // import tutorService from "../services/tutorService";

// // // const TutorDashboard = () => {
// // //   const { user } = useAuth();
// // //   const [dashboardData, setDashboardData] = useState(null);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");

// // //   useEffect(() => {
// // //     fetchDashboardData();
// // //   }, []);

// // //   const fetchDashboardData = async () => {
// // //     try {
// // //       const data = await tutorService.getDashboardData();
// // //       setDashboardData(data);
// // //     } catch (err) {
// // //       setError("Failed to fetch dashboard data. Please try again.");
// // //       console.error(err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   if (loading) return <div className="text-center py-10">Loading...</div>;
// // //   if (error)
// // //     return <div className="text-red-600 text-center py-10">{error}</div>;

// // //   return (
// // //     <div className="container mx-auto px-4 py-8">
// // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">Tutor Dashboard</h1>

// // //       {/* Stats Cards */}
// // //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
// // //         <div className="bg-white p-6 rounded-lg shadow">
// // //           <h3 className="text-lg font-semibold text-gray-700">
// // //             Wallet Balance
// // //           </h3>
// // //           <p className="text-3xl font-bold text-green-600 mt-2">
// // //             LKR {(dashboardData?.walletBalance || 0).toFixed(2)}
// // //           </p>
// // //         </div>

// // //         <div className="bg-white p-6 rounded-lg shadow">
// // //           <h3 className="text-lg font-semibold text-gray-700">
// // //             Total Enrollments
// // //           </h3>
// // //           <p className="text-3xl font-bold text-blue-600 mt-2">
// // //             {dashboardData?.totalEnrollments || 0}
// // //           </p>
// // //         </div>

// // //         <div className="bg-white p-6 rounded-lg shadow">
// // //           <h3 className="text-lg font-semibold text-gray-700">Total Revenue</h3>
// // //           <p className="text-3xl font-bold text-purple-600 mt-2">
// // //             LKR {(dashboardData?.totalRevenue || 0).toFixed(2)}
// // //           </p>
// // //         </div>
// // //       </div>

// // //       {/* My Kuppis */}
// // //       <div className="bg-white shadow rounded-lg p-6 mb-8">
// // //         <div className="flex justify-between items-center mb-4">
// // //           <h2 className="text-xl font-bold text-gray-800">My Kuppis</h2>
// // //           <Link
// // //             to="/tutor/kuppis/new"
// // //             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
// // //           >
// // //             Create New Kuppi
// // //           </Link>
// // //         </div>

// // //         <div className="overflow-x-auto">
// // //           <table className="min-w-full">
// // //             <thead className="bg-gray-100">
// // //               <tr>
// // //                 <th className="px-4 py-3 text-left">Title</th>
// // //                 <th className="px-4 py-3 text-left">Status</th>
// // //                 <th className="px-4 py-3 text-left">Price</th>
// // //                 <th className="px-4 py-3 text-left">Enrollments</th>
// // //                 <th className="px-4 py-3 text-left">Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {dashboardData?.kuppis?.map((kuppi) => (
// // //                 <tr key={kuppi.id} className="border-t hover:bg-gray-50">
// // //                   <td className="px-4 py-3">{kuppi.title}</td>
// // //                   <td className="px-4 py-3">
// // //                     <span
// // //                       className={`px-2 py-1 rounded-full text-xs ${
// // //                         kuppi.status === "APPROVED"
// // //                           ? "bg-green-100 text-green-800"
// // //                           : kuppi.status === "PENDING"
// // //                           ? "bg-yellow-100 text-yellow-800"
// // //                           : "bg-red-100 text-red-800"
// // //                       }`}
// // //                     >
// // //                       {kuppi.status}
// // //                     </span>
// // //                   </td>
// // //                   <td className="px-4 py-3">LKR {kuppi.price}</td>
// // //                   <td className="px-4 py-3">{kuppi.enrollments}</td>
// // //                   <td className="px-4 py-3 space-x-2">
// // //                     <Link
// // //                       to={`/tutor/kuppis/${kuppi.id}`}
// // //                       className="text-blue-600 hover:underline"
// // //                     >
// // //                       View
// // //                     </Link>
// // //                     <Link
// // //                       to={`/tutor/kuppis/${kuppi.id}/edit`}
// // //                       className="text-green-600 hover:underline"
// // //                     >
// // //                       Edit
// // //                     </Link>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       </div>

// // //       {/* Withdrawal & Questions Cards */}
// // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// // //         {/* Withdrawal Card */}
// // //         <div className="bg-white shadow rounded-lg p-6">
// // //           <h2 className="text-xl font-bold text-gray-800 mb-4">
// // //             Withdrawal Requests
// // //           </h2>
// // //           <p className="text-gray-600 mb-4">Manage your earnings withdrawals</p>
// // //           <div className="flex space-x-4">
// // //             <Link
// // //               to="/tutor/withdrawals/new"
// // //               className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
// // //             >
// // //               Request Withdrawal
// // //             </Link>
// // //             <Link
// // //               to="/tutor/withdrawals"
// // //               className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
// // //             >
// // //               See All Requests
// // //             </Link>
// // //           </div>
// // //         </div>

// // //         {/* Questions Card */}
// // //         <div className="bg-white shadow rounded-lg p-6">
// // //           <h2 className="text-xl font-bold text-gray-800 mb-4">
// // //             Student Questions
// // //           </h2>
// // //           <p className="text-gray-600 mb-4">
// // //             Answer questions from your students
// // //           </p>
// // //           <Link
// // //             to="/tutor/questions"
// // //             className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
// // //           >
// // //             View Questions
// // //           </Link>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default TutorDashboard;

// // // src/pages/TutorDashboard.jsx
// // import React, { useState, useEffect } from "react";
// // import { Link } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";
// // import tutorService from "../services/tutorService";

// // const TutorDashboard = () => {
// //   const { user } = useAuth();
// //   const [dashboardData, setDashboardData] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     fetchDashboardData();
// //   }, []);

// //   const fetchDashboardData = async () => {
// //     try {
// //       const data = await tutorService.getDashboardData();
// //       setDashboardData(data);
// //     } catch (err) {
// //       setError("Failed to fetch dashboard data. Please try again.");
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (loading) return <div className="text-center py-10">Loading...</div>;
// //   if (error)
// //     return <div className="text-red-600 text-center py-10">{error}</div>;

// //   return (
// //     <div className="container mx-auto px-4 py-8">
// //       <h1 className="text-3xl font-bold text-gray-800 mb-6">Tutor Dashboard</h1>

// //       {/* Stats Cards */}
// //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
// //         <div className="bg-white p-6 rounded-lg shadow">
// //           <h3 className="text-lg font-semibold text-gray-700">
// //             Wallet Balance
// //           </h3>
// //           <p className="text-3xl font-bold text-green-600 mt-2">
// //             LKR {(dashboardData?.walletBalance || 0).toFixed(2)}
// //           </p>
// //         </div>
// //         <div className="bg-white p-6 rounded-lg shadow">
// //           <h3 className="text-lg font-semibold text-gray-700">
// //             Total Enrollments
// //           </h3>
// //           <p className="text-3xl font-bold text-blue-600 mt-2">
// //             {dashboardData?.totalEnrollments || 0}
// //           </p>
// //         </div>
// //         <div className="bg-white p-6 rounded-lg shadow">
// //           <h3 className="text-lg font-semibold text-gray-700">Total Revenue</h3>
// //           <p className="text-3xl font-bold text-purple-600 mt-2">
// //             LKR {(dashboardData?.totalRevenue || 0).toFixed(2)}
// //           </p>
// //         </div>
// //       </div>

// //       {/* My Kuppis */}
// //       <div className="bg-white shadow rounded-lg p-6 mb-8">
// //         <div className="flex justify-between items-center mb-4">
// //           <h2 className="text-xl font-bold text-gray-800">My Kuppis</h2>
// //           <Link
// //             to="/tutor/kuppis/new"
// //             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
// //           >
// //             Create New Kuppi
// //           </Link>
// //         </div>
// //         <div className="overflow-x-auto">
// //           <table className="min-w-full">
// //             <thead className="bg-gray-100">
// //               <tr>
// //                 <th className="px-4 py-3 text-left">Image</th>
// //                 <th className="px-4 py-3 text-left">Title</th>
// //                 <th className="px-4 py-3 text-left">Status</th>
// //                 <th className="px-4 py-3 text-left">Price</th>
// //                 <th className="px-4 py-3 text-left">Enrollments</th>
// //                 <th className="px-4 py-3 text-left">Actions</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {dashboardData?.kuppis?.map((kuppi) => (
// //                 <tr key={kuppi.id} className="border-t hover:bg-gray-50">
// //                   <td className="px-4 py-3">
// //                     {kuppi.imageUrl ? (
// //                       <img
// //                         src={kuppi.imageUrl}
// //                         alt={kuppi.title}
// //                         className="h-12 w-12 object-cover rounded"
// //                       />
// //                     ) : (
// //                       <div className="h-12 w-12 bg-gray-200 rounded flex items-center justify-center text-gray-500">
// //                         <svg
// //                           className="h-6 w-6"
// //                           fill="none"
// //                           viewBox="0 0 24 24"
// //                           stroke="currentColor"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth={2}
// //                             d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
// //                           />
// //                         </svg>
// //                       </div>
// //                     )}
// //                   </td>
// //                   <td className="px-4 py-3">{kuppi.title}</td>
// //                   <td className="px-4 py-3">
// //                     <span
// //                       className={`px-2 py-1 rounded-full text-xs ${
// //                         kuppi.status === "APPROVED"
// //                           ? "bg-green-100 text-green-800"
// //                           : kuppi.status === "PENDING"
// //                             ? "bg-yellow-100 text-yellow-800"
// //                             : "bg-red-100 text-red-800"
// //                       }`}
// //                     >
// //                       {kuppi.status}
// //                     </span>
// //                   </td>
// //                   <td className="px-4 py-3">LKR {kuppi.price}</td>
// //                   <td className="px-4 py-3">{kuppi.enrollments}</td>
// //                   <td className="px-4 py-3 space-x-2">
// //                     <Link
// //                       to={`/tutor/kuppis/${kuppi.id}`}
// //                       className="text-blue-600 hover:underline"
// //                     >
// //                       View
// //                     </Link>
// //                     <Link
// //                       to={`/tutor/kuppis/${kuppi.id}/edit`}
// //                       className="text-green-600 hover:underline"
// //                     >
// //                       Edit
// //                     </Link>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>

// //       {/* Withdrawal & Questions Cards */}
// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //         {/* Withdrawal Card */}
// //         <div className="bg-white shadow rounded-lg p-6">
// //           <h2 className="text-xl font-bold text-gray-800 mb-4">
// //             Withdrawal Requests
// //           </h2>
// //           <p className="text-gray-600 mb-4">Manage your earnings withdrawals</p>
// //           <div className="flex space-x-4">
// //             <Link
// //               to="/tutor/withdrawals/new"
// //               className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
// //             >
// //               Request Withdrawal
// //             </Link>
// //             <Link
// //               to="/tutor/withdrawals"
// //               className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
// //             >
// //               See All Requests
// //             </Link>
// //           </div>
// //         </div>

// //         {/* Questions Card */}
// //         <div className="bg-white shadow rounded-lg p-6">
// //           <h2 className="text-xl font-bold text-gray-800 mb-4">
// //             Student Questions
// //           </h2>
// //           <p className="text-gray-600 mb-4">
// //             Answer questions from your students
// //           </p>
// //           <Link
// //             to="/tutor/questions"
// //             className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
// //           >
// //             View Questions
// //           </Link>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default TutorDashboard;

// // src/pages/TutorDashboard.jsx
// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";
// import tutorService from "../services/tutorService";

// const TutorDashboard = () => {
//   const { user } = useAuth();
//   const [dashboardData, setDashboardData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const data = await tutorService.getDashboardData();
//         console.log("=== DASHBOARD FULL RESPONSE ===", data);

//         if (data?.kuppis?.length > 0) {
//           console.log(`Found ${data.kuppis.length} kuppis in dashboard`);
//           data.kuppis.forEach((kuppi, index) => {
//             console.log(`Kuppi #${index + 1}:`, {
//               id: kuppi.id,
//               title: kuppi.title,
//               status: kuppi.status,
//               price: kuppi.price,
//               enrollments: kuppi.enrollments,
//               imageUrl: kuppi.imageUrl,
//               coverImage: kuppi.coverImage,
//               thumbnail: kuppi.thumbnail,
//               image: kuppi.image,
//               anyImageField:
//                 !!kuppi.imageUrl ||
//                 !!kuppi.coverImage ||
//                 !!kuppi.thumbnail ||
//                 !!kuppi.image,
//             });
//           });
//         } else {
//           console.log("No kuppis array found in dashboard response");
//         }

//         setDashboardData(data);
//       } catch (err) {
//         console.error("Dashboard fetch error:", err);
//         setError("Failed to load dashboard data. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDashboardData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="text-center py-10 text-red-600 font-medium">{error}</div>
//     );
//   }

//   const kuppis = dashboardData?.kuppis || [];

//   return (
//     <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
//       <h1 className="text-3xl font-bold text-gray-900 mb-8">Tutor Dashboard</h1>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//           <h3 className="text-lg font-semibold text-gray-600">
//             Wallet Balance
//           </h3>
//           <p className="text-4xl font-bold text-green-600 mt-2">
//             LKR {(dashboardData?.walletBalance || 0).toFixed(2)}
//           </p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//           <h3 className="text-lg font-semibold text-gray-600">
//             Total Enrollments
//           </h3>
//           <p className="text-4xl font-bold text-blue-600 mt-2">
//             {dashboardData?.totalEnrollments || 0}
//           </p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//           <h3 className="text-lg font-semibold text-gray-600">Total Revenue</h3>
//           <p className="text-4xl font-bold text-purple-600 mt-2">
//             LKR {(dashboardData?.totalRevenue || 0).toFixed(2)}
//           </p>
//         </div>
//       </div>

//       {/* My Kuppis Table */}
//       <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden mb-10">
//         <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between bg-gray-50">
//           <h2 className="text-xl font-bold text-gray-900">My Kuppis</h2>
//           <Link
//             to="/tutor/kuppis/new"
//             className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
//           >
//             + Create New Kuppi
//           </Link>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-28">
//                   Cover
//                 </th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                   Title
//                 </th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-32">
//                   Status
//                 </th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-32">
//                   Price
//                 </th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-36">
//                   Enrollments
//                 </th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-40">
//                   Actions
//                 </th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-gray-200">
//               {kuppis.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="px-6 py-16 text-center text-gray-500 italic"
//                   >
//                     You haven't created any kuppis yet.
//                   </td>
//                 </tr>
//               ) : (
//                 kuppis.map((kuppi) => {
//                   // Currently no image field exists in the list response
//                   const imageSrc =
//                     kuppi.imageUrl ||
//                     kuppi.coverImage ||
//                     kuppi.thumbnail ||
//                     kuppi.image ||
//                     "";

//                   return (
//                     <tr
//                       key={kuppi.id}
//                       className="hover:bg-gray-50 transition-colors"
//                     >
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         {imageSrc ? (
//                           <img
//                             src={imageSrc}
//                             alt={kuppi.title}
//                             className="h-16 w-24 object-cover rounded-md border border-gray-200 shadow-sm"
//                             onError={(e) => {
//                               console.warn(
//                                 `Failed to load image for kuppi ${kuppi.id}: ${imageSrc}`,
//                               );
//                               e.target.src =
//                                 "https://placehold.co/96x64?text=Image+Error";
//                             }}
//                           />
//                         ) : (
//                           <div className="h-16 w-24 bg-gray-100 rounded-md flex items-center justify-center text-gray-400 text-xs border border-gray-200">
//                             No cover
//                           </div>
//                         )}
//                       </td>

//                       <td className="px-6 py-4 font-medium text-gray-900">
//                         {kuppi.title || "—"}
//                       </td>

//                       <td className="px-6 py-4">
//                         <span
//                           className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
//                             kuppi.status === "APPROVED"
//                               ? "bg-green-100 text-green-800"
//                               : kuppi.status === "PENDING"
//                                 ? "bg-yellow-100 text-yellow-800"
//                                 : "bg-red-100 text-red-800"
//                           }`}
//                         >
//                           {kuppi.status || "—"}
//                         </span>
//                       </td>

//                       <td className="px-6 py-4 text-gray-700 font-medium">
//                         {kuppi.price
//                           ? `LKR ${Number(kuppi.price).toLocaleString()}`
//                           : "—"}
//                       </td>

//                       <td className="px-6 py-4 text-gray-700">
//                         {kuppi.enrollments ?? 0}
//                       </td>

//                       <td className="px-6 py-4 text-sm">
//                         <Link
//                           to={`/tutor/kuppis/${kuppi.id}`}
//                           className="text-blue-600 hover:text-blue-800 font-medium mr-4"
//                         >
//                           View
//                         </Link>
//                         <Link
//                           to={`/tutor/kuppis/${kuppi.id}/edit`}
//                           className="text-green-600 hover:text-green-800 font-medium"
//                         >
//                           Edit
//                         </Link>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Withdrawal & Questions Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="bg-white shadow-sm rounded-xl border border-gray-200 p-6">
//           <h2 className="text-xl font-bold text-gray-900 mb-3">
//             Withdrawal Requests
//           </h2>
//           <p className="text-gray-600 mb-5">Manage your earnings withdrawals</p>
//           <div className="flex flex-wrap gap-4">
//             <Link
//               to="/tutor/withdrawals/new"
//               className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
//             >
//               Request Withdrawal
//             </Link>
//             <Link
//               to="/tutor/withdrawals"
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
//             >
//               See All Requests
//             </Link>
//           </div>
//         </div>

//         <div className="bg-white shadow-sm rounded-xl border border-gray-200 p-6">
//           <h2 className="text-xl font-bold text-gray-900 mb-3">
//             Student Questions
//           </h2>
//           <p className="text-gray-600 mb-5">
//             Answer questions from your students
//           </p>
//           <Link
//             to="/tutor/questions"
//             className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
//           >
//             View Questions
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TutorDashboard;

// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";
// import tutorService from "../services/tutorService";

// const TutorDashboard = () => {
//   const { user } = useAuth();
//   const [dashboardData, setDashboardData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const data = await tutorService.getDashboardData();
//         console.log("=== DASHBOARD FULL RESPONSE ===", data);

//         if (data?.kuppis?.length > 0) {
//           console.log(`Found ${data.kuppis.length} kuppis in dashboard`);
//           data.kuppis.forEach((kuppi, index) => {
//             console.log(`Kuppi #${index + 1}:`, {
//               id: kuppi.id,
//               title: kuppi.title,
//               status: kuppi.status,
//               price: kuppi.price,
//               enrollments: kuppi.enrollments,
//               imageUrl: kuppi.imageUrl,
//               coverImage: kuppi.coverImage,
//               thumbnail: kuppi.thumbnail,
//               image: kuppi.image,
//               anyImageField:
//                 !!kuppi.imageUrl ||
//                 !!kuppi.coverImage ||
//                 !!kuppi.thumbnail ||
//                 !!kuppi.image,
//             });
//           });
//         } else {
//           console.log("No kuppis array found in dashboard response");
//         }

//         setDashboardData(data);
//       } catch (err) {
//         console.error("Dashboard fetch error:", err);
//         setError("Failed to load dashboard data. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDashboardData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="text-center py-10 text-red-600 font-medium">{error}</div>
//     );
//   }

//   const kuppis = dashboardData?.kuppis || [];

//   return (
//     <div
//       className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
//                 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
//     >
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
//         <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-10">
//           Tutor Dashboard
//         </h1>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
//           <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
//             <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-4">
//               Wallet Balance
//             </h3>
//             <p className="text-4xl font-bold text-green-600 dark:text-green-400">
//               LKR {(dashboardData?.walletBalance || 0).toFixed(2)}
//             </p>
//           </div>

//           <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
//             <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-4">
//               Total Enrollments
//             </h3>
//             <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
//               {dashboardData?.totalEnrollments || 0}
//             </p>
//           </div>

//           <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
//             <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-4">
//               Total Revenue
//             </h3>
//             <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">
//               LKR {(dashboardData?.totalRevenue || 0).toFixed(2)}
//             </p>
//           </div>
//         </div>

//         {/* My Kuppis Table */}
//         <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-200/50 dark:border-gray-700/50">
//           <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between bg-gray-50/50 dark:bg-gray-700/50">
//             <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
//               My Kuppis
//             </h2>
//             <Link
//               to="/tutor/kuppis/new"
//               className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
//                        text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
//             >
//               + Create New Kuppi
//             </Link>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
//               <thead className="bg-gray-50/50 dark:bg-gray-700/50">
//                 <tr>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-28">
//                     Cover
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
//                     Title
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-32">
//                     Status
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-32">
//                     Price
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-36">
//                     Enrollments
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-40">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
//                 {kuppis.length === 0 ? (
//                   <tr>
//                     <td
//                       colSpan={6}
//                       className="px-6 py-16 text-center text-gray-500 dark:text-gray-400 italic"
//                     >
//                       You haven't created any kuppis yet.
//                     </td>
//                   </tr>
//                 ) : (
//                   kuppis.map((kuppi) => {
//                     // Currently no image field exists in the list response
//                     const imageSrc =
//                       kuppi.imageUrl ||
//                       kuppi.coverImage ||
//                       kuppi.thumbnail ||
//                       kuppi.image ||
//                       "";

//                     return (
//                       <tr
//                         key={kuppi.id}
//                         className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
//                       >
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           {imageSrc ? (
//                             <img
//                               src={imageSrc}
//                               alt={kuppi.title}
//                               className="h-16 w-24 object-cover rounded-xl border border-gray-200 dark:border-gray-600 shadow-sm"
//                               onError={(e) => {
//                                 console.warn(
//                                   `Failed to load image for kuppi ${kuppi.id}: ${imageSrc}`,
//                                 );
//                                 e.target.src =
//                                   "https://placehold.co/96x64?text=Image+Error";
//                               }}
//                             />
//                           ) : (
//                             <div className="h-16 w-24 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center text-gray-400 dark:text-gray-500 text-xs border border-gray-200 dark:border-gray-600">
//                               No cover
//                             </div>
//                           )}
//                         </td>

//                         <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
//                           {kuppi.title || "—"}
//                         </td>

//                         <td className="px-6 py-4">
//                           <span
//                             className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
//                               kuppi.status === "APPROVED"
//                                 ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
//                                 : kuppi.status === "PENDING"
//                                   ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
//                                   : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
//                             }`}
//                           >
//                             {kuppi.status || "—"}
//                           </span>
//                         </td>

//                         <td className="px-6 py-4 text-gray-700 dark:text-gray-300 font-medium">
//                           {kuppi.price
//                             ? `LKR ${Number(kuppi.price).toLocaleString()}`
//                             : "—"}
//                         </td>

//                         <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
//                           {kuppi.enrollments ?? 0}
//                         </td>

//                         <td className="px-6 py-4 text-sm">
//                           <Link
//                             to={`/tutor/kuppis/${kuppi.id}`}
//                             className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium mr-4"
//                           >
//                             View
//                           </Link>
//                           <Link
//                             to={`/tutor/kuppis/${kuppi.id}/edit`}
//                             className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 font-medium"
//                           >
//                             Edit
//                           </Link>
//                         </td>
//                       </tr>
//                     );
//                   })
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Withdrawal & Questions Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
//             <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
//               Withdrawal Requests
//             </h2>
//             <p className="text-gray-600 dark:text-gray-300 mb-6">
//               Manage your earnings withdrawals
//             </p>
//             <div className="flex flex-wrap gap-4">
//               <Link
//                 to="/tutor/withdrawals/new"
//                 className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
//                          text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
//               >
//                 Request Withdrawal
//               </Link>
//               <Link
//                 to="/tutor/withdrawals"
//                 className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
//                          text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
//               >
//                 See All Requests
//               </Link>
//             </div>
//           </div>

//           <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
//             <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
//               Student Questions
//             </h2>
//             <p className="text-gray-600 dark:text-gray-300 mb-6">
//               Answer questions from your students
//             </p>
//             <Link
//               to="/tutor/questions"
//               className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700
//                        text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
//             >
//               View Questions
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TutorDashboard;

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
  const [selectedKuppiForReviews, setSelectedKuppiForReviews] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await tutorService.getDashboardData();
        console.log("=== DASHBOARD FULL RESPONSE ===", data);
        setDashboardData(data);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError("Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const renderStars = (ratingStars) => {
    return (
      <span className="text-yellow-400 text-lg">{ratingStars || "☆☆☆☆☆"}</span>
    );
  };

  const getRatingColor = (average) => {
    if (average >= 4.5) return "text-green-600";
    if (average >= 4.0) return "text-green-500";
    if (average >= 3.5) return "text-blue-500";
    if (average >= 3.0) return "text-yellow-500";
    if (average >= 2.0) return "text-orange-500";
    return "text-red-500";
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
      <div className="text-center py-10 text-red-600 font-medium">{error}</div>
    );
  }

  const kuppis = dashboardData?.kuppis || [];

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 
                dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-10">
          Tutor Dashboard
        </h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-4">
              Wallet Balance
            </h3>
            <p className="text-4xl font-bold text-green-600 dark:text-green-400">
              LKR {(dashboardData?.walletBalance || 0).toFixed(2)}
            </p>
          </div>

          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-4">
              Total Enrollments
            </h3>
            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              {dashboardData?.totalEnrollments || 0}
            </p>
          </div>

          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-4">
              Total Revenue
            </h3>
            <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">
              LKR {(dashboardData?.totalRevenue || 0).toFixed(2)}
            </p>
          </div>
        </div>

        {/* My Kuppis Table with Ratings */}
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-200/50 dark:border-gray-700/50">
          <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between bg-gray-50/50 dark:bg-gray-700/50">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              My Kuppis
            </h2>
            <Link
              to="/tutor/kuppis/new"
              className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 
                       text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              + Create New Kuppi
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50/50 dark:bg-gray-700/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-28">
                    Cover
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-32">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-32">
                    Price
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-36">
                    Enrollments
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-48">
                    Rating
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-40">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {kuppis.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-16 text-center text-gray-500 dark:text-gray-400 italic"
                    >
                      You haven't created any kuppis yet.
                    </td>
                  </tr>
                ) : (
                  kuppis.map((kuppi) => {
                    const imageSrc = kuppi.imageUrl || "";
                    const ratingColor = getRatingColor(
                      kuppi.averageRating || 0,
                    );

                    return (
                      <tr
                        key={kuppi.id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          {imageSrc ? (
                            <img
                              src={imageSrc}
                              alt={kuppi.title}
                              className="h-16 w-24 object-cover rounded-xl border border-gray-200 dark:border-gray-600 shadow-sm"
                              onError={(e) => {
                                e.target.src =
                                  "https://placehold.co/96x64?text=No+Image";
                              }}
                            />
                          ) : (
                            <div className="h-16 w-24 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center text-gray-400 dark:text-gray-500 text-xs border border-gray-200 dark:border-gray-600">
                              No cover
                            </div>
                          )}
                        </td>

                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                          {kuppi.title || "—"}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                              kuppi.status === "APPROVED"
                                ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                : kuppi.status === "PENDING"
                                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                                  : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                            }`}
                          >
                            {kuppi.status || "—"}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300 font-medium">
                          {kuppi.price
                            ? `LKR ${Number(kuppi.price).toLocaleString()}`
                            : "—"}
                        </td>

                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                          {kuppi.enrollments ?? 0}
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                              {renderStars(kuppi.ratingStars)}
                              <span className={`font-bold ${ratingColor}`}>
                                {kuppi.averageRating?.toFixed(1) || "0.0"}
                              </span>
                            </div>
                            <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              {kuppi.ratingCount || 0} review
                              {kuppi.ratingCount !== 1 ? "s" : ""}
                            </span>

                            {/* Rating breakdown */}
                            {kuppi.ratingCount > 0 && (
                              <div className="mt-2 space-y-1">
                                <div className="flex items-center text-xs">
                                  <span className="w-8 text-gray-500">5★</span>
                                  <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mx-2">
                                    <div
                                      className="h-1.5 bg-green-500 rounded-full"
                                      style={{
                                        width: `${(kuppi.fiveStarCount / kuppi.ratingCount) * 100}%`,
                                      }}
                                    ></div>
                                  </div>
                                  <span className="w-8 text-gray-500">
                                    {kuppi.fiveStarCount}
                                  </span>
                                </div>
                                <div className="flex items-center text-xs">
                                  <span className="w-8 text-gray-500">4★</span>
                                  <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mx-2">
                                    <div
                                      className="h-1.5 bg-green-400 rounded-full"
                                      style={{
                                        width: `${(kuppi.fourStarCount / kuppi.ratingCount) * 100}%`,
                                      }}
                                    ></div>
                                  </div>
                                  <span className="w-8 text-gray-500">
                                    {kuppi.fourStarCount}
                                  </span>
                                </div>
                                <div className="flex items-center text-xs">
                                  <span className="w-8 text-gray-500">3★</span>
                                  <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mx-2">
                                    <div
                                      className="h-1.5 bg-yellow-400 rounded-full"
                                      style={{
                                        width: `${(kuppi.threeStarCount / kuppi.ratingCount) * 100}%`,
                                      }}
                                    ></div>
                                  </div>
                                  <span className="w-8 text-gray-500">
                                    {kuppi.threeStarCount}
                                  </span>
                                </div>
                                <div className="flex items-center text-xs">
                                  <span className="w-8 text-gray-500">2★</span>
                                  <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mx-2">
                                    <div
                                      className="h-1.5 bg-orange-400 rounded-full"
                                      style={{
                                        width: `${(kuppi.twoStarCount / kuppi.ratingCount) * 100}%`,
                                      }}
                                    ></div>
                                  </div>
                                  <span className="w-8 text-gray-500">
                                    {kuppi.twoStarCount}
                                  </span>
                                </div>
                                <div className="flex items-center text-xs">
                                  <span className="w-8 text-gray-500">1★</span>
                                  <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mx-2">
                                    <div
                                      className="h-1.5 bg-red-400 rounded-full"
                                      style={{
                                        width: `${(kuppi.oneStarCount / kuppi.ratingCount) * 100}%`,
                                      }}
                                    ></div>
                                  </div>
                                  <span className="w-8 text-gray-500">
                                    {kuppi.oneStarCount}
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm">
                          <div className="flex flex-col space-y-2">
                            <Link
                              to={`/tutor/kuppis/${kuppi.id}`}
                              className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
                            >
                              View
                            </Link>
                            <Link
                              to={`/tutor/kuppis/${kuppi.id}/edit`}
                              className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 font-medium"
                            >
                              Edit
                            </Link>
                            <button
                              onClick={() => setSelectedKuppiForReviews(kuppi)}
                              className="text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 font-medium text-left"
                            >
                              View Reviews
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Reviews Modal */}
        {selectedKuppiForReviews && (
          <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-2xl w-full p-8 relative max-h-[80vh] overflow-y-auto">
              <button
                onClick={() => setSelectedKuppiForReviews(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
              >
                ✕
              </button>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Reviews for {selectedKuppiForReviews.title}
              </h3>

              {/* Summary */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-6 mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl font-bold text-indigo-600 dark:text-indigo-400">
                    {selectedKuppiForReviews.averageRating?.toFixed(1) || "0.0"}
                  </div>
                  <div>
                    <div className="text-2xl">
                      {renderStars(selectedKuppiForReviews.ratingStars)}
                    </div>
                    <div className="text-gray-600 dark:text-gray-400">
                      Based on {selectedKuppiForReviews.ratingCount || 0}{" "}
                      reviews
                    </div>
                  </div>
                </div>

                {/* Rating breakdown */}
                {/* <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const count =
                      selectedKuppiForReviews[`${star}StarCount`] || 0;
                    const percentage =
                      selectedKuppiForReviews.ratingCount > 0
                        ? (count / selectedKuppiForReviews.ratingCount) * 100
                        : 0;

                    return (
                      <div key={star} className="flex items-center">
                        <span className="w-12 text-gray-600 dark:text-gray-400">
                          {star}★
                        </span>
                        <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full mx-4">
                          <div
                            className="h-2 bg-yellow-400 rounded-full"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="w-12 text-gray-600 dark:text-gray-400">
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div> */}
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const starKeyMap = {
                      5: "fiveStarCount",
                      4: "fourStarCount",
                      3: "threeStarCount",
                      2: "twoStarCount",
                      1: "oneStarCount",
                    };

                    const count =
                      selectedKuppiForReviews[starKeyMap[star]] || 0;

                    const percentage =
                      selectedKuppiForReviews.ratingCount > 0
                        ? (count / selectedKuppiForReviews.ratingCount) * 100
                        : 0;

                    const barColor =
                      star === 5
                        ? "bg-green-500"
                        : star === 4
                          ? "bg-green-400"
                          : star === 3
                            ? "bg-yellow-400"
                            : star === 2
                              ? "bg-orange-400"
                              : "bg-red-400";

                    return (
                      <div key={star} className="flex items-center">
                        <span className="w-12 text-gray-600 dark:text-gray-400">
                          {star}★
                        </span>
                        <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full mx-4">
                          <div
                            className={`h-2 ${barColor} rounded-full`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="w-12 text-gray-600 dark:text-gray-400">
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent reviews list */}
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Recent Reviews
              </h4>
              <div className="space-y-4">
                {selectedKuppiForReviews.recentReviews?.length > 0 ? (
                  selectedKuppiForReviews.recentReviews.map((review, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {review.studentName}
                          </span>
                          <div className="text-yellow-400">
                            {"★".repeat(review.rating)}
                            {"☆".repeat(5 - review.rating)}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      {review.comment && (
                        <p className="text-gray-700 dark:text-gray-300 mt-2">
                          {review.comment}
                        </p>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                    No reviews yet for this kuppi.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Withdrawal & Questions Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Withdrawal Requests
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Manage your earnings withdrawals
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/tutor/withdrawals/new"
                className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 
                         text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Request Withdrawal
              </Link>
              <Link
                to="/tutor/withdrawals"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                         text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                See All Requests
              </Link>
            </div>
          </div>

          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Student Questions
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Answer questions from your students
            </p>
            <Link
              to="/tutor/questions"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 
                       text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              View Questions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorDashboard;
