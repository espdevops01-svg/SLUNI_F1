// // import React, { useState, useEffect } from "react";
// // import { Link } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";
// // import studentService from "../services/studentService";
// // import authService from "../services/authService";
// // import LoadingSpinner from "../components/LoadingSpinner";
// // import Recommendations from "../components/Recommendations";

// // const StudentDashboard = () => {
// //   const { user, logout } = useAuth();
// //   const [dashboardData, setDashboardData] = useState(null);
// //   const [universities, setUniversities] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [showTutorApplication, setShowTutorApplication] = useState(false);
// //   const [tutorApplicationData, setTutorApplicationData] = useState({
// //     qualifications: "",
// //     expertiseSubjects: "",
// //   });
// //   const [applicationLoading, setApplicationLoading] = useState(false);
// //   const [applicationSuccess, setApplicationSuccess] = useState(false);

// //   useEffect(() => {
// //     fetchDashboardData();
// //     fetchUniversities();
// //   }, []);

// //   const fetchDashboardData = async () => {
// //     try {
// //       const data = await studentService.getStudentDashboard();
// //       setDashboardData(data);
// //     } catch (err) {
// //       setError("Failed to fetch dashboard data. Please try again.");
// //       console.error(err);
// //     }
// //   };

// //   const fetchUniversities = async () => {
// //     try {
// //       const data = await studentService.getAllUniversities();
// //       setUniversities(data);
// //     } catch (err) {
// //       console.error("Failed to fetch universities:", err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleBecomeTutor = () => setShowTutorApplication(true);

// //   const handleTutorApplicationChange = (e) => {
// //     const { name, value } = e.target;
// //     setTutorApplicationData((prev) => ({ ...prev, [name]: value }));
// //   };

// //   const handleTutorApplicationSubmit = async (e) => {
// //     e.preventDefault();
// //     setApplicationLoading(true);
// //     setError("");
// //     try {
// //       await authService.upgradeToTutor(tutorApplicationData);
// //       setApplicationSuccess(true);
// //       setTimeout(() => {
// //         logout();
// //         window.location.href = "/login?message=tutor_application";
// //       }, 3000);
// //     } catch (err) {
// //       setError(err.response?.data?.message || "Failed to submit application.");
// //     } finally {
// //       setApplicationLoading(false);
// //     }
// //   };

// //   if (loading) return <LoadingSpinner />;
// //   if (error)
// //     return (
// //       <div className="text-red-600 text-center py-10 font-medium">{error}</div>
// //     );

// //   return (
// //     <div
// //       className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
// //                     dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
// //     >
// //       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
// //         {/* Welcome Card */}
// //         <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 mb-12 border border-gray-200/50 dark:border-gray-700/50">
// //           <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
// //             Welcome back, {dashboardData?.studentName || "Student"}! ✨
// //           </h1>
// //           <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
// //             Your university:{" "}
// //             <span className="font-bold text-indigo-600 dark:text-indigo-400">
// //               {dashboardData?.university?.name || "Not set"}
// //             </span>
// //           </p>
// //           <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
// //             Discover amazing kuppis and level up your learning!
// //           </p>

// //           <button
// //             onClick={handleBecomeTutor}
// //             className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
// //                      text-white font-bold py-4 px-8 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300"
// //           >
// //             Become a Tutor →
// //           </button>
// //         </div>

// //         {/* Action Buttons - Top Section */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
// //           <Link
// //             to="/student/purchased-kuppis"
// //             className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
// //                      text-white font-bold text-center py-6 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
// //           >
// //             <svg
// //               className="w-6 h-6"
// //               fill="none"
// //               viewBox="0 0 24 24"
// //               stroke="currentColor"
// //             >
// //               <path
// //                 strokeLinecap="round"
// //                 strokeLinejoin="round"
// //                 strokeWidth={2}
// //                 d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
// //               />
// //             </svg>
// //             View My Purchased Kuppis
// //           </Link>

// //           <Link
// //             to="/student/my-university-subjects"
// //             className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700
// //                      text-white font-bold text-center py-6 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
// //           >
// //             <svg
// //               className="w-6 h-6"
// //               fill="none"
// //               viewBox="0 0 24 24"
// //               stroke="currentColor"
// //             >
// //               <path
// //                 strokeLinecap="round"
// //                 strokeLinejoin="round"
// //                 strokeWidth={2}
// //                 d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
// //               />
// //             </svg>
// //             Browse Your University Kuppis
// //           </Link>
// //         </div>

// //         {/* Recommendations (Slider) */}
// //         <Recommendations />

// //         {/* Explore Other Universities */}
// //         <section className="mt-16">
// //           <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
// //             Explore Other Universities
// //           </h2>
// //           {universities.length === 0 ? (
// //             <p className="text-center text-gray-600 dark:text-gray-400 text-lg">
// //               No universities available yet.
// //             </p>
// //           ) : (
// //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// //               {universities.map((university) => (
// //                 <div
// //                   key={university.id}
// //                   className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl
// //                             hover:shadow-2xl hover:scale-[1.03] transition-all duration-300
// //                             border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
// //                 >
// //                   <div className="h-56 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
// //                     {university.imageUrl ? (
// //                       <img
// //                         src={university.imageUrl}
// //                         alt={university.name}
// //                         className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
// //                       />
// //                     ) : (
// //                       <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
// //                         <svg
// //                           className="w-20 h-20"
// //                           fill="none"
// //                           viewBox="0 0 24 24"
// //                           stroke="currentColor"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth={1.5}
// //                             d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
// //                           />
// //                         </svg>
// //                       </div>
// //                     )}
// //                   </div>
// //                   <div className="p-6">
// //                     <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
// //                       {university.name}
// //                     </h3>
// //                     <p className="text-gray-600 dark:text-gray-300 mb-6">
// //                       {university.location}
// //                     </p>
// //                     <Link
// //                       to={`/student/explore-university/${university.id}`}
// //                       className="block w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
// //                                 text-white text-center py-4 rounded-2xl font-bold shadow-md transition-all duration-300"
// //                     >
// //                       Explore →
// //                     </Link>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           )}
// //         </section>
// //       </div>

// //       {/* Tutor Application Modal */}
// //       {showTutorApplication && (
// //         <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
// //           <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-lg w-full p-10 relative">
// //             <button
// //               onClick={() => setShowTutorApplication(false)}
// //               className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
// //             >
// //               ✕
// //             </button>

// //             <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
// //               Apply to Become a Tutor
// //             </h3>

// //             {applicationSuccess ? (
// //               <div className="text-center py-10">
// //                 <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/30 mb-6">
// //                   <svg
// //                     className="h-12 w-12 text-green-600 dark:text-green-400"
// //                     fill="none"
// //                     viewBox="0 0 24 24"
// //                     stroke="currentColor"
// //                   >
// //                     <path
// //                       strokeLinecap="round"
// //                       strokeLinejoin="round"
// //                       strokeWidth="2"
// //                       d="M5 13l4 4L19 7"
// //                     />
// //                   </svg>
// //                 </div>
// //                 <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
// //                   Application Submitted!
// //                 </h4>
// //                 <p className="text-gray-600 dark:text-gray-400 text-lg">
// //                   Your application is pending approval. You'll be logged out
// //                   shortly.
// //                 </p>
// //               </div>
// //             ) : (
// //               <form onSubmit={handleTutorApplicationSubmit}>
// //                 <div className="mb-8">
// //                   <label
// //                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// //                     htmlFor="qualifications"
// //                   >
// //                     Qualifications
// //                   </label>
// //                   <textarea
// //                     id="qualifications"
// //                     name="qualifications"
// //                     rows="5"
// //                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// //                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// //                     placeholder="List your qualifications..."
// //                     value={tutorApplicationData.qualifications}
// //                     onChange={handleTutorApplicationChange}
// //                     required
// //                   />
// //                 </div>

// //                 <div className="mb-10">
// //                   <label
// //                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// //                     htmlFor="expertiseSubjects"
// //                   >
// //                     Expertise Subjects
// //                   </label>
// //                   <textarea
// //                     id="expertiseSubjects"
// //                     name="expertiseSubjects"
// //                     rows="5"
// //                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// //                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// //                     placeholder="Subjects you specialize in..."
// //                     value={tutorApplicationData.expertiseSubjects}
// //                     onChange={handleTutorApplicationChange}
// //                     required
// //                   />
// //                 </div>

// //                 {error && (
// //                   <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-5 mb-8 text-red-700 dark:text-red-300 rounded-2xl">
// //                     {error}
// //                   </div>
// //                 )}

// //                 <div className="flex justify-end gap-5">
// //                   <button
// //                     type="button"
// //                     onClick={() => setShowTutorApplication(false)}
// //                     className="px-8 py-4 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600
// //                              text-gray-800 dark:text-gray-200 rounded-2xl font-bold transition-colors text-lg"
// //                   >
// //                     Cancel
// //                   </button>
// //                   <button
// //                     type="submit"
// //                     disabled={applicationLoading}
// //                     className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
// //                              text-white rounded-2xl font-bold shadow-lg disabled:opacity-50 transition-all text-lg"
// //                   >
// //                     {applicationLoading
// //                       ? "Submitting..."
// //                       : "Submit Application"}
// //                   </button>
// //                 </div>
// //               </form>
// //             )}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default StudentDashboard;

// // import React, { useState, useEffect } from "react";
// // import { Link } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";
// // import studentService from "../services/studentService";
// // import authService from "../services/authService";
// // import LoadingSpinner from "../components/LoadingSpinner";
// // import Recommendations from "../components/Recommendations";

// // const StudentDashboard = () => {
// //   const { user, logout } = useAuth();
// //   const [dashboardData, setDashboardData] = useState(null);
// //   const [universities, setUniversities] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [showTutorApplication, setShowTutorApplication] = useState(false);
// //   const [tutorApplicationData, setTutorApplicationData] = useState({
// //     qualifications: "",
// //     expertiseSubjects: "",
// //   });
// //   const [applicationLoading, setApplicationLoading] = useState(false);
// //   const [applicationSuccess, setApplicationSuccess] = useState(false);

// //   useEffect(() => {
// //     fetchDashboardData();
// //     fetchUniversities();
// //   }, []);

// //   const fetchDashboardData = async () => {
// //     try {
// //       const data = await studentService.getStudentDashboard();
// //       setDashboardData(data);
// //     } catch (err) {
// //       setError("Failed to fetch dashboard data. Please try again.");
// //       console.error(err);
// //     }
// //   };

// //   const fetchUniversities = async () => {
// //     try {
// //       const data = await studentService.getAllUniversities();
// //       setUniversities(data);
// //     } catch (err) {
// //       console.error("Failed to fetch universities:", err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleBecomeTutor = () => setShowTutorApplication(true);

// //   const handleTutorApplicationChange = (e) => {
// //     const { name, value } = e.target;
// //     setTutorApplicationData((prev) => ({ ...prev, [name]: value }));
// //   };

// //   const handleTutorApplicationSubmit = async (e) => {
// //     e.preventDefault();
// //     setApplicationLoading(true);
// //     setError("");
// //     try {
// //       await authService.upgradeToTutor(tutorApplicationData);
// //       setApplicationSuccess(true);
// //       setTimeout(() => {
// //         logout();
// //         window.location.href = "/login?message=tutor_application";
// //       }, 3000);
// //     } catch (err) {
// //       setError(err.response?.data?.message || "Failed to submit application.");
// //     } finally {
// //       setApplicationLoading(false);
// //     }
// //   };

// //   if (loading) return <LoadingSpinner />;
// //   if (error)
// //     return (
// //       <div className="text-red-600 text-center py-10 font-medium">{error}</div>
// //     );

// //   return (
// //     <div
// //       className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
// //                     dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
// //     >
// //       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
// //         {/* Welcome Card */}
// //         <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 mb-12 border border-gray-200/50 dark:border-gray-700/50">
// //           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
// //             <div>
// //               <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
// //                 Welcome back, {dashboardData?.studentName || "Student"}! ✨
// //               </h1>
// //               <p className="text-xl text-gray-700 dark:text-gray-300 mb-2">
// //                 Your university:{" "}
// //                 <span className="font-bold text-indigo-600 dark:text-indigo-400">
// //                   {dashboardData?.university?.name || "Not set"}
// //                 </span>
// //               </p>
// //               <p className="text-gray-600 dark:text-gray-400 text-lg">
// //                 Discover amazing kuppis and level up your learning!
// //               </p>
// //             </div>

// //             {/* Profile Button - Added Here */}
// //             <Link
// //               to="/student/profile"
// //               className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
// //                        text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105
// //                        transition-all duration-300 inline-flex items-center gap-2 whitespace-nowrap"
// //             >
// //               <svg
// //                 className="w-5 h-5"
// //                 fill="none"
// //                 viewBox="0 0 24 24"
// //                 stroke="currentColor"
// //               >
// //                 <path
// //                   strokeLinecap="round"
// //                   strokeLinejoin="round"
// //                   strokeWidth={2}
// //                   d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
// //                 />
// //               </svg>
// //               View My Profile
// //             </Link>
// //           </div>

// //           {/* Become a Tutor Button */}
// //           <div className="mt-6">
// //             <button
// //               onClick={handleBecomeTutor}
// //               className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
// //                        text-white font-bold py-4 px-8 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300"
// //             >
// //               Become a Tutor →
// //             </button>
// //           </div>
// //         </div>

// //         {/* Action Buttons - Top Section */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
// //           <Link
// //             to="/student/purchased-kuppis"
// //             className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
// //                      text-white font-bold text-center py-6 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
// //           >
// //             <svg
// //               className="w-6 h-6"
// //               fill="none"
// //               viewBox="0 0 24 24"
// //               stroke="currentColor"
// //             >
// //               <path
// //                 strokeLinecap="round"
// //                 strokeLinejoin="round"
// //                 strokeWidth={2}
// //                 d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
// //               />
// //             </svg>
// //             View My Purchased Kuppis
// //           </Link>

// //           <Link
// //             to="/student/my-university-subjects"
// //             className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700
// //                      text-white font-bold text-center py-6 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
// //           >
// //             <svg
// //               className="w-6 h-6"
// //               fill="none"
// //               viewBox="0 0 24 24"
// //               stroke="currentColor"
// //             >
// //               <path
// //                 strokeLinecap="round"
// //                 strokeLinejoin="round"
// //                 strokeWidth={2}
// //                 d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
// //               />
// //             </svg>
// //             Browse Your University Kuppis
// //           </Link>
// //         </div>

// //         {/* Recommendations (Slider) */}
// //         <Recommendations />

// //         {/* Explore Other Universities */}
// //         <section className="mt-16">
// //           <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
// //             Explore Other Universities
// //           </h2>
// //           {universities.length === 0 ? (
// //             <p className="text-center text-gray-600 dark:text-gray-400 text-lg">
// //               No universities available yet.
// //             </p>
// //           ) : (
// //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// //               {universities.map((university) => (
// //                 <div
// //                   key={university.id}
// //                   className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl
// //                             hover:shadow-2xl hover:scale-[1.03] transition-all duration-300
// //                             border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
// //                 >
// //                   <div className="h-56 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
// //                     {university.imageUrl ? (
// //                       <img
// //                         src={university.imageUrl}
// //                         alt={university.name}
// //                         className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
// //                       />
// //                     ) : (
// //                       <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
// //                         <svg
// //                           className="w-20 h-20"
// //                           fill="none"
// //                           viewBox="0 0 24 24"
// //                           stroke="currentColor"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth={1.5}
// //                             d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
// //                           />
// //                         </svg>
// //                       </div>
// //                     )}
// //                   </div>
// //                   <div className="p-6">
// //                     <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
// //                       {university.name}
// //                     </h3>
// //                     <p className="text-gray-600 dark:text-gray-300 mb-6">
// //                       {university.location}
// //                     </p>
// //                     <Link
// //                       to={`/student/explore-university/${university.id}`}
// //                       className="block w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
// //                                 text-white text-center py-4 rounded-2xl font-bold shadow-md transition-all duration-300"
// //                     >
// //                       Explore →
// //                     </Link>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           )}
// //         </section>
// //       </div>

// //       {/* Tutor Application Modal */}
// //       {showTutorApplication && (
// //         <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
// //           <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-lg w-full p-10 relative">
// //             <button
// //               onClick={() => setShowTutorApplication(false)}
// //               className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
// //             >
// //               ✕
// //             </button>

// //             <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
// //               Apply to Become a Tutor
// //             </h3>

// //             {applicationSuccess ? (
// //               <div className="text-center py-10">
// //                 <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/30 mb-6">
// //                   <svg
// //                     className="h-12 w-12 text-green-600 dark:text-green-400"
// //                     fill="none"
// //                     viewBox="0 0 24 24"
// //                     stroke="currentColor"
// //                   >
// //                     <path
// //                       strokeLinecap="round"
// //                       strokeLinejoin="round"
// //                       strokeWidth="2"
// //                       d="M5 13l4 4L19 7"
// //                     />
// //                   </svg>
// //                 </div>
// //                 <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
// //                   Application Submitted!
// //                 </h4>
// //                 <p className="text-gray-600 dark:text-gray-400 text-lg">
// //                   Your application is pending approval. You'll be logged out
// //                   shortly.
// //                 </p>
// //               </div>
// //             ) : (
// //               <form onSubmit={handleTutorApplicationSubmit}>
// //                 <div className="mb-8">
// //                   <label
// //                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// //                     htmlFor="qualifications"
// //                   >
// //                     Qualifications
// //                   </label>
// //                   <textarea
// //                     id="qualifications"
// //                     name="qualifications"
// //                     rows="5"
// //                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// //                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// //                     placeholder="List your qualifications..."
// //                     value={tutorApplicationData.qualifications}
// //                     onChange={handleTutorApplicationChange}
// //                     required
// //                   />
// //                 </div>

// //                 <div className="mb-10">
// //                   <label
// //                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// //                     htmlFor="expertiseSubjects"
// //                   >
// //                     Expertise Subjects
// //                   </label>
// //                   <textarea
// //                     id="expertiseSubjects"
// //                     name="expertiseSubjects"
// //                     rows="5"
// //                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// //                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// //                     placeholder="Subjects you specialize in..."
// //                     value={tutorApplicationData.expertiseSubjects}
// //                     onChange={handleTutorApplicationChange}
// //                     required
// //                   />
// //                 </div>

// //                 {error && (
// //                   <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-5 mb-8 text-red-700 dark:text-red-300 rounded-2xl">
// //                     {error}
// //                   </div>
// //                 )}

// //                 <div className="flex justify-end gap-5">
// //                   <button
// //                     type="button"
// //                     onClick={() => setShowTutorApplication(false)}
// //                     className="px-8 py-4 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600
// //                              text-gray-800 dark:text-gray-200 rounded-2xl font-bold transition-colors text-lg"
// //                   >
// //                     Cancel
// //                   </button>
// //                   <button
// //                     type="submit"
// //                     disabled={applicationLoading}
// //                     className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
// //                              text-white rounded-2xl font-bold shadow-lg disabled:opacity-50 transition-all text-lg"
// //                   >
// //                     {applicationLoading
// //                       ? "Submitting..."
// //                       : "Submit Application"}
// //                   </button>
// //                 </div>
// //               </form>
// //             )}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default StudentDashboard;

// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";
// import studentService from "../services/studentService";
// import authService from "../services/authService";
// import LoadingSpinner from "../components/LoadingSpinner";
// import Recommendations from "../components/Recommendations";

// const StudentDashboard = () => {
//   const { user, logout } = useAuth();
//   const [dashboardData, setDashboardData] = useState(null);
//   const [universities, setUniversities] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [showTutorApplication, setShowTutorApplication] = useState(false);
//   const [tutorApplicationData, setTutorApplicationData] = useState({
//     qualifications: "",
//     expertiseSubjects: "",
//     certificates: [], // Array to store certificate files
//   });
//   const [applicationLoading, setApplicationLoading] = useState(false);
//   const [applicationSuccess, setApplicationSuccess] = useState(false);

//   useEffect(() => {
//     fetchDashboardData();
//     fetchUniversities();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       const data = await studentService.getStudentDashboard();
//       setDashboardData(data);
//     } catch (err) {
//       setError("Failed to fetch dashboard data. Please try again.");
//       console.error(err);
//     }
//   };

//   const fetchUniversities = async () => {
//     try {
//       const data = await studentService.getAllUniversities();
//       setUniversities(data);
//     } catch (err) {
//       console.error("Failed to fetch universities:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleBecomeTutor = () => setShowTutorApplication(true);

//   const handleTutorApplicationChange = (e) => {
//     const { name, value } = e.target;
//     setTutorApplicationData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleCertificateUpload = (e) => {
//     const files = Array.from(e.target.files);

//     // Check if total files will exceed 5
//     if (tutorApplicationData.certificates.length + files.length > 5) {
//       alert("You can only upload up to 5 certificates");
//       return;
//     }

//     // Create preview URLs for new files
//     const newCertificates = files.map((file) => ({
//       file,
//       preview: URL.createObjectURL(file),
//     }));

//     setTutorApplicationData((prev) => ({
//       ...prev,
//       certificates: [...prev.certificates, ...newCertificates],
//     }));
//   };

//   const handleRemoveCertificate = (index) => {
//     const updatedCertificates = tutorApplicationData.certificates.filter(
//       (_, i) => i !== index,
//     );
//     setTutorApplicationData((prev) => ({
//       ...prev,
//       certificates: updatedCertificates,
//     }));
//   };

//   const handleTutorApplicationSubmit = async (e) => {
//     e.preventDefault();
//     setApplicationLoading(true);
//     setError("");

//     try {
//       const formData = new FormData();

//       // Add qualifications and expertiseSubjects
//       formData.append("qualifications", tutorApplicationData.qualifications);
//       formData.append(
//         "expertiseSubjects",
//         tutorApplicationData.expertiseSubjects,
//       );

//       // Add certificates
//       tutorApplicationData.certificates.forEach((cert) => {
//         formData.append("certificates", cert.file);
//       });

//       await authService.upgradeToTutor(formData);
//       setApplicationSuccess(true);

//       setTimeout(() => {
//         logout();
//         window.location.href = "/login?message=tutor_application";
//       }, 3000);
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to submit application.");
//     } finally {
//       setApplicationLoading(false);
//     }
//   };

//   if (loading) return <LoadingSpinner />;
//   if (error)
//     return (
//       <div className="text-red-600 text-center py-10 font-medium">{error}</div>
//     );

//   return (
//     <div
//       className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
//                     dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
//     >
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
//         {/* Welcome Card */}
//         <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 mb-12 border border-gray-200/50 dark:border-gray-700/50">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//             <div>
//               <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
//                 Welcome back, {dashboardData?.studentName || "Student"}! ✨
//               </h1>
//               <p className="text-xl text-gray-700 dark:text-gray-300 mb-2">
//                 Your university:{" "}
//                 <span className="font-bold text-indigo-600 dark:text-indigo-400">
//                   {dashboardData?.university?.name || "Not set"}
//                 </span>
//               </p>
//               <p className="text-gray-600 dark:text-gray-400 text-lg">
//                 Discover amazing kuppis and level up your learning!
//               </p>
//             </div>

//             {/* Profile Button */}
//             <Link
//               to="/student/profile"
//               className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
//                        text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105
//                        transition-all duration-300 inline-flex items-center gap-2 whitespace-nowrap"
//             >
//               <svg
//                 className="w-5 h-5"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
//                 />
//               </svg>
//               View My Profile
//             </Link>
//           </div>

//           {/* Become a Tutor Button */}
//           <div className="mt-6">
//             <button
//               onClick={handleBecomeTutor}
//               className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
//                        text-white font-bold py-4 px-8 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300"
//             >
//               Become a Tutor →
//             </button>
//           </div>
//         </div>

//         {/* Action Buttons - Top Section */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
//           <Link
//             to="/student/purchased-kuppis"
//             className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
//                      text-white font-bold text-center py-6 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
//           >
//             <svg
//               className="w-6 h-6"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
//               />
//             </svg>
//             View My Purchased Kuppis
//           </Link>

//           <Link
//             to="/student/my-university-subjects"
//             className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700
//                      text-white font-bold text-center py-6 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
//           >
//             <svg
//               className="w-6 h-6"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
//               />
//             </svg>
//             Browse Your University Kuppis
//           </Link>
//         </div>

//         {/* Recommendations (Slider) */}
//         <Recommendations />

//         {/* Explore Other Universities */}
//         <section className="mt-16">
//           <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
//             Explore Other Universities
//           </h2>
//           {universities.length === 0 ? (
//             <p className="text-center text-gray-600 dark:text-gray-400 text-lg">
//               No universities available yet.
//             </p>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//               {universities.map((university) => (
//                 <div
//                   key={university.id}
//                   className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl
//                             hover:shadow-2xl hover:scale-[1.03] transition-all duration-300
//                             border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
//                 >
//                   <div className="h-56 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
//                     {university.imageUrl ? (
//                       <img
//                         src={university.imageUrl}
//                         alt={university.name}
//                         className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
//                       />
//                     ) : (
//                       <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
//                         <svg
//                           className="w-20 h-20"
//                           fill="none"
//                           viewBox="0 0 24 24"
//                           stroke="currentColor"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={1.5}
//                             d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
//                           />
//                         </svg>
//                       </div>
//                     )}
//                   </div>
//                   <div className="p-6">
//                     <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
//                       {university.name}
//                     </h3>
//                     <p className="text-gray-600 dark:text-gray-300 mb-6">
//                       {university.location}
//                     </p>
//                     <Link
//                       to={`/student/explore-university/${university.id}`}
//                       className="block w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
//                                 text-white text-center py-4 rounded-2xl font-bold shadow-md transition-all duration-300"
//                     >
//                       Explore →
//                     </Link>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </section>
//       </div>

//       {/* Tutor Application Modal */}
//       {showTutorApplication && (
//         <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//           <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-2xl w-full p-8 relative max-h-[90vh] overflow-y-auto">
//             <button
//               onClick={() => setShowTutorApplication(false)}
//               className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
//             >
//               ✕
//             </button>

//             <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
//               Apply to Become a Tutor
//             </h3>

//             {applicationSuccess ? (
//               <div className="text-center py-10">
//                 <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/30 mb-6">
//                   <svg
//                     className="h-12 w-12 text-green-600 dark:text-green-400"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M5 13l4 4L19 7"
//                     />
//                   </svg>
//                 </div>
//                 <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
//                   Application Submitted!
//                 </h4>
//                 <p className="text-gray-600 dark:text-gray-400 text-lg">
//                   Your application is pending approval. You'll be logged out
//                   shortly.
//                 </p>
//               </div>
//             ) : (
//               <form onSubmit={handleTutorApplicationSubmit}>
//                 {/* Qualifications */}
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 text-lg"
//                     htmlFor="qualifications"
//                   >
//                     Qualifications
//                   </label>
//                   <textarea
//                     id="qualifications"
//                     name="qualifications"
//                     rows="4"
//                     className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                     placeholder="List your qualifications..."
//                     value={tutorApplicationData.qualifications}
//                     onChange={handleTutorApplicationChange}
//                     required
//                   />
//                 </div>

//                 {/* Expertise Subjects */}
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 text-lg"
//                     htmlFor="expertiseSubjects"
//                   >
//                     Expertise Subjects
//                   </label>
//                   <textarea
//                     id="expertiseSubjects"
//                     name="expertiseSubjects"
//                     rows="4"
//                     className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                     placeholder="Subjects you specialize in..."
//                     value={tutorApplicationData.expertiseSubjects}
//                     onChange={handleTutorApplicationChange}
//                     required
//                   />
//                 </div>

//                 {/* Certificate Upload Section */}
//                 <div className="mb-6">
//                   <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 text-lg">
//                     Upload Certificates (Max 5 images)
//                   </label>

//                   {/* Upload Button */}
//                   <div className="flex items-center justify-center w-full">
//                     <label
//                       htmlFor="certificate-upload"
//                       className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl
//                                cursor-pointer transition-colors duration-300
//                                ${
//                                  tutorApplicationData.certificates.length >= 5
//                                    ? "border-gray-300 bg-gray-100 dark:border-gray-600 dark:bg-gray-700 cursor-not-allowed"
//                                    : "border-indigo-300 bg-indigo-50 dark:border-indigo-700 dark:bg-indigo-900/20 hover:bg-indigo-100 dark:hover:bg-indigo-900/30"
//                                }`}
//                     >
//                       <div className="flex flex-col items-center justify-center pt-5 pb-6">
//                         <svg
//                           className={`w-8 h-8 mb-3 ${tutorApplicationData.certificates.length >= 5 ? "text-gray-400" : "text-indigo-500"}`}
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
//                           />
//                         </svg>
//                         <p
//                           className={`text-sm ${tutorApplicationData.certificates.length >= 5 ? "text-gray-500" : "text-indigo-600 dark:text-indigo-400"}`}
//                         >
//                           <span className="font-semibold">Click to upload</span>{" "}
//                           or drag and drop
//                         </p>
//                         <p
//                           className={`text-xs ${tutorApplicationData.certificates.length >= 5 ? "text-gray-500" : "text-gray-500 dark:text-gray-400"}`}
//                         >
//                           PNG, JPG, JPEG (Max 5MB each)
//                         </p>
//                       </div>
//                       <input
//                         id="certificate-upload"
//                         type="file"
//                         multiple
//                         accept="image/*"
//                         className="hidden"
//                         onChange={handleCertificateUpload}
//                         disabled={tutorApplicationData.certificates.length >= 5}
//                       />
//                     </label>
//                   </div>

//                   {/* Certificate List with Previews */}
//                   {tutorApplicationData.certificates.length > 0 && (
//                     <div className="mt-4 space-y-3">
//                       <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
//                         Uploaded Certificates (
//                         {tutorApplicationData.certificates.length}/5)
//                       </p>
//                       <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
//                         {tutorApplicationData.certificates.map(
//                           (cert, index) => (
//                             <div key={index} className="relative group">
//                               <div className="aspect-square rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-600">
//                                 <img
//                                   src={cert.preview}
//                                   alt={`Certificate ${index + 1}`}
//                                   className="w-full h-full object-cover"
//                                 />
//                               </div>

//                               {/* Remove Button */}
//                               <button
//                                 type="button"
//                                 onClick={() => handleRemoveCertificate(index)}
//                                 className="absolute -top-2 -right-2 p-1.5 bg-red-500 text-white rounded-full
//                                        opacity-0 group-hover:opacity-100 transition-opacity duration-200
//                                        hover:bg-red-600 shadow-lg"
//                               >
//                                 <svg
//                                   className="w-4 h-4"
//                                   fill="none"
//                                   stroke="currentColor"
//                                   viewBox="0 0 24 24"
//                                 >
//                                   <path
//                                     strokeLinecap="round"
//                                     strokeLinejoin="round"
//                                     strokeWidth={2}
//                                     d="M6 18L18 6M6 6l12 12"
//                                   />
//                                 </svg>
//                               </button>

//                               {/* File name tooltip */}
//                               <div className="absolute inset-x-0 bottom-0 bg-black bg-opacity-75 text-white text-xs p-1 truncate rounded-b-lg opacity-0 group-hover:opacity-100 transition-opacity">
//                                 {cert.file.name}
//                               </div>
//                             </div>
//                           ),
//                         )}
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 {error && (
//                   <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-4 mb-6 text-red-700 dark:text-red-300 rounded-xl">
//                     {error}
//                   </div>
//                 )}

//                 <div className="flex justify-end gap-4">
//                   <button
//                     type="button"
//                     onClick={() => setShowTutorApplication(false)}
//                     className="px-6 py-3 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600
//                              text-gray-800 dark:text-gray-200 rounded-xl font-bold transition-colors"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     disabled={applicationLoading}
//                     className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
//                              text-white rounded-xl font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed
//                              transition-all duration-300"
//                   >
//                     {applicationLoading
//                       ? "Submitting..."
//                       : "Submit Application"}
//                   </button>
//                 </div>
//               </form>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default StudentDashboard;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import studentService from "../services/studentService";
import authService from "../services/authService";
import LoadingSpinner from "../components/LoadingSpinner";
import Recommendations from "../components/Recommendations";

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showTutorApplication, setShowTutorApplication] = useState(false);
  const [tutorApplicationData, setTutorApplicationData] = useState({
    qualifications: "",
    expertiseSubjects: "",
    certificates: [], // Array to store certificate files
  });
  const [applicationLoading, setApplicationLoading] = useState(false);
  const [applicationSuccess, setApplicationSuccess] = useState(false);

  useEffect(() => {
    fetchDashboardData();
    fetchUniversities();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const data = await studentService.getStudentDashboard();
      setDashboardData(data);
    } catch (err) {
      setError("Failed to fetch dashboard data. Please try again.");
      console.error(err);
    }
  };

  const fetchUniversities = async () => {
    try {
      const data = await studentService.getAllUniversities();
      setUniversities(data);
    } catch (err) {
      console.error("Failed to fetch universities:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleBecomeTutor = () => setShowTutorApplication(true);

  const handleTutorApplicationChange = (e) => {
    const { name, value } = e.target;
    setTutorApplicationData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCertificateUpload = (e) => {
    const files = Array.from(e.target.files);

    // Check if total files will exceed 5
    if (tutorApplicationData.certificates.length + files.length > 5) {
      alert("You can only upload up to 5 certificates");
      return;
    }

    // Create preview URLs for new files
    const newCertificates = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setTutorApplicationData((prev) => ({
      ...prev,
      certificates: [...prev.certificates, ...newCertificates],
    }));
  };

  const handleRemoveCertificate = (index) => {
    const updatedCertificates = tutorApplicationData.certificates.filter(
      (_, i) => i !== index,
    );
    setTutorApplicationData((prev) => ({
      ...prev,
      certificates: updatedCertificates,
    }));
  };

  const handleTutorApplicationSubmit = async (e) => {
    e.preventDefault();
    setApplicationLoading(true);
    setError("");

    try {
      const formData = new FormData();

      // Add qualifications and expertiseSubjects
      formData.append("qualifications", tutorApplicationData.qualifications);
      formData.append(
        "expertiseSubjects",
        tutorApplicationData.expertiseSubjects,
      );

      // Add certificates
      tutorApplicationData.certificates.forEach((cert) => {
        formData.append("certificates", cert.file);
      });

      await authService.upgradeToTutor(formData);
      setApplicationSuccess(true);

      setTimeout(() => {
        logout();
        window.location.href = "/login?message=tutor_application";
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit application.");
    } finally {
      setApplicationLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error)
    return (
      <div className="text-red-600 text-center py-10 font-medium">{error}</div>
    );

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 
                    dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-12"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 max-w-7xl">
        {/* Welcome Card */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-xl rounded-2xl p-6 mb-8 border border-gray-200/50 dark:border-gray-700/50">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Welcome back, {dashboardData?.studentName || "Student"}! ✨
              </h1>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-1">
                Your university:{" "}
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                  {dashboardData?.university?.name || "Not set"}
                </span>
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Discover amazing kuppis and level up your learning!
              </p>
            </div>

            {/* Profile Button */}
            <Link
              to="/student/profile"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                       text-white font-semibold py-2.5 px-5 rounded-xl shadow-md transform hover:scale-105 
                       transition-all duration-300 inline-flex items-center gap-2 whitespace-nowrap text-sm"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              View Profile
            </Link>
          </div>

          {/* Become a Tutor Button */}
          <div className="mt-4">
            <button
              onClick={handleBecomeTutor}
              className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 
                       text-white font-semibold py-3 px-6 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300 text-sm"
            >
              Become a Tutor →
            </button>
          </div>
        </div>

        {/* Action Buttons - Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Link
            to="/student/purchased-kuppis"
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                     text-white font-semibold text-center py-4 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 text-sm"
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
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            View My Purchased Kuppis
          </Link>

          <Link
            to="/student/my-university-subjects"
            className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 
                     text-white font-semibold text-center py-4 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 text-sm"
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
            Browse Your University Kuppis
          </Link>
        </div>

        {/* Recommendations (Slider) */}
        <Recommendations />

        {/* Explore Other Universities */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Explore Other Universities
          </h2>
          {universities.length === 0 ? (
            <p className="text-center text-gray-600 dark:text-gray-400">
              No universities available yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {universities.map((university) => (
                <div
                  key={university.id}
                  className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-lg 
                            hover:shadow-xl hover:scale-[1.02] transition-all duration-300 
                            border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
                >
                  <div className="h-40 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
                    {university.imageUrl ? (
                      <img
                        src={university.imageUrl}
                        alt={university.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
                        <svg
                          className="w-12 h-12"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {university.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                      {university.location}
                    </p>
                    <Link
                      to={`/student/explore-university/${university.id}`}
                      className="block w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 
                                text-white text-center py-2.5 rounded-xl font-semibold shadow-md transition-all duration-300 text-sm"
                    >
                      Explore →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Tutor Application Modal */}
      {showTutorApplication && (
        <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowTutorApplication(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-xl"
            >
              ✕
            </button>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              Apply to Become a Tutor
            </h3>

            {applicationSuccess ? (
              <div className="text-center py-8">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 dark:bg-green-900/30 mb-4">
                  <svg
                    className="h-10 w-10 text-green-600 dark:text-green-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Application Submitted!
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Your application is pending approval. You'll be logged out
                  shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleTutorApplicationSubmit}>
                {/* Qualifications */}
                <div className="mb-4">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-2"
                    htmlFor="qualifications"
                  >
                    Qualifications
                  </label>
                  <textarea
                    id="qualifications"
                    name="qualifications"
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                    placeholder="List your qualifications..."
                    value={tutorApplicationData.qualifications}
                    onChange={handleTutorApplicationChange}
                    required
                  />
                </div>

                {/* Expertise Subjects */}
                <div className="mb-4">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-2"
                    htmlFor="expertiseSubjects"
                  >
                    Expertise Subjects
                  </label>
                  <textarea
                    id="expertiseSubjects"
                    name="expertiseSubjects"
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                    placeholder="Subjects you specialize in..."
                    value={tutorApplicationData.expertiseSubjects}
                    onChange={handleTutorApplicationChange}
                    required
                  />
                </div>

                {/* Certificate Upload Section */}
                <div className="mb-4">
                  <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                    Upload Certificates (Max 5 images)
                  </label>

                  {/* Upload Button */}
                  <div className="flex items-center justify-center w-full">
                    <label
                      htmlFor="certificate-upload"
                      className={`flex flex-col items-center justify-center w-full h-28 border-2 border-dashed rounded-lg 
                               cursor-pointer transition-colors duration-300
                               ${
                                 tutorApplicationData.certificates.length >= 5
                                   ? "border-gray-300 bg-gray-100 dark:border-gray-600 dark:bg-gray-700 cursor-not-allowed"
                                   : "border-indigo-300 bg-indigo-50 dark:border-indigo-700 dark:bg-indigo-900/20 hover:bg-indigo-100 dark:hover:bg-indigo-900/30"
                               }`}
                    >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <svg
                          className={`w-6 h-6 mb-2 ${tutorApplicationData.certificates.length >= 5 ? "text-gray-400" : "text-indigo-500"}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                          />
                        </svg>
                        <p
                          className={`text-xs ${tutorApplicationData.certificates.length >= 5 ? "text-gray-500" : "text-indigo-600 dark:text-indigo-400"}`}
                        >
                          <span className="font-semibold">Click to upload</span>{" "}
                          or drag and drop
                        </p>
                        <p
                          className={`text-xs ${tutorApplicationData.certificates.length >= 5 ? "text-gray-500" : "text-gray-500 dark:text-gray-400"}`}
                        >
                          PNG, JPG, JPEG (Max 5MB each)
                        </p>
                      </div>
                      <input
                        id="certificate-upload"
                        type="file"
                        multiple
                        accept="image/*"
                        className="hidden"
                        onChange={handleCertificateUpload}
                        disabled={tutorApplicationData.certificates.length >= 5}
                      />
                    </label>
                  </div>

                  {/* Certificate List with Previews */}
                  {tutorApplicationData.certificates.length > 0 && (
                    <div className="mt-3 space-y-2">
                      <p className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        Uploaded Certificates (
                        {tutorApplicationData.certificates.length}/5)
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {tutorApplicationData.certificates.map(
                          (cert, index) => (
                            <div key={index} className="relative group">
                              <div className="aspect-square rounded-md overflow-hidden bg-gray-200 dark:bg-gray-600">
                                <img
                                  src={cert.preview}
                                  alt={`Certificate ${index + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              </div>

                              {/* Remove Button */}
                              <button
                                type="button"
                                onClick={() => handleRemoveCertificate(index)}
                                className="absolute -top-1 -right-1 p-1 bg-red-500 text-white rounded-full 
                                       opacity-0 group-hover:opacity-100 transition-opacity duration-200
                                       hover:bg-red-600 shadow-md"
                              >
                                <svg
                                  className="w-3 h-3"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                  />
                                </svg>
                              </button>

                              {/* File name tooltip */}
                              <div className="absolute inset-x-0 bottom-0 bg-black bg-opacity-75 text-white text-xs p-0.5 truncate rounded-b-md opacity-0 group-hover:opacity-100 transition-opacity">
                                {cert.file.name}
                              </div>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {error && (
                  <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-3 mb-4 text-red-700 dark:text-red-300 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowTutorApplication(false)}
                    className="px-4 py-2 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 
                             text-gray-800 dark:text-gray-200 rounded-lg font-semibold transition-colors text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={applicationLoading}
                    className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                             text-white rounded-lg font-semibold shadow-md disabled:opacity-50 disabled:cursor-not-allowed
                             transition-all duration-300 text-sm"
                  >
                    {applicationLoading
                      ? "Submitting..."
                      : "Submit Application"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
