// // // // // // src/components/Recommendations.jsx
// // // // // import React, { useState, useEffect } from "react";
// // // // // import { Link } from "react-router-dom";
// // // // // import studentService from "../services/studentService";
// // // // // import LoadingSpinner from "./LoadingSpinner";

// // // // // const Recommendations = () => {
// // // // //   const [recommendations, setRecommendations] = useState([]);
// // // // //   const [loading, setLoading] = useState(true);
// // // // //   const [error, setError] = useState("");

// // // // //   useEffect(() => {
// // // // //     fetchRecommendations();
// // // // //   }, []);

// // // // //   const fetchRecommendations = async () => {
// // // // //     try {
// // // // //       const data = await studentService.getRecommendations();
// // // // //       setRecommendations(data.recommendations || []);
// // // // //     } catch (err) {
// // // // //       setError("Failed to load recommendations. Please try again.");
// // // // //       console.error(err);
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   if (loading) return <LoadingSpinner />;

// // // // //   if (error) {
// // // // //     return (
// // // // //       <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
// // // // //         <h2 className="text-xl font-bold text-yellow-800 mb-4">
// // // // //           Recommended for You
// // // // //         </h2>
// // // // //         <p className="text-yellow-700">{error}</p>
// // // // //       </div>
// // // // //     );
// // // // //   }

// // // // //   if (recommendations.length === 0) {
// // // // //     return (
// // // // //       <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
// // // // //         <h2 className="text-xl font-bold text-yellow-800 mb-4">
// // // // //           Recommended for You
// // // // //         </h2>
// // // // //         <p className="text-yellow-700">
// // // // //           No recommendations available at the moment. Start exploring kuppis to
// // // // //           get personalized recommendations!
// // // // //         </p>
// // // // //       </div>
// // // // //     );
// // // // //   }

// // // // //   return (
// // // // //     <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
// // // // //       <h2 className="text-xl font-bold text-yellow-800 mb-4">
// // // // //         Recommended for You
// // // // //       </h2>
// // // // //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // // // //         {recommendations.map((kuppi) => (
// // // // //           <div
// // // // //             key={kuppi.id}
// // // // //             className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
// // // // //           >
// // // // //             <div className="p-4">
// // // // //               <h3 className="font-semibold text-gray-800 mb-2 truncate">
// // // // //                 {kuppi.title}
// // // // //               </h3>
// // // // //               <p className="text-sm text-gray-600 mb-1">
// // // // //                 Tutor: {kuppi.tutorName}
// // // // //               </p>
// // // // //               <p className="text-sm text-gray-600 mb-1">
// // // // //                 Subject: {kuppi.subjectName}
// // // // //               </p>
// // // // //               <p className="text-sm text-gray-600 mb-1">
// // // // //                 University: {kuppi.universityName}
// // // // //               </p>
// // // // //               <div className="flex justify-between items-center mt-3">
// // // // //                 <span className="text-lg font-bold text-blue-600">
// // // // //                   LKR {kuppi.price}
// // // // //                 </span>
// // // // //                 <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
// // // // //                   {Math.round(kuppi.similarityScore * 100)}% match
// // // // //                 </span>
// // // // //               </div>
// // // // //               <Link
// // // // //                 to={`/student/kuppi/${kuppi.id}`}
// // // // //                 className="block w-full bg-blue-600 text-white text-center py-2 rounded mt-3 hover:bg-blue-700"
// // // // //               >
// // // // //                 View Details
// // // // //               </Link>
// // // // //             </div>
// // // // //           </div>
// // // // //         ))}
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default Recommendations;

// // // // // src/components/Recommendations.jsx
// // // // import React, { useState, useEffect } from "react";
// // // // import { Link } from "react-router-dom";
// // // // import studentService from "../services/studentService";
// // // // import LoadingSpinner from "./LoadingSpinner";

// // // // const Recommendations = () => {
// // // //   const [recommendations, setRecommendations] = useState([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [error, setError] = useState("");

// // // //   useEffect(() => {
// // // //     fetchRecommendations();
// // // //   }, []);

// // // //   const fetchRecommendations = async () => {
// // // //     try {
// // // //       const data = await studentService.getRecommendations();
// // // //       setRecommendations(data.recommendations || []);
// // // //     } catch (err) {
// // // //       setError("Failed to load recommendations. Please try again.");
// // // //       console.error("Recommendation fetch error:", err);
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   if (loading) return <LoadingSpinner />;

// // // //   if (error) {
// // // //     return (
// // // //       <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
// // // //         <h2 className="text-xl font-bold text-yellow-800 mb-4">
// // // //           Recommended for You
// // // //         </h2>
// // // //         <p className="text-yellow-700">{error}</p>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   if (recommendations.length === 0) {
// // // //     return (
// // // //       <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
// // // //         <h2 className="text-xl font-bold text-yellow-800 mb-4">
// // // //           Recommended for You
// // // //         </h2>
// // // //         <p className="text-yellow-700">
// // // //           No recommendations available right now. Start exploring kuppis to get
// // // //           personalized suggestions!
// // // //         </p>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   return (
// // // //     <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
// // // //       <h2 className="text-xl font-bold text-yellow-800 mb-6">
// // // //         Recommended for You
// // // //       </h2>

// // // //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// // // //         {recommendations.map((kuppi) => {
// // // //           const matchPercent = Math.round((kuppi.similarity_score || 0) * 100);
// // // //           const showPercent = matchPercent >= 5;
// // // //           const matchLabel = showPercent
// // // //             ? `${matchPercent}% Match`
// // // //             : "Recommended";

// // // //           return (
// // // //             <div
// // // //               key={kuppi.id}
// // // //               className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-200 border border-gray-100"
// // // //             >
// // // //               <div className="p-5">
// // // //                 <h3 className="font-semibold text-lg text-gray-800 mb-3 line-clamp-2">
// // // //                   {kuppi.title || "Untitled Kuppi"}
// // // //                 </h3>

// // // //                 <div className="space-y-2 text-sm text-gray-600 mb-4">
// // // //                   <p>
// // // //                     <span className="font-medium text-gray-700">Tutor:</span>{" "}
// // // //                     {kuppi.tutor_name || "Not available"}
// // // //                   </p>
// // // //                   <p>
// // // //                     <span className="font-medium text-gray-700">Subject:</span>{" "}
// // // //                     {kuppi.subject_name || "Not available"}
// // // //                   </p>
// // // //                   <p>
// // // //                     <span className="font-medium text-gray-700">
// // // //                       University:
// // // //                     </span>{" "}
// // // //                     {kuppi.university_name || "Not available"}
// // // //                   </p>
// // // //                   <p>
// // // //                     <span className="font-medium text-gray-700">
// // // //                       Department:
// // // //                     </span>{" "}
// // // //                     {kuppi.department_name || "Not available"}
// // // //                   </p>
// // // //                   <p>
// // // //                     <span className="font-medium text-gray-700">Degree:</span>{" "}
// // // //                     {kuppi.degree_name || "Not available"}
// // // //                   </p>
// // // //                 </div>

// // // //                 <div className="flex flex-wrap justify-between items-center gap-3 mt-4">
// // // //                   <span className="text-xl font-bold text-blue-700">
// // // //                     LKR {(kuppi.price || 0).toLocaleString()}
// // // //                   </span>

// // // //                   <span
// // // //                     className={`text-xs font-medium px-3 py-1 rounded-full ${
// // // //                       showPercent
// // // //                         ? "bg-green-100 text-green-800"
// // // //                         : "bg-gray-100 text-gray-700"
// // // //                     }`}
// // // //                   >
// // // //                     {matchLabel}
// // // //                   </span>
// // // //                 </div>

// // // //                 <Link
// // // //                   to={`/student/kuppi/${kuppi.id}`}
// // // //                   className="block w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white text-center py-2.5 rounded-lg font-medium transition-colors"
// // // //                 >
// // // //                   View Details
// // // //                 </Link>
// // // //               </div>
// // // //             </div>
// // // //           );
// // // //         })}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Recommendations;

// // // import React, { useState, useEffect } from "react";
// // // import { Link } from "react-router-dom";
// // // import studentService from "../services/studentService";
// // // import LoadingSpinner from "./LoadingSpinner";

// // // const Recommendations = () => {
// // //   const [recommendations, setRecommendations] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");

// // //   useEffect(() => {
// // //     fetchRecommendations();
// // //   }, []);

// // //   const fetchRecommendations = async () => {
// // //     try {
// // //       const data = await studentService.getRecommendations();
// // //       setRecommendations(data.recommendations || []);
// // //     } catch (err) {
// // //       setError(
// // //         "Couldn't load recommendations right now. Please try again later.",
// // //       );
// // //       console.error("Recommendations fetch failed:", err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   if (loading) return <LoadingSpinner />;

// // //   if (error) {
// // //     return (
// // //       <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
// // //         <h2 className="text-xl font-bold text-amber-800 mb-3">
// // //           Recommended for You
// // //         </h2>
// // //         <p className="text-amber-700">{error}</p>
// // //       </div>
// // //     );
// // //   }

// // //   if (recommendations.length === 0) {
// // //     return (
// // //       <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
// // //         <h2 className="text-xl font-bold text-amber-800 mb-4">
// // //           Recommended for You
// // //         </h2>
// // //         <p className="text-amber-700">
// // //           No personalized suggestions yet.
// // //           <br />
// // //           Enroll in a few kuppis or ask questions — we'll get better at
// // //           recommending what you'll love!
// // //         </p>
// // //       </div>
// // //     );
// // //   }

// // //   // Check if these are fallback-style recommendations
// // //   const isFallback = recommendations.every(
// // //     (rec) => rec.match_percent <= 10 && !rec.similarity_score,
// // //   );

// // //   return (
// // //     <div className="bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-200 rounded-xl p-6 mb-10 shadow-sm">
// // //       <div className="flex items-center justify-between mb-6">
// // //         <h2 className="text-2xl font-bold text-amber-900">
// // //           Recommended for You
// // //         </h2>
// // //         {isFallback && (
// // //           <span className="text-sm bg-amber-100 text-amber-800 px-3 py-1 rounded-full font-medium">
// // //             Popular in Your Area • More coming soon!
// // //           </span>
// // //         )}
// // //       </div>

// // //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// // //         {recommendations.map((kuppi) => {
// // //           const percent = Math.round(kuppi.match_percent || 0);
// // //           const label =
// // //             kuppi.match_label ||
// // //             (percent > 0 ? `${percent}% Match` : "Popular Pick");

// // //           const labelStyle =
// // //             percent >= 70
// // //               ? "bg-green-100 text-green-800 border-green-300"
// // //               : percent >= 40
// // //                 ? "bg-emerald-100 text-emerald-800 border-emerald-300"
// // //                 : percent >= 15
// // //                   ? "bg-blue-100 text-blue-800 border-blue-300"
// // //                   : "bg-gray-100 text-gray-700 border-gray-300";

// // //           return (
// // //             <div
// // //               key={kuppi.id}
// // //               className="bg-white rounded-xl shadow hover:shadow-xl transition-all duration-200 border border-gray-200 overflow-hidden flex flex-col h-full"
// // //             >
// // //               <div className="p-5 flex-grow">
// // //                 <h3 className="font-bold text-lg text-gray-900 mb-3 line-clamp-2">
// // //                   {kuppi.title || "Kuppi Session"}
// // //                 </h3>

// // //                 <div className="space-y-2.5 text-sm text-gray-700 mb-5">
// // //                   <p>
// // //                     <span className="font-semibold text-gray-800">Tutor:</span>{" "}
// // //                     {kuppi.tutor_name || "—"}
// // //                   </p>
// // //                   <p>
// // //                     <span className="font-semibold text-gray-800">
// // //                       Subject:
// // //                     </span>{" "}
// // //                     {kuppi.subject_name || "—"}
// // //                   </p>
// // //                   <p>
// // //                     <span className="font-semibold text-gray-800">
// // //                       University:
// // //                     </span>{" "}
// // //                     {kuppi.university_name || "—"}
// // //                   </p>
// // //                 </div>

// // //                 <div className="flex flex-wrap items-center justify-between gap-3 mt-2">
// // //                   <div className="text-2xl font-bold text-indigo-700">
// // //                     LKR {(kuppi.price || 0).toLocaleString()}
// // //                   </div>

// // //                   <span
// // //                     className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${labelStyle}`}
// // //                   >
// // //                     {label}
// // //                   </span>
// // //                 </div>
// // //               </div>

// // //               <div className="px-5 pb-5 pt-2">
// // //                 <Link
// // //                   to={`/student/kuppi/${kuppi.id}`}
// // //                   className="block w-full bg-indigo-600 hover:bg-indigo-700 text-white text-center py-3 rounded-lg font-medium transition-colors shadow-sm"
// // //                 >
// // //                   View Details →
// // //                 </Link>
// // //               </div>
// // //             </div>
// // //           );
// // //         })}
// // //       </div>

// // //       <div className="mt-8 text-center text-sm text-gray-600">
// // //         {isFallback ? (
// // //           <p>
// // //             These are popular kuppis among students like you. Personalized picks
// // //             will appear as you use Sluni more.
// // //           </p>
// // //         ) : (
// // //           <p>
// // //             Based on your enrollments, questions & interests • Updated regularly
// // //           </p>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Recommendations;

// // // src/components/Recommendations.jsx
// // import React, { useState, useEffect } from "react";
// // import { Link } from "react-router-dom";
// // import studentService from "../services/studentService";
// // import LoadingSpinner from "./LoadingSpinner";

// // const Recommendations = () => {
// //   const [recommendations, setRecommendations] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     fetchRecommendations();
// //   }, []);

// //   const fetchRecommendations = async () => {
// //     try {
// //       const data = await studentService.getRecommendations();
// //       setRecommendations(data.recommendations || []);
// //     } catch (err) {
// //       console.error("Failed to load recommendations:", err);
// //       setError(
// //         "Couldn't load recommendations right now. Please try again later.",
// //       );
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (loading) return <LoadingSpinner />;

// //   if (error) {
// //     return (
// //       <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-6 mb-8">
// //         <h2 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-3">
// //           Recommended for You
// //         </h2>
// //         <p className="text-amber-700 dark:text-amber-400">{error}</p>
// //       </div>
// //     );
// //   }

// //   if (recommendations.length === 0) {
// //     return (
// //       <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-6 mb-8">
// //         <h2 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4">
// //           Recommended for You
// //         </h2>
// //         <p className="text-amber-700 dark:text-amber-400">
// //           No personalized suggestions yet.
// //           <br />
// //           Enroll in a few kuppis or ask questions — we'll get better at
// //           recommending what you'll love!
// //         </p>
// //       </div>
// //     );
// //   }

// //   // Determine if these are mostly fallback/popular recommendations
// //   const isMostlyFallback = recommendations.every(
// //     (rec) => !rec.similarity_score || rec.similarity_score < 0.25,
// //   );

// //   return (
// //     <div
// //       className="bg-gradient-to-br from-amber-50 to-yellow-50
// //                     dark:from-amber-950/40 dark:to-yellow-950/30
// //                     border border-amber-200 dark:border-amber-800
// //                     rounded-xl p-6 mb-10 shadow-sm"
// //     >
// //       {/* Header */}
// //       <div className="flex items-center justify-between mb-6">
// //         <h2 className="text-2xl font-bold text-amber-900 dark:text-amber-200">
// //           Recommended for You
// //         </h2>

// //         {isMostlyFallback && (
// //           <span
// //             className="text-sm bg-amber-100 dark:bg-amber-900/50
// //                           text-amber-800 dark:text-amber-300
// //                           px-3 py-1 rounded-full font-medium"
// //           >
// //             Popular Picks • More personalized soon!
// //           </span>
// //         )}
// //       </div>

// //       {/* Cards */}
// //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// //         {recommendations.map((kuppi) => {
// //           // Decide friendly badge text
// //           let badgeText = "Suggested for You";
// //           let badgeStyle =
// //             "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/40 dark:text-blue-300";

// //           const score = kuppi.similarity_score || 0;

// //           if (score >= 0.65) {
// //             badgeText = "Perfect Match";
// //             badgeStyle =
// //               "bg-green-100 text-green-800 border-green-300 dark:bg-green-900/40 dark:text-green-300";
// //           } else if (score >= 0.45) {
// //             badgeText = "Highly Recommended";
// //             badgeStyle =
// //               "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300";
// //           } else if (score >= 0.3) {
// //             badgeText = "Great for You";
// //             badgeStyle =
// //               "bg-teal-100 text-teal-800 border-teal-300 dark:bg-teal-900/40 dark:text-teal-300";
// //           }

// //           // Rating display
// //           const rating = kuppi.avg_rating
// //             ? Number(kuppi.avg_rating).toFixed(1)
// //             : "New";

// //           return (
// //             <div
// //               key={kuppi.id}
// //               className="bg-white dark:bg-gray-800 rounded-xl shadow-md
// //                          hover:shadow-xl transition-all duration-300
// //                          border border-gray-200 dark:border-gray-700
// //                          overflow-hidden flex flex-col h-full group"
// //             >
// //               {/* Image */}
// //               <div
// //                 className="relative h-44 bg-gradient-to-br from-gray-100 to-gray-200
// //                               dark:from-gray-700 dark:to-gray-800 overflow-hidden"
// //               >
// //                 {kuppi.imageUrl ? (
// //                   <img
// //                     src={kuppi.imageUrl}
// //                     alt={kuppi.title}
// //                     className="w-full h-full object-cover transition-transform duration-500
// //                                group-hover:scale-110"
// //                   />
// //                 ) : (
// //                   <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
// //                     <svg
// //                       className="w-16 h-16"
// //                       fill="none"
// //                       viewBox="0 0 24 24"
// //                       stroke="currentColor"
// //                     >
// //                       <path
// //                         strokeLinecap="round"
// //                         strokeLinejoin="round"
// //                         strokeWidth={1.5}
// //                         d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
// //                       />
// //                     </svg>
// //                   </div>
// //                 )}

// //                 {/* Friendly Badge */}
// //                 <div className="absolute top-3 right-3">
// //                   <span
// //                     className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${badgeStyle}`}
// //                   >
// //                     {badgeText}
// //                   </span>
// //                 </div>
// //               </div>

// //               {/* Content */}
// //               <div className="p-5 flex-grow flex flex-col">
// //                 <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-3 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
// //                   {kuppi.title}
// //                 </h3>

// //                 <div className="space-y-2.5 text-sm text-gray-700 dark:text-gray-300 mb-5">
// //                   <p>
// //                     <span className="font-semibold text-gray-800 dark:text-gray-200">
// //                       Tutor:
// //                     </span>{" "}
// //                     {kuppi.tutor_name || "—"}
// //                   </p>
// //                   <p>
// //                     <span className="font-semibold text-gray-800 dark:text-gray-200">
// //                       Subject:
// //                     </span>{" "}
// //                     {kuppi.subject_name || "—"}
// //                   </p>
// //                   <p>
// //                     <span className="font-semibold text-gray-800 dark:text-gray-200">
// //                       University:
// //                     </span>{" "}
// //                     {kuppi.university_name || "—"}
// //                   </p>
// //                 </div>

// //                 {/* Price & Rating */}
// //                 <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
// //                   <div className="text-2xl font-bold text-indigo-700 dark:text-indigo-400">
// //                     LKR {(kuppi.price || 0).toLocaleString()}
// //                   </div>

// //                   <div className="flex items-center gap-2">
// //                     <span className="text-yellow-500">★</span>
// //                     <span className="font-medium text-gray-700 dark:text-gray-300">
// //                       {rating}
// //                     </span>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Button */}
// //               <div className="px-5 pb-5">
// //                 <Link
// //                   to={`/student/kuppi/${kuppi.id}`}
// //                   className="block w-full bg-indigo-600 hover:bg-indigo-700
// //                              dark:bg-indigo-700 dark:hover:bg-indigo-600
// //                              text-white text-center py-3 rounded-lg
// //                              font-medium transition-colors shadow-sm"
// //                 >
// //                   View Details →
// //                 </Link>
// //               </div>
// //             </div>
// //           );
// //         })}
// //       </div>

// //       {/* Footer */}
// //       <div className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
// //         {isMostlyFallback ? (
// //           <p>
// //             These are popular kuppis among students like you.
// //             <br />
// //             Personalized recommendations will get even better as you use Sluni!
// //           </p>
// //         ) : (
// //           <p>
// //             Hand-picked just for you • Based on your interests • Updated
// //             regularly
// //           </p>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Recommendations;

// // src/components/Recommendations.jsx
// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import studentService from "../services/studentService";
// import LoadingSpinner from "./LoadingSpinner";

// const Recommendations = () => {
//   const [recommendations, setRecommendations] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchRecommendations();
//   }, []);

//   const fetchRecommendations = async () => {
//     try {
//       const data = await studentService.getRecommendations();
//       setRecommendations(data.recommendations || []);
//     } catch (err) {
//       console.error("Failed to load recommendations:", err);
//       setError(
//         "Couldn't load recommendations right now. Please try again later.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) return <LoadingSpinner />;

//   if (error) {
//     return (
//       <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-6 mb-8">
//         <h2 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-3">
//           Recommended for You
//         </h2>
//         <p className="text-amber-700 dark:text-amber-400">{error}</p>
//       </div>
//     );
//   }

//   if (recommendations.length === 0) {
//     return (
//       <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-6 mb-8">
//         <h2 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4">
//           Recommended for You
//         </h2>
//         <p className="text-amber-700 dark:text-amber-400">
//           No personalized suggestions yet.
//           <br />
//           Enroll in a few kuppis or ask questions — we'll get better at
//           recommending!
//         </p>
//       </div>
//     );
//   }

//   const isMostlyFallback = recommendations.every(
//     (rec) => !rec.similarity_score || rec.similarity_score < 0.25,
//   );

//   return (
//     <section className="mb-12">
//       <div className="flex items-center justify-between mb-6">
//         <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
//           Recommended for You
//         </h2>
//         {isMostlyFallback && (
//           <span className="text-sm bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full font-medium">
//             Popular Picks • More personalized soon!
//           </span>
//         )}
//       </div>

//       {/* Horizontal Slider */}
//       <div className="relative">
//         <div className="overflow-x-auto scrollbar-hide pb-4">
//           <div className="flex gap-6 min-w-max">
//             {recommendations.map((kuppi) => {
//               let badgeText = "Suggested for You";
//               let badgeStyle =
//                 "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/40 dark:text-blue-300";

//               const score = kuppi.similarity_score || 0;

//               if (score >= 0.65) {
//                 badgeText = "Perfect Match";
//                 badgeStyle =
//                   "bg-green-100 text-green-800 border-green-300 dark:bg-green-900/40 dark:text-green-300";
//               } else if (score >= 0.45) {
//                 badgeText = "Highly Recommended";
//                 badgeStyle =
//                   "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300";
//               } else if (score >= 0.3) {
//                 badgeText = "Great for You";
//                 badgeStyle =
//                   "bg-teal-100 text-teal-800 border-teal-300 dark:bg-teal-900/40 dark:text-teal-300";
//               }

//               const rating = kuppi.avg_rating
//                 ? Number(kuppi.avg_rating).toFixed(1)
//                 : "New";

//               return (
//                 <div
//                   key={kuppi.id}
//                   className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl
//                              transition-all duration-300 border border-gray-200 dark:border-gray-700
//                              overflow-hidden flex flex-col w-80 flex-shrink-0"
//                 >
//                   {/* Image */}
//                   <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
//                     {kuppi.imageUrl ? (
//                       <img
//                         src={kuppi.imageUrl}
//                         alt={kuppi.title}
//                         className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
//                       />
//                     ) : (
//                       <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
//                         <svg
//                           className="w-16 h-16"
//                           fill="none"
//                           viewBox="0 0 24 24"
//                           stroke="currentColor"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={1.5}
//                             d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
//                           />
//                         </svg>
//                       </div>
//                     )}
//                     <div className="absolute top-3 right-3">
//                       <span
//                         className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${badgeStyle}`}
//                       >
//                         {badgeText}
//                       </span>
//                     </div>
//                   </div>

//                   <div className="p-5 flex-grow flex flex-col">
//                     <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-3 line-clamp-2">
//                       {kuppi.title}
//                     </h3>

//                     <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300 mb-4">
//                       <p>
//                         <span className="font-semibold">Tutor:</span>{" "}
//                         {kuppi.tutor_name || "—"}
//                       </p>
//                       <p>
//                         <span className="font-semibold">Subject:</span>{" "}
//                         {kuppi.subject_name || "—"}
//                       </p>
//                       <p>
//                         <span className="font-semibold">University:</span>{" "}
//                         {kuppi.university_name || "—"}
//                       </p>
//                     </div>

//                     <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
//                       <div className="text-xl font-bold text-indigo-700 dark:text-indigo-400">
//                         LKR {(kuppi.price || 0).toLocaleString()}
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <span className="text-yellow-500">★</span>
//                         <span className="font-medium">{rating}</span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="px-5 pb-5">
//                     <Link
//                       to={`/student/kuppi/${kuppi.id}`}
//                       className="block w-full bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-700 dark:hover:bg-indigo-600
//                                  text-white text-center py-3 rounded-lg font-medium transition-colors"
//                     >
//                       View Details →
//                     </Link>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
//         {isMostlyFallback ? (
//           <p>
//             Popular kuppis students like you are loving • More personalized
//             soon!
//           </p>
//         ) : (
//           <p>
//             Hand-picked just for you • Scroll to see more • Updated regularly
//           </p>
//         )}
//       </div>
//     </section>
//   );
// };

// export default Recommendations;

import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "./LoadingSpinner";

const Recommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  useEffect(() => {
    const checkScrollButtons = () => {
      if (sliderRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
        setCanScrollLeft(scrollLeft > 0);
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth);
      }
    };

    const slider = sliderRef.current;
    if (slider) {
      slider.addEventListener("scroll", checkScrollButtons);
      checkScrollButtons(); // Initial check
      return () => slider.removeEventListener("scroll", checkScrollButtons);
    }
  }, [recommendations]);

  const fetchRecommendations = async () => {
    try {
      const data = await studentService.getRecommendations();
      setRecommendations(data.recommendations || []);
    } catch (err) {
      console.error("Failed to load recommendations:", err);
      setError(
        "Couldn't load recommendations right now. Please try again later.",
      );
    } finally {
      setLoading(false);
    }
  };

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: -320, // Width of one card plus gap
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: 320, // Width of one card plus gap
        behavior: "smooth",
      });
    }
  };

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-3">
          Recommended for You
        </h2>
        <p className="text-amber-700 dark:text-amber-400">{error}</p>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return (
      <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4">
          Recommended for You
        </h2>
        <p className="text-amber-700 dark:text-amber-400">
          No personalized suggestions yet.
          <br />
          Enroll in a few kuppis or ask questions — we'll get better at
          recommending!
        </p>
      </div>
    );
  }

  const isMostlyFallback = recommendations.every(
    (rec) => !rec.similarity_score || rec.similarity_score < 0.25,
  );

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Recommended for You
        </h2>
        {isMostlyFallback && (
          <span className="text-sm bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full font-medium">
            Popular Picks • More personalized soon!
          </span>
        )}
      </div>

      {/* Horizontal Slider with Navigation Arrows */}
      <div className="relative">
        {/* Left Arrow Button */}
        {canScrollLeft && (
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full p-2 shadow-lg border border-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800 transition-all"
            aria-label="Scroll left"
          >
            <svg
              className="w-6 h-6 text-gray-700 dark:text-gray-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        )}

        {/* Right Arrow Button */}
        {canScrollRight && (
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full p-2 shadow-lg border border-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800 transition-all"
            aria-label="Scroll right"
          >
            <svg
              className="w-6 h-6 text-gray-700 dark:text-gray-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        )}

        <div className="overflow-x-auto scrollbar-hide pb-4" ref={sliderRef}>
          <div className="flex gap-6 min-w-max">
            {recommendations.map((kuppi) => {
              let badgeText = "Suggested for You";
              let badgeStyle =
                "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/40 dark:text-blue-300";

              const score = kuppi.similarity_score || 0;

              if (score >= 0.65) {
                badgeText = "Perfect Match";
                badgeStyle =
                  "bg-green-100 text-green-800 border-green-300 dark:bg-green-900/40 dark:text-green-300";
              } else if (score >= 0.45) {
                badgeText = "Highly Recommended";
                badgeStyle =
                  "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300";
              } else if (score >= 0.3) {
                badgeText = "Great for You";
                badgeStyle =
                  "bg-teal-100 text-teal-800 border-teal-300 dark:bg-teal-900/40 dark:text-teal-300";
              }

              const rating = kuppi.avg_rating
                ? Number(kuppi.avg_rating).toFixed(1)
                : "New";

              return (
                <div
                  key={kuppi.id}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl 
                             transition-all duration-300 border border-gray-200 dark:border-gray-700 
                             overflow-hidden flex flex-col w-80 flex-shrink-0"
                >
                  {/* <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
                    {kuppi.imageUrl ? (
                      <img
                        src={kuppi.imageUrl}
                        alt={kuppi.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
                        <svg
                          className="w-16 h-16"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                    )}
                    <div className="absolute top-3 right-3">
                      <span
                        className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${badgeStyle}`}
                      >
                        {badgeText}
                      </span>
                    </div>
                  </div> */}

                  {/* Image */}
                  <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
                    {kuppi.imageUrl || kuppi.image_url ? (
                      <img
                        src={kuppi.imageUrl || kuppi.image_url}
                        alt={kuppi.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.style.display = "none";
                          // Show fallback icon when image fails to load
                          const parent = e.target.parentElement;
                          if (parent) {
                            parent.innerHTML = `
                        <div class="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
                            <svg class="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" 
                                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                    `;
                          }
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
                        <svg
                          className="w-16 h-16"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                    )}
                    <div className="absolute top-3 right-3">
                      <span
                        className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${badgeStyle}`}
                      >
                        {badgeText}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-grow flex flex-col">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-3 line-clamp-2">
                      {kuppi.title}
                    </h3>

                    <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300 mb-4">
                      <p>
                        <span className="font-semibold">Tutor:</span>{" "}
                        {kuppi.tutor_name || "—"}
                      </p>
                      <p>
                        <span className="font-semibold">Subject:</span>{" "}
                        {kuppi.subject_name || "—"}
                      </p>
                      <p>
                        <span className="font-semibold">University:</span>{" "}
                        {kuppi.university_name || "—"}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="text-xl font-bold text-indigo-700 dark:text-indigo-400">
                        LKR {(kuppi.price || 0).toLocaleString()}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-yellow-500">★</span>
                        <span className="font-medium">{rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <Link
                      to={`/student/kuppi/${kuppi.id}`}
                      className="block w-full bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-700 dark:hover:bg-indigo-600 
                                 text-white text-center py-3 rounded-lg font-medium transition-colors"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
        {isMostlyFallback ? (
          <p>
            Popular kuppis students like you are loving • More personalized
            soon!
          </p>
        ) : (
          <p>
            Hand-picked just for you • Use arrow buttons or scroll to see more •
            Updated regularly
          </p>
        )}
      </div>
    </section>
  );
};

export default Recommendations;
