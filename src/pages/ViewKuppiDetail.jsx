// // // // src/pages/ViewKuppiDetail.jsx
// // // import React, { useState, useEffect } from "react";
// // // import { useParams, useNavigate, Link } from "react-router-dom";
// // // import { useAuth } from "../utils/AuthContext";
// // // import tutorService from "../services/tutorService";

// // // const ViewKuppiDetail = () => {
// // //   const { id } = useParams();
// // //   const { user } = useAuth();
// // //   const navigate = useNavigate();
// // //   const [kuppi, setKuppi] = useState(null);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");

// // //   useEffect(() => {
// // //     const fetchKuppi = async () => {
// // //       try {
// // //         const data = await tutorService.getKuppiById(id);
// // //         console.log("Fetched Kuppi data:", data); // ← helpful for debugging
// // //         setKuppi(data);
// // //       } catch (err) {
// // //         console.error("Fetch error:", err);
// // //         setError("Failed to fetch Kuppi details. Please try again.");
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };

// // //     fetchKuppi();
// // //   }, [id]);

// // //   if (loading) {
// // //     return (
// // //       <div className="flex justify-center items-center h-64">
// // //         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
// // //       </div>
// // //     );
// // //   }

// // //   if (error) {
// // //     return (
// // //       <div className="text-center py-10 text-red-600 font-medium">{error}</div>
// // //     );
// // //   }

// // //   if (!kuppi) {
// // //     return (
// // //       <div className="text-center py-10 text-gray-500">Kuppi not found</div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
// // //       {/* Back button */}
// // //       <div className="mb-6">
// // //         <button
// // //           onClick={() => navigate(-1)}
// // //           className="inline-flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-md shadow-sm transition-colors"
// // //         >
// // //           ← Back
// // //         </button>
// // //       </div>

// // //       <div className="bg-white shadow-lg rounded-xl overflow-hidden">
// // //         {/* Header */}
// // //         <div className="px-6 py-6 border-b border-gray-200">
// // //           <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
// // //             {kuppi.title}
// // //           </h1>
// // //         </div>

// // //         {/* Main info grid */}
// // //         <div className="px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
// // //           {/* Basic Information */}
// // //           <div>
// // //             <h3 className="text-lg font-semibold text-gray-800 mb-3">
// // //               Basic Information
// // //             </h3>
// // //             <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
// // //               <p>
// // //                 <span className="font-medium">Status:</span>{" "}
// // //                 <span
// // //                   className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
// // //                     kuppi.status === "APPROVED"
// // //                       ? "bg-green-100 text-green-800"
// // //                       : kuppi.status === "PENDING"
// // //                       ? "bg-yellow-100 text-yellow-800"
// // //                       : "bg-red-100 text-red-800"
// // //                   }`}
// // //                 >
// // //                   {kuppi.status || "UNKNOWN"}
// // //                 </span>
// // //               </p>
// // //               <p>
// // //                 <span className="font-medium">Price:</span>{" "}
// // //                 <span className="font-bold text-green-700">
// // //                   LKR {kuppi.price?.toLocaleString() || "—"}
// // //                 </span>
// // //               </p>
// // //               <p>
// // //                 <span className="font-medium">Academic Year:</span>{" "}
// // //                 {kuppi.academicYear || "—"}
// // //               </p>
// // //               <p>
// // //                 <span className="font-medium">Tutor:</span>{" "}
// // //                 {kuppi.tutorFullName || "—"}
// // //               </p>
// // //             </div>
// // //           </div>

// // //           {/* Academic Information */}
// // //           <div>
// // //             <h3 className="text-lg font-semibold text-gray-800 mb-3">
// // //               Academic Information
// // //             </h3>
// // //             <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
// // //               <p>
// // //                 <span className="font-medium">University:</span>{" "}
// // //                 {kuppi.universityName || "—"}
// // //               </p>
// // //               <p>
// // //                 <span className="font-medium">Department:</span>{" "}
// // //                 {kuppi.departmentName || "—"}
// // //               </p>
// // //               <p>
// // //                 <span className="font-medium">Degree:</span>{" "}
// // //                 {kuppi.degreeName || "—"}
// // //               </p>
// // //               <p>
// // //                 <span className="font-medium">Subject:</span>{" "}
// // //                 {kuppi.subjectName || kuppi.subject?.name || "—"}
// // //               </p>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Description */}
// // //         <div className="px-6 py-6 border-t border-gray-200">
// // //           <h3 className="text-lg font-semibold text-gray-800 mb-3">
// // //             Description
// // //           </h3>
// // //           <div className="bg-gray-50 rounded-lg p-4">
// // //             <p className="text-gray-700 whitespace-pre-wrap">
// // //               {kuppi.description || "No description provided."}
// // //             </p>
// // //           </div>
// // //         </div>

// // //         {/* Content Section */}
// // //         <div className="px-6 py-6 border-t border-gray-200">
// // //           <h3 className="text-xl font-bold text-gray-800 mb-4">Content</h3>

// // //           {kuppi.contents && kuppi.contents.length > 0 ? (
// // //             <div className="space-y-6">
// // //               {kuppi.contents.map((content, index) => (
// // //                 <div
// // //                   key={content.id || index}
// // //                   className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm"
// // //                 >
// // //                   <h4 className="text-lg font-medium text-gray-900 mb-2">
// // //                     {content.title || `Content ${index + 1}`}
// // //                   </h4>

// // //                   <p className="text-sm text-gray-500 mb-3">
// // //                     Type: <span className="font-medium">{content.type}</span>
// // //                   </p>

// // //                   {content.type === "VIDEO" && content.url && (
// // //                     <div className="mt-3">
// // //                       <div className="mx-auto w-full max-w-3xl">
// // //                         <div className="relative pt-[56.25%] rounded-lg overflow-hidden shadow-md">
// // //                           <iframe
// // //                             className="absolute inset-0 w-full h-full"
// // //                             src={content.url.replace("watch?v=", "embed/")}
// // //                             title={content.title || "Video content"}
// // //                             frameBorder="0"
// // //                             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// // //                             allowFullScreen
// // //                           />
// // //                         </div>

// // //                         <div className="mt-3 text-center">
// // //                           <a
// // //                             href={content.url}
// // //                             target="_blank"
// // //                             rel="noopener noreferrer"
// // //                             className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
// // //                           >
// // //                             Watch on YouTube →
// // //                           </a>
// // //                         </div>
// // //                       </div>
// // //                     </div>
// // //                   )}

// // //                   {content.type === "DOCUMENT" && content.textDescription && (
// // //                     <div className="mt-3 bg-gray-50 p-4 rounded-lg border border-gray-100">
// // //                       <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
// // //                         {content.textDescription}
// // //                       </p>
// // //                     </div>
// // //                   )}

// // //                   {!content.url && content.type === "VIDEO" && (
// // //                     <p className="text-sm text-amber-600 mt-2">
// // //                       Video URL not available
// // //                     </p>
// // //                   )}
// // //                 </div>
// // //               ))}
// // //             </div>
// // //           ) : (
// // //             <div className="bg-gray-50 rounded-lg p-6 text-center text-gray-500 italic">
// // //               No content has been added to this Kuppi yet.
// // //             </div>
// // //           )}
// // //         </div>

// // //         {/* Edit button - only for owner tutor */}
// // //         {user?.role === "TUTOR" && (
// // //           <div className="px-6 py-5 border-t border-gray-200 flex justify-end">
// // //             <Link
// // //               to={`/tutor/kuppis/${id}/edit`}
// // //               className="inline-flex items-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow-sm transition-colors"
// // //             >
// // //               Edit Kuppi
// // //             </Link>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default ViewKuppiDetail;

// // // src/pages/ViewKuppiDetail.jsx
// // import React, { useState, useEffect } from "react";
// // import { useParams, useNavigate, Link } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";
// // import tutorService from "../services/tutorService";

// // const ViewKuppiDetail = () => {
// //   const { id } = useParams();
// //   const { user } = useAuth();
// //   const navigate = useNavigate();
// //   const [kuppi, setKuppi] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     const fetchKuppi = async () => {
// //       try {
// //         const data = await tutorService.getKuppiById(id);
// //         console.log("Fetched Kuppi data:", data); // ← helpful for debugging
// //         setKuppi(data);
// //       } catch (err) {
// //         console.error("Fetch error:", err);
// //         setError("Failed to fetch Kuppi details. Please try again.");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchKuppi();
// //   }, [id]);

// //   if (loading) {
// //     return (
// //       <div className="flex justify-center items-center h-64">
// //         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
// //       </div>
// //     );
// //   }

// //   if (error) {
// //     return (
// //       <div className="text-center py-10 text-red-600 font-medium">{error}</div>
// //     );
// //   }

// //   if (!kuppi) {
// //     return (
// //       <div className="text-center py-10 text-gray-500">Kuppi not found</div>
// //     );
// //   }

// //   return (
// //     <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
// //       {/* Back button */}
// //       <div className="mb-6">
// //         <button
// //           onClick={() => navigate(-1)}
// //           className="inline-flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-md shadow-sm transition-colors"
// //         >
// //           ← Back
// //         </button>
// //       </div>

// //       <div className="bg-white shadow-lg rounded-xl overflow-hidden">
// //         {/* Cover Image */}
// //         {kuppi.imageUrl && (
// //           <div className="w-full h-64 bg-gray-200">
// //             <img
// //               src={kuppi.imageUrl}
// //               alt={kuppi.title}
// //               className="w-full h-full object-cover"
// //             />
// //           </div>
// //         )}

// //         {/* Header */}
// //         <div className="px-6 py-6 border-b border-gray-200">
// //           <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
// //             {kuppi.title}
// //           </h1>
// //         </div>

// //         {/* Main info grid */}
// //         <div className="px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
// //           {/* Basic Information */}
// //           <div>
// //             <h3 className="text-lg font-semibold text-gray-800 mb-3">
// //               Basic Information
// //             </h3>
// //             <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
// //               <p>
// //                 <span className="font-medium">Status:</span>{" "}
// //                 <span
// //                   className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
// //                     kuppi.status === "APPROVED"
// //                       ? "bg-green-100 text-green-800"
// //                       : kuppi.status === "PENDING"
// //                         ? "bg-yellow-100 text-yellow-800"
// //                         : "bg-red-100 text-red-800"
// //                   }`}
// //                 >
// //                   {kuppi.status || "UNKNOWN"}
// //                 </span>
// //               </p>
// //               <p>
// //                 <span className="font-medium">Price:</span>{" "}
// //                 <span className="font-bold text-green-700">
// //                   LKR {kuppi.price?.toLocaleString() || "—"}
// //                 </span>
// //               </p>
// //               <p>
// //                 <span className="font-medium">Academic Year:</span>{" "}
// //                 {kuppi.academicYear || "—"}
// //               </p>
// //               <p>
// //                 <span className="font-medium">Tutor:</span>{" "}
// //                 {kuppi.tutorFullName || "—"}
// //               </p>
// //             </div>
// //           </div>

// //           {/* Academic Information */}
// //           <div>
// //             <h3 className="text-lg font-semibold text-gray-800 mb-3">
// //               Academic Information
// //             </h3>
// //             <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
// //               <p>
// //                 <span className="font-medium">University:</span>{" "}
// //                 {kuppi.universityName || "—"}
// //               </p>
// //               <p>
// //                 <span className="font-medium">Department:</span>{" "}
// //                 {kuppi.departmentName || "—"}
// //               </p>
// //               <p>
// //                 <span className="font-medium">Degree:</span>{" "}
// //                 {kuppi.degreeName || "—"}
// //               </p>
// //               <p>
// //                 <span className="font-medium">Subject:</span>{" "}
// //                 {kuppi.subjectName || kuppi.subject?.name || "—"}
// //               </p>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Description */}
// //         <div className="px-6 py-6 border-t border-gray-200">
// //           <h3 className="text-lg font-semibold text-gray-800 mb-3">
// //             Description
// //           </h3>
// //           <div className="bg-gray-50 rounded-lg p-4">
// //             <p className="text-gray-700 whitespace-pre-wrap">
// //               {kuppi.description || "No description provided."}
// //             </p>
// //           </div>
// //         </div>

// //         {/* Content Section */}
// //         <div className="px-6 py-6 border-t border-gray-200">
// //           <h3 className="text-xl font-bold text-gray-800 mb-4">Content</h3>
// //           {kuppi.contents && kuppi.contents.length > 0 ? (
// //             <div className="space-y-6">
// //               {kuppi.contents.map((content, index) => (
// //                 <div
// //                   key={content.id || index}
// //                   className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm"
// //                 >
// //                   <h4 className="text-lg font-medium text-gray-900 mb-2">
// //                     {content.title || `Content ${index + 1}`}
// //                   </h4>
// //                   <p className="text-sm text-gray-500 mb-3">
// //                     Type: <span className="font-medium">{content.type}</span>
// //                   </p>
// //                   {content.type === "VIDEO" && content.url && (
// //                     <div className="mt-3">
// //                       <div className="mx-auto w-full max-w-3xl">
// //                         <div className="relative pt-[56.25%] rounded-lg overflow-hidden shadow-md">
// //                           <iframe
// //                             className="absolute inset-0 w-full h-full"
// //                             src={content.url.replace("watch?v=", "embed/")}
// //                             title={content.title || "Video content"}
// //                             frameBorder="0"
// //                             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// //                             allowFullScreen
// //                           />
// //                         </div>
// //                         <div className="mt-3 text-center">
// //                           <a
// //                             href={content.url}
// //                             target="_blank"
// //                             rel="noopener noreferrer"
// //                             className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
// //                           >
// //                             Watch on YouTube →
// //                           </a>
// //                         </div>
// //                       </div>
// //                     </div>
// //                   )}
// //                   {content.type === "DOCUMENT" && content.textDescription && (
// //                     <div className="mt-3 bg-gray-50 p-4 rounded-lg border border-gray-100">
// //                       <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
// //                         {content.textDescription}
// //                       </p>
// //                     </div>
// //                   )}
// //                   {!content.url && content.type === "VIDEO" && (
// //                     <p className="text-sm text-amber-600 mt-2">
// //                       Video URL not available
// //                     </p>
// //                   )}
// //                 </div>
// //               ))}
// //             </div>
// //           ) : (
// //             <div className="bg-gray-50 rounded-lg p-6 text-center text-gray-500 italic">
// //               No content has been added to this Kuppi yet.
// //             </div>
// //           )}
// //         </div>

// //         {/* Edit button - only for owner tutor */}
// //         {user?.role === "TUTOR" && (
// //           <div className="px-6 py-5 border-t border-gray-200 flex justify-end">
// //             <Link
// //               to={`/tutor/kuppis/${id}/edit`}
// //               className="inline-flex items-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow-sm transition-colors"
// //             >
// //               Edit Kuppi
// //             </Link>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default ViewKuppiDetail;

// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";
// import tutorService from "../services/tutorService";

// const ViewKuppiDetail = () => {
//   const { id } = useParams();
//   const { user } = useAuth();
//   const navigate = useNavigate();
//   const [kuppi, setKuppi] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchKuppi = async () => {
//       try {
//         const data = await tutorService.getKuppiById(id);
//         console.log("Fetched Kuppi data:", data); // ← helpful for debugging
//         setKuppi(data);
//       } catch (err) {
//         console.error("Fetch error:", err);
//         setError("Failed to fetch Kuppi details. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchKuppi();
//   }, [id]);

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

//   if (!kuppi) {
//     return (
//       <div className="text-center py-10 text-gray-500">Kuppi not found</div>
//     );
//   }

//   return (
//     <div
//       className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
//                 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
//     >
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
//         {/* Back button */}
//         <div className="mb-6">
//           <button
//             onClick={() => navigate(-1)}
//             className="inline-flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-xl shadow-sm transition-colors"
//           >
//             <svg
//               className="w-5 h-5 mr-2"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M10 19l-7-7m0 0l7-7m-7 7h18"
//               />
//             </svg>
//             Back
//           </button>
//         </div>

//         <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden border border-gray-200/50 dark:border-gray-700/50">
//           {/* Cover Image */}
//           {kuppi.imageUrl && (
//             <div className="w-full h-64 bg-gray-200 dark:bg-gray-700">
//               <img
//                 src={kuppi.imageUrl}
//                 alt={kuppi.title}
//                 className="w-full h-full object-cover"
//               />
//             </div>
//           )}

//           {/* Header */}
//           <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700">
//             <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
//               {kuppi.title}
//             </h1>
//           </div>

//           {/* Main info grid */}
//           <div className="px-8 py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Basic Information */}
//             <div>
//               <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
//                 Basic Information
//               </h3>
//               <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-5 space-y-3 text-sm">
//                 <p className="flex items-center">
//                   <span className="font-medium mr-2">Status:</span>
//                   <span
//                     className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
//                       kuppi.status === "APPROVED"
//                         ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
//                         : kuppi.status === "PENDING"
//                           ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
//                           : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
//                     }`}
//                   >
//                     {kuppi.status || "UNKNOWN"}
//                   </span>
//                 </p>
//                 <p className="flex items-center">
//                   <span className="font-medium mr-2">Price:</span>
//                   <span className="font-bold text-green-700 dark:text-green-400">
//                     LKR {kuppi.price?.toLocaleString() || "—"}
//                   </span>
//                 </p>
//                 <p className="flex items-center">
//                   <span className="font-medium mr-2">Academic Year:</span>
//                   <span>{kuppi.academicYear || "—"}</span>
//                 </p>
//                 <p className="flex items-center">
//                   <span className="font-medium mr-2">Tutor:</span>
//                   <span>{kuppi.tutorFullName || "—"}</span>
//                 </p>
//               </div>
//             </div>

//             {/* Academic Information */}
//             <div>
//               <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
//                 Academic Information
//               </h3>
//               <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-5 space-y-3 text-sm">
//                 <p className="flex items-center">
//                   <span className="font-medium mr-2">University:</span>
//                   <span>{kuppi.universityName || "—"}</span>
//                 </p>
//                 <p className="flex items-center">
//                   <span className="font-medium mr-2">Department:</span>
//                   <span>{kuppi.departmentName || "—"}</span>
//                 </p>
//                 <p className="flex items-center">
//                   <span className="font-medium mr-2">Degree:</span>
//                   <span>{kuppi.degreeName || "—"}</span>
//                 </p>
//                 <p className="flex items-center">
//                   <span className="font-medium mr-2">Subject:</span>
//                   <span>{kuppi.subjectName || kuppi.subject?.name || "—"}</span>
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Description */}
//           <div className="px-8 py-6 border-t border-gray-200 dark:border-gray-700">
//             <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
//               Description
//             </h3>
//             <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-5">
//               <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
//                 {kuppi.description || "No description provided."}
//               </p>
//             </div>
//           </div>

//           {/* Content Section */}
//           <div className="px-8 py-6 border-t border-gray-200 dark:border-gray-700">
//             <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
//               Content
//             </h3>
//             {kuppi.contents && kuppi.contents.length > 0 ? (
//               <div className="space-y-6">
//                 {kuppi.contents.map((content, index) => (
//                   <div
//                     key={content.id || index}
//                     className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50"
//                   >
//                     <h4 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
//                       {content.title || `Content ${index + 1}`}
//                     </h4>
//                     <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
//                       Type: <span className="font-medium">{content.type}</span>
//                     </p>
//                     {content.type === "VIDEO" && content.url && (
//                       <div className="mt-4">
//                         <div className="mx-auto w-full max-w-3xl">
//                           <div className="relative pt-[56.25%] rounded-xl overflow-hidden shadow-md">
//                             <iframe
//                               className="absolute inset-0 w-full h-full"
//                               src={content.url.replace("watch?v=", "embed/")}
//                               title={content.title || "Video content"}
//                               frameBorder="0"
//                               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                               allowFullScreen
//                             />
//                           </div>
//                           <div className="mt-4 text-center">
//                             <a
//                               href={content.url}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 text-sm font-medium"
//                             >
//                               Watch on YouTube →
//                             </a>
//                           </div>
//                         </div>
//                       </div>
//                     )}
//                     {content.type === "DOCUMENT" && content.textDescription && (
//                       <div className="mt-4 bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
//                         <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
//                           {content.textDescription}
//                         </p>
//                       </div>
//                     )}
//                     {!content.url && content.type === "VIDEO" && (
//                       <p className="text-sm text-amber-600 dark:text-amber-400 mt-3">
//                         Video URL not available
//                       </p>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-8 text-center text-gray-500 dark:text-gray-400 italic">
//                 No content has been added to this Kuppi yet.
//               </div>
//             )}
//           </div>

//           {/* Edit button - only for owner tutor */}
//           {user?.role === "TUTOR" && (
//             <div className="px-8 py-6 border-t border-gray-200 dark:border-gray-700 flex justify-end">
//               <Link
//                 to={`/tutor/kuppis/${id}/edit`}
//                 className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
//                          text-white font-medium rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
//               >
//                 Edit Kuppi
//               </Link>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewKuppiDetail;
import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import tutorService from "../services/tutorService";

const ViewKuppiDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [kuppi, setKuppi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchKuppi = async () => {
      try {
        const data = await tutorService.getKuppiById(id);
        console.log("Fetched Kuppi data:", data); // ← helpful for debugging
        setKuppi(data);
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to fetch Kuppi details. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchKuppi();
  }, [id]);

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

  if (!kuppi) {
    return (
      <div className="text-center py-10 text-gray-500">Kuppi not found</div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 
                dark:from-gray-900 dark:via-indigo-950/20 dark:to-teal-950/20 pb-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
        {/* Back button */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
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
            Back
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-200/50 dark:border-gray-700/50">
          {/* Cover Image */}
          {kuppi.imageUrl && (
            <div className="w-full h-64 bg-gray-200 dark:bg-gray-700">
              <img
                src={kuppi.imageUrl}
                alt={kuppi.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Header */}
          <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {kuppi.title}
            </h1>
          </div>

          {/* Main info grid */}
          <div className="px-8 py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Information */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
                Basic Information
              </h3>
              <div className="bg-gray-50 dark:bg-gray-700/30 rounded-2xl p-5 space-y-3 text-sm">
                <p className="flex items-center">
                  <span className="font-medium mr-2 text-gray-700 dark:text-gray-300">
                    Status:
                  </span>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      kuppi.status === "APPROVED"
                        ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300"
                        : kuppi.status === "PENDING"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300"
                          : "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300"
                    }`}
                  >
                    {kuppi.status || "UNKNOWN"}
                  </span>
                </p>
                <p className="flex items-center">
                  <span className="font-medium mr-2 text-gray-700 dark:text-gray-300">
                    Price:
                  </span>
                  <span className="font-bold text-green-700 dark:text-green-400">
                    LKR {kuppi.price?.toLocaleString() || "—"}
                  </span>
                </p>
                <p className="flex items-center">
                  <span className="font-medium mr-2 text-gray-700 dark:text-gray-300">
                    Academic Year:
                  </span>
                  <span className="text-gray-900 dark:text-gray-100">
                    {kuppi.academicYear || "—"}
                  </span>
                </p>
                <p className="flex items-center">
                  <span className="font-medium mr-2 text-gray-700 dark:text-gray-300">
                    Tutor:
                  </span>
                  <span className="text-gray-900 dark:text-gray-100">
                    {kuppi.tutorFullName || "—"}
                  </span>
                </p>
              </div>
            </div>

            {/* Academic Information */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
                Academic Information
              </h3>
              <div className="bg-gray-50 dark:bg-gray-700/30 rounded-2xl p-5 space-y-3 text-sm">
                <p className="flex items-center">
                  <span className="font-medium mr-2 text-gray-700 dark:text-gray-300">
                    University:
                  </span>
                  <span className="text-gray-900 dark:text-gray-100">
                    {kuppi.universityName || "—"}
                  </span>
                </p>
                <p className="flex items-center">
                  <span className="font-medium mr-2 text-gray-700 dark:text-gray-300">
                    Department:
                  </span>
                  <span className="text-gray-900 dark:text-gray-100">
                    {kuppi.departmentName || "—"}
                  </span>
                </p>
                <p className="flex items-center">
                  <span className="font-medium mr-2 text-gray-700 dark:text-gray-300">
                    Degree:
                  </span>
                  <span className="text-gray-900 dark:text-gray-100">
                    {kuppi.degreeName || "—"}
                  </span>
                </p>
                <p className="flex items-center">
                  <span className="font-medium mr-2 text-gray-700 dark:text-gray-300">
                    Subject:
                  </span>
                  <span className="text-gray-900 dark:text-gray-100">
                    {kuppi.subjectName || kuppi.subject?.name || "—"}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="px-8 py-6 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Description
            </h3>
            <div className="bg-gray-50 dark:bg-gray-700/30 rounded-2xl p-5">
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                {kuppi.description || "No description provided."}
              </p>
            </div>
          </div>

          {/* Content Section */}
          <div className="px-8 py-6 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Content
            </h3>
            {kuppi.contents && kuppi.contents.length > 0 ? (
              <div className="space-y-6">
                {kuppi.contents.map((content, index) => (
                  <div
                    key={content.id || index}
                    className="bg-gray-50 dark:bg-gray-700/30 rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50"
                  >
                    <h4 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                      {content.title || `Content ${index + 1}`}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      Type: <span className="font-medium">{content.type}</span>
                    </p>
                    {content.type === "VIDEO" && content.url && (
                      <div className="mt-4">
                        <div className="mx-auto w-full max-w-3xl">
                          <div className="relative pt-[56.25%] rounded-xl overflow-hidden shadow-md">
                            <iframe
                              className="absolute inset-0 w-full h-full"
                              src={content.url.replace("watch?v=", "embed/")}
                              title={content.title || "Video content"}
                              frameBorder="0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                          <div className="mt-4 text-center">
                            <a
                              href={content.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 text-sm font-medium"
                            >
                              Watch on YouTube →
                            </a>
                          </div>
                        </div>
                      </div>
                    )}
                    {content.type === "DOCUMENT" && content.textDescription && (
                      <div className="mt-4 bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                        <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                          {content.textDescription}
                        </p>
                      </div>
                    )}
                    {!content.url && content.type === "VIDEO" && (
                      <p className="text-sm text-amber-600 dark:text-amber-400 mt-3">
                        Video URL not available
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-gray-50 dark:bg-gray-700/30 rounded-2xl p-8 text-center text-gray-500 dark:text-gray-400 italic">
                No content has been added to this Kuppi yet.
              </div>
            )}
          </div>

          {/* Edit button - only for owner tutor */}
          {user?.role === "TUTOR" && (
            <div className="px-8 py-6 border-t border-gray-200 dark:border-gray-700 flex justify-end">
              <Link
                to={`/tutor/kuppis/${id}/edit`}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                         text-white font-medium rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Edit Kuppi
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewKuppiDetail;
