// // // // // // // src/pages/StudentDashboard.jsx (updated)
// // // // // // import React, { useState, useEffect } from "react";
// // // // // // import { Link } from "react-router-dom";
// // // // // // import { useAuth } from "../utils/AuthContext";
// // // // // // import studentService from "../services/studentService";
// // // // // // import LoadingSpinner from "../components/LoadingSpinner";

// // // // // // const StudentDashboard = () => {
// // // // // //   const { user } = useAuth();
// // // // // //   const [dashboardData, setDashboardData] = useState(null);
// // // // // //   const [purchasedKuppis, setPurchasedKuppis] = useState([]);
// // // // // //   const [universities, setUniversities] = useState([]);
// // // // // //   const [loading, setLoading] = useState(true);
// // // // // //   const [error, setError] = useState("");

// // // // // //   useEffect(() => {
// // // // // //     fetchDashboardData();
// // // // // //     fetchUniversities();
// // // // // //     fetchPurchasedKuppis();
// // // // // //   }, []);

// // // // // //   const fetchDashboardData = async () => {
// // // // // //     try {
// // // // // //       const data = await studentService.getStudentDashboard();
// // // // // //       setDashboardData(data);
// // // // // //     } catch (err) {
// // // // // //       setError("Failed to fetch dashboard data. Please try again.");
// // // // // //       console.error(err);
// // // // // //     }
// // // // // //   };

// // // // // //   const fetchUniversities = async () => {
// // // // // //     try {
// // // // // //       const data = await studentService.getAllUniversities();
// // // // // //       setUniversities(data);
// // // // // //     } catch (err) {
// // // // // //       console.error("Failed to fetch universities:", err);
// // // // // //     }
// // // // // //   };

// // // // // //   const fetchPurchasedKuppis = async () => {
// // // // // //     try {
// // // // // //       const data = await studentService.getPurchasedKuppis();
// // // // // //       setPurchasedKuppis(data);
// // // // // //     } catch (err) {
// // // // // //       console.error("Failed to fetch purchased kuppis:", err);
// // // // // //     } finally {
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   if (loading) return <LoadingSpinner />;
// // // // // //   if (error)
// // // // // //     return <div className="text-red-600 text-center py-10">{error}</div>;

// // // // // //   return (
// // // // // //     <div className="container mx-auto px-4 py-8">
// // // // // //       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
// // // // // //         <h1 className="text-3xl font-bold text-gray-800 mb-4">
// // // // // //           Welcome to SLuni.lk, {dashboardData?.studentName || "Student"}!
// // // // // //         </h1>
// // // // // //         <p className="text-lg text-gray-700">
// // // // // //           This is your registered university:{" "}
// // // // // //           <span className="font-semibold">
// // // // // //             {dashboardData?.university?.name}
// // // // // //           </span>
// // // // // //         </p>
// // // // // //         <p className="text-gray-700">
// // // // // //           Purchase more kuppis from your university related courses.
// // // // // //         </p>
// // // // // //       </div>

// // // // // //       {/* Purchased Kuppis Section */}
// // // // // //       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
// // // // // //         <h2 className="text-xl font-bold text-gray-800 mb-4">
// // // // // //           Your Purchased Kuppis
// // // // // //         </h2>
// // // // // //         {purchasedKuppis.length === 0 ? (
// // // // // //           <p className="text-gray-600">You haven't purchased any kuppis yet.</p>
// // // // // //         ) : (
// // // // // //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // // // // //             {purchasedKuppis.map((kuppi) => (
// // // // // //               <div
// // // // // //                 key={kuppi.id}
// // // // // //                 className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
// // // // // //               >
// // // // // //                 <h3 className="font-semibold text-gray-800 mb-2">
// // // // // //                   {kuppi.title}
// // // // // //                 </h3>
// // // // // //                 <p className="text-sm text-gray-600 mb-1">
// // // // // //                   Tutor: {kuppi.tutorFullName}
// // // // // //                 </p>
// // // // // //                 <p className="text-sm text-gray-600 mb-3">
// // // // // //                   Subject: {kuppi.subjectName}
// // // // // //                 </p>
// // // // // //                 <div className="flex justify-between">
// // // // // //                   <Link
// // // // // //                     to={`/student/kuppi/${kuppi.id}`}
// // // // // //                     className="text-blue-600 hover:underline text-sm"
// // // // // //                   >
// // // // // //                     View Details
// // // // // //                   </Link>
// // // // // //                   <Link
// // // // // //                     to={`/student/purchased-kuppi/${kuppi.id}/questions`}
// // // // // //                     className="text-purple-600 hover:underline text-sm"
// // // // // //                   >
// // // // // //                     Ask Question
// // // // // //                   </Link>
// // // // // //                 </div>
// // // // // //               </div>
// // // // // //             ))}
// // // // // //           </div>
// // // // // //         )}
// // // // // //       </div>

// // // // // //       <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
// // // // // //         <h2 className="text-xl font-bold text-blue-800 mb-4">
// // // // // //           Your University Kuppis
// // // // // //         </h2>
// // // // // //         <p className="text-blue-700 mb-4">
// // // // // //           Browse kuppis from your university for your academic year
// // // // // //         </p>
// // // // // //         <Link
// // // // // //           to="/student/my-university-subjects"
// // // // // //           className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
// // // // // //         >
// // // // // //           Browse Your University Kuppis
// // // // // //         </Link>
// // // // // //       </div>

// // // // // //       <div className="bg-white shadow-lg rounded-xl p-6">
// // // // // //         <h2 className="text-xl font-bold text-gray-800 mb-6">
// // // // // //           Explore Other Universities
// // // // // //         </h2>
// // // // // //         {universities.length === 0 ? (
// // // // // //           <p className="text-gray-600">No universities available.</p>
// // // // // //         ) : (
// // // // // //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // // // // //             {universities.map((university) => (
// // // // // //               <div
// // // // // //                 key={university.id}
// // // // // //                 className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
// // // // // //               >
// // // // // //                 <h3 className="font-semibold text-gray-800 mb-2">
// // // // // //                   {university.name}
// // // // // //                 </h3>
// // // // // //                 <p className="text-sm text-gray-600 mb-3">
// // // // // //                   {university.location}
// // // // // //                 </p>
// // // // // //                 <Link
// // // // // //                   to={`/student/explore-university/${university.id}`}
// // // // // //                   className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
// // // // // //                 >
// // // // // //                   Explore
// // // // // //                 </Link>
// // // // // //               </div>
// // // // // //             ))}
// // // // // //           </div>
// // // // // //         )}
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default StudentDashboard;

// // // // // // src/pages/StudentDashboard.jsx (updated)
// // // // // import React, { useState, useEffect } from "react";
// // // // // import { Link } from "react-router-dom";
// // // // // import { useAuth } from "../utils/AuthContext";
// // // // // import studentService from "../services/studentService";
// // // // // import authService from "../services/authService";
// // // // // import LoadingSpinner from "../components/LoadingSpinner";

// // // // // const StudentDashboard = () => {
// // // // //   const { user, logout } = useAuth();
// // // // //   const [dashboardData, setDashboardData] = useState(null);
// // // // //   const [purchasedKuppis, setPurchasedKuppis] = useState([]);
// // // // //   const [universities, setUniversities] = useState([]);
// // // // //   const [loading, setLoading] = useState(true);
// // // // //   const [error, setError] = useState("");
// // // // //   const [showTutorApplication, setShowTutorApplication] = useState(false);
// // // // //   const [tutorApplicationData, setTutorApplicationData] = useState({
// // // // //     qualifications: "",
// // // // //     expertiseSubjects: "",
// // // // //   });
// // // // //   const [applicationLoading, setApplicationLoading] = useState(false);
// // // // //   const [applicationSuccess, setApplicationSuccess] = useState(false);

// // // // //   useEffect(() => {
// // // // //     fetchDashboardData();
// // // // //     fetchUniversities();
// // // // //     fetchPurchasedKuppis();
// // // // //   }, []);

// // // // //   const fetchDashboardData = async () => {
// // // // //     try {
// // // // //       const data = await studentService.getStudentDashboard();
// // // // //       setDashboardData(data);
// // // // //     } catch (err) {
// // // // //       setError("Failed to fetch dashboard data. Please try again.");
// // // // //       console.error(err);
// // // // //     }
// // // // //   };

// // // // //   const fetchUniversities = async () => {
// // // // //     try {
// // // // //       const data = await studentService.getAllUniversities();
// // // // //       setUniversities(data);
// // // // //     } catch (err) {
// // // // //       console.error("Failed to fetch universities:", err);
// // // // //     }
// // // // //   };

// // // // //   const fetchPurchasedKuppis = async () => {
// // // // //     try {
// // // // //       const data = await studentService.getPurchasedKuppis();
// // // // //       setPurchasedKuppis(data);
// // // // //     } catch (err) {
// // // // //       console.error("Failed to fetch purchased kuppis:", err);
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   const handleBecomeTutor = () => {
// // // // //     setShowTutorApplication(true);
// // // // //   };

// // // // //   const handleTutorApplicationChange = (e) => {
// // // // //     const { name, value } = e.target;
// // // // //     setTutorApplicationData((prev) => ({
// // // // //       ...prev,
// // // // //       [name]: value,
// // // // //     }));
// // // // //   };

// // // // //   const handleTutorApplicationSubmit = async (e) => {
// // // // //     e.preventDefault();
// // // // //     setApplicationLoading(true);
// // // // //     setError("");

// // // // //     try {
// // // // //       await authService.upgradeToTutor(tutorApplicationData);
// // // // //       setApplicationSuccess(true);
// // // // //       setTimeout(() => {
// // // // //         logout();
// // // // //         window.location.href = "/login?message=tutor_application";
// // // // //       }, 3000);
// // // // //     } catch (err) {
// // // // //       setError(
// // // // //         err.response?.data?.message ||
// // // // //           "Failed to submit application. Please try again."
// // // // //       );
// // // // //     } finally {
// // // // //       setApplicationLoading(false);
// // // // //     }
// // // // //   };

// // // // //   if (loading) return <LoadingSpinner />;
// // // // //   if (error)
// // // // //     return <div className="text-red-600 text-center py-10">{error}</div>;

// // // // //   return (
// // // // //     <div className="container mx-auto px-4 py-8">
// // // // //       {/* Tutor Application Modal */}
// // // // //       {showTutorApplication && (
// // // // //         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
// // // // //           <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
// // // // //             <h3 className="text-lg font-bold text-gray-900 mb-4">
// // // // //               Apply to Become a Tutor
// // // // //             </h3>

// // // // //             {applicationSuccess ? (
// // // // //               <div className="text-center">
// // // // //                 <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
// // // // //                   <svg
// // // // //                     className="h-6 w-6 text-green-600"
// // // // //                     fill="none"
// // // // //                     viewBox="0 0 24 24"
// // // // //                     stroke="currentColor"
// // // // //                   >
// // // // //                     <path
// // // // //                       strokeLinecap="round"
// // // // //                       strokeLinejoin="round"
// // // // //                       strokeWidth="2"
// // // // //                       d="M5 13l4 4L19 7"
// // // // //                     ></path>
// // // // //                   </svg>
// // // // //                 </div>
// // // // //                 <h3 className="text-lg leading-6 font-medium text-gray-900 mb-2">
// // // // //                   Application Submitted!
// // // // //                 </h3>
// // // // //                 <p className="text-sm text-gray-500 mb-4">
// // // // //                   Your application has been submitted and is pending approval.
// // // // //                   You will be logged out and redirected to login.
// // // // //                 </p>
// // // // //               </div>
// // // // //             ) : (
// // // // //               <form onSubmit={handleTutorApplicationSubmit}>
// // // // //                 <div className="mb-4">
// // // // //                   <label
// // // // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // // // //                     htmlFor="qualifications"
// // // // //                   >
// // // // //                     Qualifications
// // // // //                   </label>
// // // // //                   <textarea
// // // // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // // //                     id="qualifications"
// // // // //                     name="qualifications"
// // // // //                     rows="3"
// // // // //                     placeholder="Your qualifications"
// // // // //                     value={tutorApplicationData.qualifications}
// // // // //                     onChange={handleTutorApplicationChange}
// // // // //                     required
// // // // //                   />
// // // // //                 </div>
// // // // //                 <div className="mb-4">
// // // // //                   <label
// // // // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // // // //                     htmlFor="expertiseSubjects"
// // // // //                   >
// // // // //                     Expertise Subjects
// // // // //                   </label>
// // // // //                   <textarea
// // // // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // // //                     id="expertiseSubjects"
// // // // //                     name="expertiseSubjects"
// // // // //                     rows="3"
// // // // //                     placeholder="Subjects you specialize in"
// // // // //                     value={tutorApplicationData.expertiseSubjects}
// // // // //                     onChange={handleTutorApplicationChange}
// // // // //                     required
// // // // //                   />
// // // // //                 </div>
// // // // //                 {error && (
// // // // //                   <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm mb-4">
// // // // //                     {error}
// // // // //                   </div>
// // // // //                 )}
// // // // //                 <div className="flex justify-end">
// // // // //                   <button
// // // // //                     type="button"
// // // // //                     className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
// // // // //                     onClick={() => setShowTutorApplication(false)}
// // // // //                   >
// // // // //                     Cancel
// // // // //                   </button>
// // // // //                   <button
// // // // //                     type="submit"
// // // // //                     className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
// // // // //                     disabled={applicationLoading}
// // // // //                   >
// // // // //                     {applicationLoading
// // // // //                       ? "Submitting..."
// // // // //                       : "Submit Application"}
// // // // //                   </button>
// // // // //                 </div>
// // // // //               </form>
// // // // //             )}
// // // // //           </div>
// // // // //         </div>
// // // // //       )}

// // // // //       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
// // // // //         <h1 className="text-3xl font-bold text-gray-800 mb-4">
// // // // //           Welcome to SLuni.lk, {dashboardData?.studentName || "Student"}!
// // // // //         </h1>
// // // // //         <p className="text-lg text-gray-700">
// // // // //           This is your registered university:{" "}
// // // // //           <span className="font-semibold">
// // // // //             {dashboardData?.university?.name}
// // // // //           </span>
// // // // //         </p>
// // // // //         <p className="text-gray-700">
// // // // //           Purchase more kuppis from your university related courses.
// // // // //         </p>

// // // // //         {/* Become a Tutor Button */}
// // // // //         <div className="mt-6">
// // // // //           <button
// // // // //             onClick={handleBecomeTutor}
// // // // //             className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg"
// // // // //           >
// // // // //             Become a Tutor
// // // // //           </button>
// // // // //         </div>
// // // // //       </div>

// // // // //       {/* Purchased Kuppis Section */}
// // // // //       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
// // // // //         <h2 className="text-xl font-bold text-gray-800 mb-4">
// // // // //           Your Purchased Kuppis
// // // // //         </h2>
// // // // //         {purchasedKuppis.length === 0 ? (
// // // // //           <p className="text-gray-600">You haven't purchased any kuppis yet.</p>
// // // // //         ) : (
// // // // //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // // // //             {purchasedKuppis.map((kuppi) => (
// // // // //               <div
// // // // //                 key={kuppi.id}
// // // // //                 className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
// // // // //               >
// // // // //                 <h3 className="font-semibold text-gray-800 mb-2">
// // // // //                   {kuppi.title}
// // // // //                 </h3>
// // // // //                 <p className="text-sm text-gray-600 mb-1">
// // // // //                   Tutor: {kuppi.tutorFullName}
// // // // //                 </p>
// // // // //                 <p className="text-sm text-gray-600 mb-3">
// // // // //                   Subject: {kuppi.subjectName}
// // // // //                 </p>
// // // // //                 <div className="flex justify-between">
// // // // //                   <Link
// // // // //                     to={`/student/kuppi/${kuppi.id}`}
// // // // //                     className="text-blue-600 hover:underline text-sm"
// // // // //                   >
// // // // //                     View Details
// // // // //                   </Link>
// // // // //                   <Link
// // // // //                     to={`/student/purchased-kuppi/${kuppi.id}/questions`}
// // // // //                     className="text-purple-600 hover:underline text-sm"
// // // // //                   >
// // // // //                     Ask Question
// // // // //                   </Link>
// // // // //                 </div>
// // // // //               </div>
// // // // //             ))}
// // // // //           </div>
// // // // //         )}
// // // // //       </div>

// // // // //       <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
// // // // //         <h2 className="text-xl font-bold text-blue-800 mb-4">
// // // // //           Your University Kuppis
// // // // //         </h2>
// // // // //         <p className="text-blue-700 mb-4">
// // // // //           Browse kuppis from your university for your academic year
// // // // //         </p>
// // // // //         <Link
// // // // //           to="/student/my-university-subjects"
// // // // //           className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
// // // // //         >
// // // // //           Browse Your University Kuppis
// // // // //         </Link>
// // // // //       </div>

// // // // //       <div className="bg-white shadow-lg rounded-xl p-6">
// // // // //         <h2 className="text-xl font-bold text-gray-800 mb-6">
// // // // //           Explore Other Universities
// // // // //         </h2>
// // // // //         {universities.length === 0 ? (
// // // // //           <p className="text-gray-600">No universities available.</p>
// // // // //         ) : (
// // // // //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // // // //             {universities.map((university) => (
// // // // //               <div
// // // // //                 key={university.id}
// // // // //                 className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
// // // // //               >
// // // // //                 <h3 className="font-semibold text-gray-800 mb-2">
// // // // //                   {university.name}
// // // // //                 </h3>
// // // // //                 <p className="text-sm text-gray-600 mb-3">
// // // // //                   {university.location}
// // // // //                 </p>
// // // // //                 <Link
// // // // //                   to={`/student/explore-university/${university.id}`}
// // // // //                   className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
// // // // //                 >
// // // // //                   Explore
// // // // //                 </Link>
// // // // //               </div>
// // // // //             ))}
// // // // //           </div>
// // // // //         )}
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default StudentDashboard;

// // // // // src/pages/StudentDashboard.jsx (updated)
// // // // import React, { useState, useEffect } from "react";
// // // // import { Link } from "react-router-dom";
// // // // import { useAuth } from "../utils/AuthContext";
// // // // import studentService from "../services/studentService";
// // // // import authService from "../services/authService";
// // // // import LoadingSpinner from "../components/LoadingSpinner";
// // // // import Recommendations from "../components/Recommendations"; // Add this import

// // // // const StudentDashboard = () => {
// // // //   const { user, logout } = useAuth();
// // // //   const [dashboardData, setDashboardData] = useState(null);
// // // //   const [purchasedKuppis, setPurchasedKuppis] = useState([]);
// // // //   const [universities, setUniversities] = useState([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [error, setError] = useState("");
// // // //   const [showTutorApplication, setShowTutorApplication] = useState(false);
// // // //   const [tutorApplicationData, setTutorApplicationData] = useState({
// // // //     qualifications: "",
// // // //     expertiseSubjects: "",
// // // //   });
// // // //   const [applicationLoading, setApplicationLoading] = useState(false);
// // // //   const [applicationSuccess, setApplicationSuccess] = useState(false);

// // // //   useEffect(() => {
// // // //     fetchDashboardData();
// // // //     fetchUniversities();
// // // //     fetchPurchasedKuppis();
// // // //   }, []);

// // // //   const fetchDashboardData = async () => {
// // // //     try {
// // // //       const data = await studentService.getStudentDashboard();
// // // //       setDashboardData(data);
// // // //     } catch (err) {
// // // //       setError("Failed to fetch dashboard data. Please try again.");
// // // //       console.error(err);
// // // //     }
// // // //   };

// // // //   const fetchUniversities = async () => {
// // // //     try {
// // // //       const data = await studentService.getAllUniversities();
// // // //       setUniversities(data);
// // // //     } catch (err) {
// // // //       console.error("Failed to fetch universities:", err);
// // // //     }
// // // //   };

// // // //   const fetchPurchasedKuppis = async () => {
// // // //     try {
// // // //       const data = await studentService.getPurchasedKuppis();
// // // //       setPurchasedKuppis(data);
// // // //     } catch (err) {
// // // //       console.error("Failed to fetch purchased kuppis:", err);
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   const handleBecomeTutor = () => {
// // // //     setShowTutorApplication(true);
// // // //   };

// // // //   const handleTutorApplicationChange = (e) => {
// // // //     const { name, value } = e.target;
// // // //     setTutorApplicationData((prev) => ({
// // // //       ...prev,
// // // //       [name]: value,
// // // //     }));
// // // //   };

// // // //   const handleTutorApplicationSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     setApplicationLoading(true);
// // // //     setError("");
// // // //     try {
// // // //       await authService.upgradeToTutor(tutorApplicationData);
// // // //       setApplicationSuccess(true);
// // // //       setTimeout(() => {
// // // //         logout();
// // // //         window.location.href = "/login?message=tutor_application";
// // // //       }, 3000);
// // // //     } catch (err) {
// // // //       setError(
// // // //         err.response?.data?.message ||
// // // //           "Failed to submit application. Please try again.",
// // // //       );
// // // //     } finally {
// // // //       setApplicationLoading(false);
// // // //     }
// // // //   };

// // // //   if (loading) return <LoadingSpinner />;
// // // //   if (error)
// // // //     return <div className="text-red-600 text-center py-10">{error}</div>;

// // // //   return (
// // // //     <div className="container mx-auto px-4 py-8">
// // // //       {/* Tutor Application Modal */}
// // // //       {showTutorApplication && (
// // // //         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
// // // //           <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
// // // //             <h3 className="text-lg font-bold text-gray-900 mb-4">
// // // //               Apply to Become a Tutor
// // // //             </h3>
// // // //             {applicationSuccess ? (
// // // //               <div className="text-center">
// // // //                 <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
// // // //                   <svg
// // // //                     className="h-6 w-6 text-green-600"
// // // //                     fill="none"
// // // //                     viewBox="0 0 24 24"
// // // //                     stroke="currentColor"
// // // //                   >
// // // //                     <path
// // // //                       strokeLinecap="round"
// // // //                       strokeLinejoin="round"
// // // //                       strokeWidth="2"
// // // //                       d="M5 13l4 4L19 7"
// // // //                     ></path>
// // // //                   </svg>
// // // //                 </div>
// // // //                 <h3 className="text-lg leading-6 font-medium text-gray-900 mb-2">
// // // //                   Application Submitted!
// // // //                 </h3>
// // // //                 <p className="text-sm text-gray-500 mb-4">
// // // //                   Your application has been submitted and is pending approval.
// // // //                   You will be logged out and redirected to login.
// // // //                 </p>
// // // //               </div>
// // // //             ) : (
// // // //               <form onSubmit={handleTutorApplicationSubmit}>
// // // //                 <div className="mb-4">
// // // //                   <label
// // // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // // //                     htmlFor="qualifications"
// // // //                   >
// // // //                     Qualifications
// // // //                   </label>
// // // //                   <textarea
// // // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // //                     id="qualifications"
// // // //                     name="qualifications"
// // // //                     rows="3"
// // // //                     placeholder="Your qualifications"
// // // //                     value={tutorApplicationData.qualifications}
// // // //                     onChange={handleTutorApplicationChange}
// // // //                     required
// // // //                   />
// // // //                 </div>
// // // //                 <div className="mb-4">
// // // //                   <label
// // // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // // //                     htmlFor="expertiseSubjects"
// // // //                   >
// // // //                     Expertise Subjects
// // // //                   </label>
// // // //                   <textarea
// // // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // //                     id="expertiseSubjects"
// // // //                     name="expertiseSubjects"
// // // //                     rows="3"
// // // //                     placeholder="Subjects you specialize in"
// // // //                     value={tutorApplicationData.expertiseSubjects}
// // // //                     onChange={handleTutorApplicationChange}
// // // //                     required
// // // //                   />
// // // //                 </div>
// // // //                 {error && (
// // // //                   <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm mb-4">
// // // //                     {error}
// // // //                   </div>
// // // //                 )}
// // // //                 <div className="flex justify-end">
// // // //                   <button
// // // //                     type="button"
// // // //                     className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
// // // //                     onClick={() => setShowTutorApplication(false)}
// // // //                   >
// // // //                     Cancel
// // // //                   </button>
// // // //                   <button
// // // //                     type="submit"
// // // //                     className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
// // // //                     disabled={applicationLoading}
// // // //                   >
// // // //                     {applicationLoading
// // // //                       ? "Submitting..."
// // // //                       : "Submit Application"}
// // // //                   </button>
// // // //                 </div>
// // // //               </form>
// // // //             )}
// // // //           </div>
// // // //         </div>
// // // //       )}

// // // //       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
// // // //         <h1 className="text-3xl font-bold text-gray-800 mb-4">
// // // //           Welcome to SLuni.lk, {dashboardData?.studentName || "Student"}!
// // // //         </h1>
// // // //         <p className="text-lg text-gray-700">
// // // //           This is your registered university:{" "}
// // // //           <span className="font-semibold">
// // // //             {dashboardData?.university?.name}
// // // //           </span>
// // // //         </p>
// // // //         <p className="text-gray-700">
// // // //           Purchase more kuppis from your university related courses.
// // // //         </p>
// // // //         {/* Become a Tutor Button */}
// // // //         <div className="mt-6">
// // // //           <button
// // // //             onClick={handleBecomeTutor}
// // // //             className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg"
// // // //           >
// // // //             Become a Tutor
// // // //           </button>
// // // //         </div>
// // // //       </div>

// // // //       {/* Purchased Kuppis Section */}
// // // //       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
// // // //         <h2 className="text-xl font-bold text-gray-800 mb-4">
// // // //           Your Purchased Kuppis
// // // //         </h2>
// // // //         {purchasedKuppis.length === 0 ? (
// // // //           <p className="text-gray-600">You haven't purchased any kuppis yet.</p>
// // // //         ) : (
// // // //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // // //             {purchasedKuppis.map((kuppi) => (
// // // //               <div
// // // //                 key={kuppi.id}
// // // //                 className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
// // // //               >
// // // //                 <h3 className="font-semibold text-gray-800 mb-2">
// // // //                   {kuppi.title}
// // // //                 </h3>
// // // //                 <p className="text-sm text-gray-600 mb-1">
// // // //                   Tutor: {kuppi.tutorFullName}
// // // //                 </p>
// // // //                 <p className="text-sm text-gray-600 mb-3">
// // // //                   Subject: {kuppi.subjectName}
// // // //                 </p>
// // // //                 <div className="flex justify-between">
// // // //                   <Link
// // // //                     to={`/student/kuppi/${kuppi.id}`}
// // // //                     className="text-blue-600 hover:underline text-sm"
// // // //                   >
// // // //                     View Details
// // // //                   </Link>
// // // //                   <Link
// // // //                     to={`/student/purchased-kuppi/${kuppi.id}/questions`}
// // // //                     className="text-purple-600 hover:underline text-sm"
// // // //                   >
// // // //                     Ask Question
// // // //                   </Link>
// // // //                 </div>
// // // //               </div>
// // // //             ))}
// // // //           </div>
// // // //         )}
// // // //       </div>

// // // //       {/* ADD RECOMMENDATIONS SECTION HERE */}
// // // //       <Recommendations />

// // // //       <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
// // // //         <h2 className="text-xl font-bold text-blue-800 mb-4">
// // // //           Your University Kuppis
// // // //         </h2>
// // // //         <p className="text-blue-700 mb-4">
// // // //           Browse kuppis from your university for your academic year
// // // //         </p>
// // // //         <Link
// // // //           to="/student/my-university-subjects"
// // // //           className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
// // // //         >
// // // //           Browse Your University Kuppis
// // // //         </Link>
// // // //       </div>

// // // //       <div className="bg-white shadow-lg rounded-xl p-6">
// // // //         <h2 className="text-xl font-bold text-gray-800 mb-6">
// // // //           Explore Other Universities
// // // //         </h2>
// // // //         {universities.length === 0 ? (
// // // //           <p className="text-gray-600">No universities available.</p>
// // // //         ) : (
// // // //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // // //             {universities.map((university) => (
// // // //               <div
// // // //                 key={university.id}
// // // //                 className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
// // // //               >
// // // //                 <h3 className="font-semibold text-gray-800 mb-2">
// // // //                   {university.name}
// // // //                 </h3>
// // // //                 <p className="text-sm text-gray-600 mb-3">
// // // //                   {university.location}
// // // //                 </p>
// // // //                 <Link
// // // //                   to={`/student/explore-university/${university.id}`}
// // // //                   className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
// // // //                 >
// // // //                   Explore
// // // //                 </Link>
// // // //               </div>
// // // //             ))}
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default StudentDashboard;

// // // // src/pages/StudentDashboard.jsx
// // // import React, { useState, useEffect } from "react";
// // // import { Link } from "react-router-dom";
// // // import { useAuth } from "../utils/AuthContext";
// // // import studentService from "../services/studentService";
// // // import authService from "../services/authService";
// // // import LoadingSpinner from "../components/LoadingSpinner";
// // // import Recommendations from "../components/Recommendations"; // Add this import

// // // const StudentDashboard = () => {
// // //   const { user, logout } = useAuth();
// // //   const [dashboardData, setDashboardData] = useState(null);
// // //   const [purchasedKuppis, setPurchasedKuppis] = useState([]);
// // //   const [universities, setUniversities] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");
// // //   const [showTutorApplication, setShowTutorApplication] = useState(false);
// // //   const [tutorApplicationData, setTutorApplicationData] = useState({
// // //     qualifications: "",
// // //     expertiseSubjects: "",
// // //   });
// // //   const [applicationLoading, setApplicationLoading] = useState(false);
// // //   const [applicationSuccess, setApplicationSuccess] = useState(false);

// // //   useEffect(() => {
// // //     fetchDashboardData();
// // //     fetchUniversities();
// // //     fetchPurchasedKuppis();
// // //   }, []);

// // //   const fetchDashboardData = async () => {
// // //     try {
// // //       const data = await studentService.getStudentDashboard();
// // //       setDashboardData(data);
// // //     } catch (err) {
// // //       setError("Failed to fetch dashboard data. Please try again.");
// // //       console.error(err);
// // //     }
// // //   };

// // //   const fetchUniversities = async () => {
// // //     try {
// // //       const data = await studentService.getAllUniversities();
// // //       setUniversities(data);
// // //     } catch (err) {
// // //       console.error("Failed to fetch universities:", err);
// // //     }
// // //   };

// // //   const fetchPurchasedKuppis = async () => {
// // //     try {
// // //       const data = await studentService.getPurchasedKuppis();
// // //       setPurchasedKuppis(data);
// // //     } catch (err) {
// // //       console.error("Failed to fetch purchased kuppis:", err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handleBecomeTutor = () => {
// // //     setShowTutorApplication(true);
// // //   };

// // //   const handleTutorApplicationChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setTutorApplicationData((prev) => ({
// // //       ...prev,
// // //       [name]: value,
// // //     }));
// // //   };

// // //   const handleTutorApplicationSubmit = async (e) => {
// // //     e.preventDefault();
// // //     setApplicationLoading(true);
// // //     setError("");
// // //     try {
// // //       await authService.upgradeToTutor(tutorApplicationData);
// // //       setApplicationSuccess(true);
// // //       setTimeout(() => {
// // //         logout();
// // //         window.location.href = "/login?message=tutor_application";
// // //       }, 3000);
// // //     } catch (err) {
// // //       setError(
// // //         err.response?.data?.message ||
// // //           "Failed to submit application. Please try again.",
// // //       );
// // //     } finally {
// // //       setApplicationLoading(false);
// // //     }
// // //   };

// // //   if (loading) return <LoadingSpinner />;
// // //   if (error)
// // //     return <div className="text-red-600 text-center py-10">{error}</div>;

// // //   return (
// // //     <div className="container mx-auto px-4 py-8">
// // //       {/* Tutor Application Modal */}
// // //       {showTutorApplication && (
// // //         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
// // //           <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
// // //             <h3 className="text-lg font-bold text-gray-900 mb-4">
// // //               Apply to Become a Tutor
// // //             </h3>
// // //             {applicationSuccess ? (
// // //               <div className="text-center">
// // //                 <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
// // //                   <svg
// // //                     className="h-6 w-6 text-green-600"
// // //                     fill="none"
// // //                     viewBox="0 0 24 24"
// // //                     stroke="currentColor"
// // //                   >
// // //                     <path
// // //                       strokeLinecap="round"
// // //                       strokeLinejoin="round"
// // //                       strokeWidth="2"
// // //                       d="M5 13l4 4L19 7"
// // //                     ></path>
// // //                   </svg>
// // //                 </div>
// // //                 <h3 className="text-lg leading-6 font-medium text-gray-900 mb-2">
// // //                   Application Submitted!
// // //                 </h3>
// // //                 <p className="text-sm text-gray-500 mb-4">
// // //                   Your application has been submitted and is pending approval.
// // //                   You will be logged out and redirected to login.
// // //                 </p>
// // //               </div>
// // //             ) : (
// // //               <form onSubmit={handleTutorApplicationSubmit}>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="qualifications"
// // //                   >
// // //                     Qualifications
// // //                   </label>
// // //                   <textarea
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="qualifications"
// // //                     name="qualifications"
// // //                     rows="3"
// // //                     placeholder="Your qualifications"
// // //                     value={tutorApplicationData.qualifications}
// // //                     onChange={handleTutorApplicationChange}
// // //                     required
// // //                   />
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="expertiseSubjects"
// // //                   >
// // //                     Expertise Subjects
// // //                   </label>
// // //                   <textarea
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="expertiseSubjects"
// // //                     name="expertiseSubjects"
// // //                     rows="3"
// // //                     placeholder="Subjects you specialize in"
// // //                     value={tutorApplicationData.expertiseSubjects}
// // //                     onChange={handleTutorApplicationChange}
// // //                     required
// // //                   />
// // //                 </div>
// // //                 {error && (
// // //                   <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm mb-4">
// // //                     {error}
// // //                   </div>
// // //                 )}
// // //                 <div className="flex justify-end">
// // //                   <button
// // //                     type="button"
// // //                     className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
// // //                     onClick={() => setShowTutorApplication(false)}
// // //                   >
// // //                     Cancel
// // //                   </button>
// // //                   <button
// // //                     type="submit"
// // //                     className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
// // //                     disabled={applicationLoading}
// // //                   >
// // //                     {applicationLoading
// // //                       ? "Submitting..."
// // //                       : "Submit Application"}
// // //                   </button>
// // //                 </div>
// // //               </form>
// // //             )}
// // //           </div>
// // //         </div>
// // //       )}

// // //       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
// // //         <h1 className="text-3xl font-bold text-gray-800 mb-4">
// // //           Welcome to SLuni.lk, {dashboardData?.studentName || "Student"}!
// // //         </h1>
// // //         <p className="text-lg text-gray-700">
// // //           This is your registered university:{" "}
// // //           <span className="font-semibold">
// // //             {dashboardData?.university?.name}
// // //           </span>
// // //         </p>
// // //         <p className="text-gray-700">
// // //           Purchase more kuppis from your university related courses.
// // //         </p>

// // //         {/* Become a Tutor Button */}
// // //         <div className="mt-6">
// // //           <button
// // //             onClick={handleBecomeTutor}
// // //             className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg"
// // //           >
// // //             Become a Tutor
// // //           </button>
// // //         </div>
// // //       </div>

// // //       {/* Purchased Kuppis Section */}
// // //       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
// // //         <h2 className="text-xl font-bold text-gray-800 mb-4">
// // //           Your Purchased Kuppis
// // //         </h2>
// // //         {purchasedKuppis.length === 0 ? (
// // //           <p className="text-gray-600">You haven't purchased any kuppis yet.</p>
// // //         ) : (
// // //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // //             {purchasedKuppis.map((kuppi) => (
// // //               <div
// // //                 key={kuppi.id}
// // //                 className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
// // //               >
// // //                 {/* Kuppi Cover Image */}
// // //                 {kuppi.imageUrl ? (
// // //                   <div className="w-full h-40 bg-gray-200">
// // //                     <img
// // //                       src={kuppi.imageUrl}
// // //                       alt={kuppi.title}
// // //                       className="w-full h-full object-cover"
// // //                     />
// // //                   </div>
// // //                 ) : (
// // //                   <div className="w-full h-40 bg-gray-200 flex items-center justify-center text-gray-500">
// // //                     <svg
// // //                       className="h-12 w-12"
// // //                       fill="none"
// // //                       viewBox="0 0 24 24"
// // //                       stroke="currentColor"
// // //                     >
// // //                       <path
// // //                         strokeLinecap="round"
// // //                         strokeLinejoin="round"
// // //                         strokeWidth={2}
// // //                         d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
// // //                       />
// // //                     </svg>
// // //                   </div>
// // //                 )}

// // //                 <div className="p-4">
// // //                   <h3 className="font-semibold text-gray-800 mb-2">
// // //                     {kuppi.title}
// // //                   </h3>
// // //                   <p className="text-sm text-gray-600 mb-1">
// // //                     Tutor: {kuppi.tutorFullName}
// // //                   </p>
// // //                   <p className="text-sm text-gray-600 mb-3">
// // //                     Subject: {kuppi.subjectName}
// // //                   </p>
// // //                   <div className="flex justify-between">
// // //                     <Link
// // //                       to={`/student/kuppi/${kuppi.id}`}
// // //                       className="text-blue-600 hover:underline text-sm"
// // //                     >
// // //                       View Details
// // //                     </Link>
// // //                     <Link
// // //                       to={`/student/purchased-kuppi/${kuppi.id}/questions`}
// // //                       className="text-purple-600 hover:underline text-sm"
// // //                     >
// // //                       Ask Question
// // //                     </Link>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         )}
// // //       </div>

// // //       {/* ADD RECOMMENDATIONS SECTION HERE */}
// // //       <Recommendations />

// // //       <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
// // //         <h2 className="text-xl font-bold text-blue-800 mb-4">
// // //           Your University Kuppis
// // //         </h2>
// // //         <p className="text-blue-700 mb-4">
// // //           Browse kuppis from your university for your academic year
// // //         </p>
// // //         <Link
// // //           to="/student/my-university-subjects"
// // //           className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
// // //         >
// // //           Browse Your University Kuppis
// // //         </Link>
// // //       </div>

// // //       <div className="bg-white shadow-lg rounded-xl p-6">
// // //         <h2 className="text-xl font-bold text-gray-800 mb-6">
// // //           Explore Other Universities
// // //         </h2>
// // //         {universities.length === 0 ? (
// // //           <p className="text-gray-600">No universities available.</p>
// // //         ) : (
// // //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // //             {universities.map((university) => (
// // //               <div
// // //                 key={university.id}
// // //                 className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
// // //               >
// // //                 {/* University Image */}
// // //                 {university.imageUrl ? (
// // //                   <div className="w-full h-40 bg-gray-200">
// // //                     <img
// // //                       src={university.imageUrl}
// // //                       alt={university.name}
// // //                       className="w-full h-full object-cover"
// // //                     />
// // //                   </div>
// // //                 ) : (
// // //                   <div className="w-full h-40 bg-gray-200 flex items-center justify-center text-gray-500">
// // //                     <svg
// // //                       className="h-12 w-12"
// // //                       fill="none"
// // //                       viewBox="0 0 24 24"
// // //                       stroke="currentColor"
// // //                     >
// // //                       <path
// // //                         strokeLinecap="round"
// // //                         strokeLinejoin="round"
// // //                         strokeWidth={2}
// // //                         d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
// // //                       />
// // //                     </svg>
// // //                   </div>
// // //                 )}

// // //                 <div className="p-4">
// // //                   <h3 className="font-semibold text-gray-800 mb-2">
// // //                     {university.name}
// // //                   </h3>
// // //                   <p className="text-sm text-gray-600 mb-3">
// // //                     {university.location}
// // //                   </p>
// // //                   <Link
// // //                     to={`/student/explore-university/${university.id}`}
// // //                     className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
// // //                   >
// // //                     Explore
// // //                   </Link>
// // //                 </div>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default StudentDashboard;

// // // src/pages/StudentDashboard.jsx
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
// //   const [purchasedKuppis, setPurchasedKuppis] = useState([]);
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
// //     fetchPurchasedKuppis();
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
// //     }
// //   };

// //   const fetchPurchasedKuppis = async () => {
// //     try {
// //       const data = await studentService.getPurchasedKuppis();
// //       setPurchasedKuppis(data);
// //     } catch (err) {
// //       console.error("Failed to fetch purchased kuppis:", err);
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
// //       setError(
// //         err.response?.data?.message ||
// //           "Failed to submit application. Please try again.",
// //       );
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
// //                     dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-12"
// //     >
// //       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
// //         {/* Welcome Card */}
// //         <div
// //           className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-xl rounded-2xl p-8 mb-10
// //                         border border-gray-200/50 dark:border-gray-700/50"
// //         >
// //           <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
// //             Welcome back, {dashboardData?.studentName || "Student"}! 👋
// //           </h1>
// //           <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
// //             Your university:{" "}
// //             <span className="font-semibold text-indigo-600 dark:text-indigo-400">
// //               {dashboardData?.university?.name || "Not set"}
// //             </span>
// //           </p>
// //           <p className="text-gray-600 dark:text-gray-400 mb-6">
// //             Discover and enroll in more kuppis tailored to your courses!
// //           </p>

// //           {/* Become a Tutor Button */}
// //           <button
// //             onClick={handleBecomeTutor}
// //             className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
// //                      text-white font-semibold py-3 px-6 rounded-xl shadow-lg transform hover:scale-105
// //                      transition-all duration-300"
// //           >
// //             Become a Tutor →
// //           </button>
// //         </div>

// //         {/* Purchased Kuppis Section */}
// //         <section className="mb-12">
// //           <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
// //             <span>Your Purchased Kuppis</span>
// //             <span className="text-sm font-medium bg-indigo-100 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-300 px-3 py-1 rounded-full">
// //               {purchasedKuppis.length} enrolled
// //             </span>
// //           </h2>

// //           {purchasedKuppis.length === 0 ? (
// //             <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl p-8 text-center border border-gray-200/50 dark:border-gray-700/50">
// //               <p className="text-gray-600 dark:text-gray-400 text-lg">
// //                 You haven't purchased any kuppis yet. Start exploring!
// //               </p>
// //             </div>
// //           ) : (
// //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //               {purchasedKuppis.map((kuppi) => (
// //                 <div
// //                   key={kuppi.id}
// //                   className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-lg
// //                             hover:shadow-2xl hover:scale-[1.02] transition-all duration-300
// //                             border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
// //                 >
// //                   {/* Image */}
// //                   <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 relative overflow-hidden">
// //                     {kuppi.imageUrl ? (
// //                       <img
// //                         src={kuppi.imageUrl}
// //                         alt={kuppi.title}
// //                         className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
// //                       />
// //                     ) : (
// //                       <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
// //                         <svg
// //                           className="w-16 h-16"
// //                           fill="none"
// //                           viewBox="0 0 24 24"
// //                           stroke="currentColor"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth={1.5}
// //                             d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
// //                           />
// //                         </svg>
// //                       </div>
// //                     )}
// //                   </div>

// //                   <div className="p-6">
// //                     <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
// //                       {kuppi.title}
// //                     </h3>
// //                     <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
// //                       <span className="font-semibold">Tutor:</span>{" "}
// //                       {kuppi.tutorFullName}
// //                     </p>
// //                     <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
// //                       <span className="font-semibold">Subject:</span>{" "}
// //                       {kuppi.subjectName}
// //                     </p>

// //                     <div className="flex flex-wrap gap-3">
// //                       <Link
// //                         to={`/student/kuppi/${kuppi.id}`}
// //                         className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-center py-2.5 rounded-lg font-medium transition-colors"
// //                       >
// //                         View Details
// //                       </Link>
// //                       <Link
// //                         to={`/student/purchased-kuppi/${kuppi.id}/questions`}
// //                         className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-center py-2.5 rounded-lg font-medium transition-colors"
// //                       >
// //                         Ask Question
// //                       </Link>
// //                     </div>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           )}
// //         </section>

// //         {/* Recommendations Section */}
// //         <Recommendations />

// //         {/* Your University Kuppis */}
// //         <section className="mb-12">
// //           <div
// //             className="bg-gradient-to-r from-blue-50 to-teal-50 dark:from-blue-950/30 dark:to-teal-950/30
// //                          rounded-2xl p-8 border border-blue-200/50 dark:border-blue-800/50 shadow-lg"
// //           >
// //             <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
// //               Your University Kuppis
// //             </h2>
// //             <p className="text-gray-700 dark:text-gray-300 mb-6">
// //               Browse kuppis from your university tailored for your academic year
// //             </p>
// //             <Link
// //               to="/student/my-university-subjects"
// //               className="inline-block bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700
// //                         text-white font-semibold py-3 px-8 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
// //             >
// //               Browse Your University Kuppis →
// //             </Link>
// //           </div>
// //         </section>

// //         {/* Explore Other Universities */}
// //         <section>
// //           <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
// //             Explore Other Universities
// //           </h2>
// //           {universities.length === 0 ? (
// //             <p className="text-gray-600 dark:text-gray-400 text-lg">
// //               No universities available yet.
// //             </p>
// //           ) : (
// //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //               {universities.map((university) => (
// //                 <div
// //                   key={university.id}
// //                   className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-lg
// //                             hover:shadow-2xl hover:scale-[1.02] transition-all duration-300
// //                             border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
// //                 >
// //                   {/* University Image */}
// //                   <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 relative overflow-hidden">
// //                     {university.imageUrl ? (
// //                       <img
// //                         src={university.imageUrl}
// //                         alt={university.name}
// //                         className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
// //                       />
// //                     ) : (
// //                       <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
// //                         <svg
// //                           className="w-16 h-16"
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
// //                     <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
// //                       {university.name}
// //                     </h3>
// //                     <p className="text-gray-600 dark:text-gray-300 mb-4">
// //                       {university.location}
// //                     </p>
// //                     <Link
// //                       to={`/student/explore-university/${university.id}`}
// //                       className="block w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
// //                                 text-white text-center py-3 rounded-xl font-medium shadow-md transition-all duration-300"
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
// //           <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-lg w-full p-8 relative">
// //             <button
// //               onClick={() => setShowTutorApplication(false)}
// //               className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-xl"
// //             >
// //               ✕
// //             </button>

// //             <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
// //               Apply to Become a Tutor
// //             </h3>

// //             {applicationSuccess ? (
// //               <div className="text-center py-8">
// //                 <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 dark:bg-green-900/30 mb-4">
// //                   <svg
// //                     className="h-10 w-10 text-green-600 dark:text-green-400"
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
// //                 <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
// //                   Application Submitted!
// //                 </h4>
// //                 <p className="text-gray-600 dark:text-gray-400">
// //                   Your application is pending approval. You'll be logged out
// //                   shortly.
// //                 </p>
// //               </div>
// //             ) : (
// //               <form onSubmit={handleTutorApplicationSubmit}>
// //                 <div className="mb-6">
// //                   <label
// //                     className="block text-gray-700 dark:text-gray-300 font-medium mb-2"
// //                     htmlFor="qualifications"
// //                   >
// //                     Qualifications
// //                   </label>
// //                   <textarea
// //                     id="qualifications"
// //                     name="qualifications"
// //                     rows="4"
// //                     className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg
// //                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
// //                     placeholder="List your qualifications..."
// //                     value={tutorApplicationData.qualifications}
// //                     onChange={handleTutorApplicationChange}
// //                     required
// //                   />
// //                 </div>

// //                 <div className="mb-6">
// //                   <label
// //                     className="block text-gray-700 dark:text-gray-300 font-medium mb-2"
// //                     htmlFor="expertiseSubjects"
// //                   >
// //                     Expertise Subjects
// //                   </label>
// //                   <textarea
// //                     id="expertiseSubjects"
// //                     name="expertiseSubjects"
// //                     rows="4"
// //                     className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg
// //                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
// //                     placeholder="Subjects you specialize in..."
// //                     value={tutorApplicationData.expertiseSubjects}
// //                     onChange={handleTutorApplicationChange}
// //                     required
// //                   />
// //                 </div>

// //                 {error && (
// //                   <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-4 mb-6 text-red-700 dark:text-red-300 rounded-r-lg">
// //                     {error}
// //                   </div>
// //                 )}

// //                 <div className="flex justify-end gap-4">
// //                   <button
// //                     type="button"
// //                     onClick={() => setShowTutorApplication(false)}
// //                     className="px-6 py-3 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600
// //                              text-gray-800 dark:text-gray-200 rounded-lg font-medium transition-colors"
// //                   >
// //                     Cancel
// //                   </button>
// //                   <button
// //                     type="submit"
// //                     disabled={applicationLoading}
// //                     className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
// //                              text-white rounded-lg font-medium shadow-lg disabled:opacity-50 transition-all"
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

// // src/pages/StudentDashboard.jsx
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

//   const handleTutorApplicationSubmit = async (e) => {
//     e.preventDefault();
//     setApplicationLoading(true);
//     setError("");
//     try {
//       await authService.upgradeToTutor(tutorApplicationData);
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
//           <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
//             Welcome back, {dashboardData?.studentName || "Student"}! ✨
//           </h1>
//           <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
//             Your university:{" "}
//             <span className="font-bold text-indigo-600 dark:text-indigo-400">
//               {dashboardData?.university?.name || "Not set"}
//             </span>
//           </p>
//           <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
//             Discover amazing kuppis and level up your learning!
//           </p>

//           <button
//             onClick={handleBecomeTutor}
//             className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
//                      text-white font-bold py-4 px-8 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300"
//           >
//             Become a Tutor →
//           </button>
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
//           <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-lg w-full p-10 relative">
//             <button
//               onClick={() => setShowTutorApplication(false)}
//               className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
//             >
//               ✕
//             </button>

//             <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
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
//                 <div className="mb-8">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="qualifications"
//                   >
//                     Qualifications
//                   </label>
//                   <textarea
//                     id="qualifications"
//                     name="qualifications"
//                     rows="5"
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     placeholder="List your qualifications..."
//                     value={tutorApplicationData.qualifications}
//                     onChange={handleTutorApplicationChange}
//                     required
//                   />
//                 </div>

//                 <div className="mb-10">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="expertiseSubjects"
//                   >
//                     Expertise Subjects
//                   </label>
//                   <textarea
//                     id="expertiseSubjects"
//                     name="expertiseSubjects"
//                     rows="5"
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     placeholder="Subjects you specialize in..."
//                     value={tutorApplicationData.expertiseSubjects}
//                     onChange={handleTutorApplicationChange}
//                     required
//                   />
//                 </div>

//                 {error && (
//                   <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-5 mb-8 text-red-700 dark:text-red-300 rounded-2xl">
//                     {error}
//                   </div>
//                 )}

//                 <div className="flex justify-end gap-5">
//                   <button
//                     type="button"
//                     onClick={() => setShowTutorApplication(false)}
//                     className="px-8 py-4 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600
//                              text-gray-800 dark:text-gray-200 rounded-2xl font-bold transition-colors text-lg"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     disabled={applicationLoading}
//                     className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
//                              text-white rounded-2xl font-bold shadow-lg disabled:opacity-50 transition-all text-lg"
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

  const handleTutorApplicationSubmit = async (e) => {
    e.preventDefault();
    setApplicationLoading(true);
    setError("");
    try {
      await authService.upgradeToTutor(tutorApplicationData);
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
                    dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
        {/* Welcome Card */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 mb-12 border border-gray-200/50 dark:border-gray-700/50">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Welcome back, {dashboardData?.studentName || "Student"}! ✨
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
            Your university:{" "}
            <span className="font-bold text-indigo-600 dark:text-indigo-400">
              {dashboardData?.university?.name || "Not set"}
            </span>
          </p>
          <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
            Discover amazing kuppis and level up your learning!
          </p>

          <button
            onClick={handleBecomeTutor}
            className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 
                     text-white font-bold py-4 px-8 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Become a Tutor →
          </button>
        </div>

        {/* Action Buttons - Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Link
            to="/student/purchased-kuppis"
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                     text-white font-bold text-center py-6 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
          >
            <svg
              className="w-6 h-6"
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
                     text-white font-bold text-center py-6 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
          >
            <svg
              className="w-6 h-6"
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
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Explore Other Universities
          </h2>
          {universities.length === 0 ? (
            <p className="text-center text-gray-600 dark:text-gray-400 text-lg">
              No universities available yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {universities.map((university) => (
                <div
                  key={university.id}
                  className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl 
                            hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 
                            border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
                >
                  <div className="h-56 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
                    {university.imageUrl ? (
                      <img
                        src={university.imageUrl}
                        alt={university.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
                        <svg
                          className="w-20 h-20"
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
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                      {university.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                      {university.location}
                    </p>
                    <Link
                      to={`/student/explore-university/${university.id}`}
                      className="block w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 
                                text-white text-center py-4 rounded-2xl font-bold shadow-md transition-all duration-300"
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
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-lg w-full p-10 relative">
            <button
              onClick={() => setShowTutorApplication(false)}
              className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
            >
              ✕
            </button>

            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Apply to Become a Tutor
            </h3>

            {applicationSuccess ? (
              <div className="text-center py-10">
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
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Application Submitted!
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                  Your application is pending approval. You'll be logged out
                  shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleTutorApplicationSubmit}>
                <div className="mb-8">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="qualifications"
                  >
                    Qualifications
                  </label>
                  <textarea
                    id="qualifications"
                    name="qualifications"
                    rows="5"
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    placeholder="List your qualifications..."
                    value={tutorApplicationData.qualifications}
                    onChange={handleTutorApplicationChange}
                    required
                  />
                </div>

                <div className="mb-10">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="expertiseSubjects"
                  >
                    Expertise Subjects
                  </label>
                  <textarea
                    id="expertiseSubjects"
                    name="expertiseSubjects"
                    rows="5"
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    placeholder="Subjects you specialize in..."
                    value={tutorApplicationData.expertiseSubjects}
                    onChange={handleTutorApplicationChange}
                    required
                  />
                </div>

                {error && (
                  <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-5 mb-8 text-red-700 dark:text-red-300 rounded-2xl">
                    {error}
                  </div>
                )}

                <div className="flex justify-end gap-5">
                  <button
                    type="button"
                    onClick={() => setShowTutorApplication(false)}
                    className="px-8 py-4 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 
                             text-gray-800 dark:text-gray-200 rounded-2xl font-bold transition-colors text-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={applicationLoading}
                    className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                             text-white rounded-2xl font-bold shadow-lg disabled:opacity-50 transition-all text-lg"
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
