// // // src/pages/StudentDashboard.jsx (updated)
// // import React, { useState, useEffect } from "react";
// // import { Link } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";
// // import studentService from "../services/studentService";
// // import LoadingSpinner from "../components/LoadingSpinner";

// // const StudentDashboard = () => {
// //   const { user } = useAuth();
// //   const [dashboardData, setDashboardData] = useState(null);
// //   const [purchasedKuppis, setPurchasedKuppis] = useState([]);
// //   const [universities, setUniversities] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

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

// //   if (loading) return <LoadingSpinner />;
// //   if (error)
// //     return <div className="text-red-600 text-center py-10">{error}</div>;

// //   return (
// //     <div className="container mx-auto px-4 py-8">
// //       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
// //         <h1 className="text-3xl font-bold text-gray-800 mb-4">
// //           Welcome to SLuni.lk, {dashboardData?.studentName || "Student"}!
// //         </h1>
// //         <p className="text-lg text-gray-700">
// //           This is your registered university:{" "}
// //           <span className="font-semibold">
// //             {dashboardData?.university?.name}
// //           </span>
// //         </p>
// //         <p className="text-gray-700">
// //           Purchase more kuppis from your university related courses.
// //         </p>
// //       </div>

// //       {/* Purchased Kuppis Section */}
// //       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
// //         <h2 className="text-xl font-bold text-gray-800 mb-4">
// //           Your Purchased Kuppis
// //         </h2>
// //         {purchasedKuppis.length === 0 ? (
// //           <p className="text-gray-600">You haven't purchased any kuppis yet.</p>
// //         ) : (
// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //             {purchasedKuppis.map((kuppi) => (
// //               <div
// //                 key={kuppi.id}
// //                 className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
// //               >
// //                 <h3 className="font-semibold text-gray-800 mb-2">
// //                   {kuppi.title}
// //                 </h3>
// //                 <p className="text-sm text-gray-600 mb-1">
// //                   Tutor: {kuppi.tutorFullName}
// //                 </p>
// //                 <p className="text-sm text-gray-600 mb-3">
// //                   Subject: {kuppi.subjectName}
// //                 </p>
// //                 <div className="flex justify-between">
// //                   <Link
// //                     to={`/student/kuppi/${kuppi.id}`}
// //                     className="text-blue-600 hover:underline text-sm"
// //                   >
// //                     View Details
// //                   </Link>
// //                   <Link
// //                     to={`/student/purchased-kuppi/${kuppi.id}/questions`}
// //                     className="text-purple-600 hover:underline text-sm"
// //                   >
// //                     Ask Question
// //                   </Link>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         )}
// //       </div>

// //       <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
// //         <h2 className="text-xl font-bold text-blue-800 mb-4">
// //           Your University Kuppis
// //         </h2>
// //         <p className="text-blue-700 mb-4">
// //           Browse kuppis from your university for your academic year
// //         </p>
// //         <Link
// //           to="/student/my-university-subjects"
// //           className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
// //         >
// //           Browse Your University Kuppis
// //         </Link>
// //       </div>

// //       <div className="bg-white shadow-lg rounded-xl p-6">
// //         <h2 className="text-xl font-bold text-gray-800 mb-6">
// //           Explore Other Universities
// //         </h2>
// //         {universities.length === 0 ? (
// //           <p className="text-gray-600">No universities available.</p>
// //         ) : (
// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //             {universities.map((university) => (
// //               <div
// //                 key={university.id}
// //                 className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
// //               >
// //                 <h3 className="font-semibold text-gray-800 mb-2">
// //                   {university.name}
// //                 </h3>
// //                 <p className="text-sm text-gray-600 mb-3">
// //                   {university.location}
// //                 </p>
// //                 <Link
// //                   to={`/student/explore-university/${university.id}`}
// //                   className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
// //                 >
// //                   Explore
// //                 </Link>
// //               </div>
// //             ))}
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default StudentDashboard;

// // src/pages/StudentDashboard.jsx (updated)
// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";
// import studentService from "../services/studentService";
// import authService from "../services/authService";
// import LoadingSpinner from "../components/LoadingSpinner";

// const StudentDashboard = () => {
//   const { user, logout } = useAuth();
//   const [dashboardData, setDashboardData] = useState(null);
//   const [purchasedKuppis, setPurchasedKuppis] = useState([]);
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
//     fetchPurchasedKuppis();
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
//     }
//   };

//   const fetchPurchasedKuppis = async () => {
//     try {
//       const data = await studentService.getPurchasedKuppis();
//       setPurchasedKuppis(data);
//     } catch (err) {
//       console.error("Failed to fetch purchased kuppis:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleBecomeTutor = () => {
//     setShowTutorApplication(true);
//   };

//   const handleTutorApplicationChange = (e) => {
//     const { name, value } = e.target;
//     setTutorApplicationData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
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
//       setError(
//         err.response?.data?.message ||
//           "Failed to submit application. Please try again."
//       );
//     } finally {
//       setApplicationLoading(false);
//     }
//   };

//   if (loading) return <LoadingSpinner />;
//   if (error)
//     return <div className="text-red-600 text-center py-10">{error}</div>;

//   return (
//     <div className="container mx-auto px-4 py-8">
//       {/* Tutor Application Modal */}
//       {showTutorApplication && (
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
//           <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
//             <h3 className="text-lg font-bold text-gray-900 mb-4">
//               Apply to Become a Tutor
//             </h3>

//             {applicationSuccess ? (
//               <div className="text-center">
//                 <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
//                   <svg
//                     className="h-6 w-6 text-green-600"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M5 13l4 4L19 7"
//                     ></path>
//                   </svg>
//                 </div>
//                 <h3 className="text-lg leading-6 font-medium text-gray-900 mb-2">
//                   Application Submitted!
//                 </h3>
//                 <p className="text-sm text-gray-500 mb-4">
//                   Your application has been submitted and is pending approval.
//                   You will be logged out and redirected to login.
//                 </p>
//               </div>
//             ) : (
//               <form onSubmit={handleTutorApplicationSubmit}>
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="qualifications"
//                   >
//                     Qualifications
//                   </label>
//                   <textarea
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                     id="qualifications"
//                     name="qualifications"
//                     rows="3"
//                     placeholder="Your qualifications"
//                     value={tutorApplicationData.qualifications}
//                     onChange={handleTutorApplicationChange}
//                     required
//                   />
//                 </div>
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="expertiseSubjects"
//                   >
//                     Expertise Subjects
//                   </label>
//                   <textarea
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                     id="expertiseSubjects"
//                     name="expertiseSubjects"
//                     rows="3"
//                     placeholder="Subjects you specialize in"
//                     value={tutorApplicationData.expertiseSubjects}
//                     onChange={handleTutorApplicationChange}
//                     required
//                   />
//                 </div>
//                 {error && (
//                   <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm mb-4">
//                     {error}
//                   </div>
//                 )}
//                 <div className="flex justify-end">
//                   <button
//                     type="button"
//                     className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
//                     onClick={() => setShowTutorApplication(false)}
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
//                     disabled={applicationLoading}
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

//       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
//         <h1 className="text-3xl font-bold text-gray-800 mb-4">
//           Welcome to SLuni.lk, {dashboardData?.studentName || "Student"}!
//         </h1>
//         <p className="text-lg text-gray-700">
//           This is your registered university:{" "}
//           <span className="font-semibold">
//             {dashboardData?.university?.name}
//           </span>
//         </p>
//         <p className="text-gray-700">
//           Purchase more kuppis from your university related courses.
//         </p>

//         {/* Become a Tutor Button */}
//         <div className="mt-6">
//           <button
//             onClick={handleBecomeTutor}
//             className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg"
//           >
//             Become a Tutor
//           </button>
//         </div>
//       </div>

//       {/* Purchased Kuppis Section */}
//       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
//         <h2 className="text-xl font-bold text-gray-800 mb-4">
//           Your Purchased Kuppis
//         </h2>
//         {purchasedKuppis.length === 0 ? (
//           <p className="text-gray-600">You haven't purchased any kuppis yet.</p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {purchasedKuppis.map((kuppi) => (
//               <div
//                 key={kuppi.id}
//                 className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
//               >
//                 <h3 className="font-semibold text-gray-800 mb-2">
//                   {kuppi.title}
//                 </h3>
//                 <p className="text-sm text-gray-600 mb-1">
//                   Tutor: {kuppi.tutorFullName}
//                 </p>
//                 <p className="text-sm text-gray-600 mb-3">
//                   Subject: {kuppi.subjectName}
//                 </p>
//                 <div className="flex justify-between">
//                   <Link
//                     to={`/student/kuppi/${kuppi.id}`}
//                     className="text-blue-600 hover:underline text-sm"
//                   >
//                     View Details
//                   </Link>
//                   <Link
//                     to={`/student/purchased-kuppi/${kuppi.id}/questions`}
//                     className="text-purple-600 hover:underline text-sm"
//                   >
//                     Ask Question
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
//         <h2 className="text-xl font-bold text-blue-800 mb-4">
//           Your University Kuppis
//         </h2>
//         <p className="text-blue-700 mb-4">
//           Browse kuppis from your university for your academic year
//         </p>
//         <Link
//           to="/student/my-university-subjects"
//           className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
//         >
//           Browse Your University Kuppis
//         </Link>
//       </div>

//       <div className="bg-white shadow-lg rounded-xl p-6">
//         <h2 className="text-xl font-bold text-gray-800 mb-6">
//           Explore Other Universities
//         </h2>
//         {universities.length === 0 ? (
//           <p className="text-gray-600">No universities available.</p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {universities.map((university) => (
//               <div
//                 key={university.id}
//                 className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
//               >
//                 <h3 className="font-semibold text-gray-800 mb-2">
//                   {university.name}
//                 </h3>
//                 <p className="text-sm text-gray-600 mb-3">
//                   {university.location}
//                 </p>
//                 <Link
//                   to={`/student/explore-university/${university.id}`}
//                   className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
//                 >
//                   Explore
//                 </Link>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default StudentDashboard;

// src/pages/StudentDashboard.jsx (updated)
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import studentService from "../services/studentService";
import authService from "../services/authService";
import LoadingSpinner from "../components/LoadingSpinner";
import Recommendations from "../components/Recommendations"; // Add this import

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [purchasedKuppis, setPurchasedKuppis] = useState([]);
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
    fetchPurchasedKuppis();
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
    }
  };

  const fetchPurchasedKuppis = async () => {
    try {
      const data = await studentService.getPurchasedKuppis();
      setPurchasedKuppis(data);
    } catch (err) {
      console.error("Failed to fetch purchased kuppis:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleBecomeTutor = () => {
    setShowTutorApplication(true);
  };

  const handleTutorApplicationChange = (e) => {
    const { name, value } = e.target;
    setTutorApplicationData((prev) => ({
      ...prev,
      [name]: value,
    }));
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
      setError(
        err.response?.data?.message ||
          "Failed to submit application. Please try again.",
      );
    } finally {
      setApplicationLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error)
    return <div className="text-red-600 text-center py-10">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Tutor Application Modal */}
      {showTutorApplication && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Apply to Become a Tutor
            </h3>
            {applicationSuccess ? (
              <div className="text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
                  <svg
                    className="h-6 w-6 text-green-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-2">
                  Application Submitted!
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Your application has been submitted and is pending approval.
                  You will be logged out and redirected to login.
                </p>
              </div>
            ) : (
              <form onSubmit={handleTutorApplicationSubmit}>
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="qualifications"
                  >
                    Qualifications
                  </label>
                  <textarea
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="qualifications"
                    name="qualifications"
                    rows="3"
                    placeholder="Your qualifications"
                    value={tutorApplicationData.qualifications}
                    onChange={handleTutorApplicationChange}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="expertiseSubjects"
                  >
                    Expertise Subjects
                  </label>
                  <textarea
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="expertiseSubjects"
                    name="expertiseSubjects"
                    rows="3"
                    placeholder="Subjects you specialize in"
                    value={tutorApplicationData.expertiseSubjects}
                    onChange={handleTutorApplicationChange}
                    required
                  />
                </div>
                {error && (
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm mb-4">
                    {error}
                  </div>
                )}
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
                    onClick={() => setShowTutorApplication(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    disabled={applicationLoading}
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

      <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome to SLuni.lk, {dashboardData?.studentName || "Student"}!
        </h1>
        <p className="text-lg text-gray-700">
          This is your registered university:{" "}
          <span className="font-semibold">
            {dashboardData?.university?.name}
          </span>
        </p>
        <p className="text-gray-700">
          Purchase more kuppis from your university related courses.
        </p>
        {/* Become a Tutor Button */}
        <div className="mt-6">
          <button
            onClick={handleBecomeTutor}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg"
          >
            Become a Tutor
          </button>
        </div>
      </div>

      {/* Purchased Kuppis Section */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Your Purchased Kuppis
        </h2>
        {purchasedKuppis.length === 0 ? (
          <p className="text-gray-600">You haven't purchased any kuppis yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {purchasedKuppis.map((kuppi) => (
              <div
                key={kuppi.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold text-gray-800 mb-2">
                  {kuppi.title}
                </h3>
                <p className="text-sm text-gray-600 mb-1">
                  Tutor: {kuppi.tutorFullName}
                </p>
                <p className="text-sm text-gray-600 mb-3">
                  Subject: {kuppi.subjectName}
                </p>
                <div className="flex justify-between">
                  <Link
                    to={`/student/kuppi/${kuppi.id}`}
                    className="text-blue-600 hover:underline text-sm"
                  >
                    View Details
                  </Link>
                  <Link
                    to={`/student/purchased-kuppi/${kuppi.id}/questions`}
                    className="text-purple-600 hover:underline text-sm"
                  >
                    Ask Question
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ADD RECOMMENDATIONS SECTION HERE */}
      <Recommendations />

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-bold text-blue-800 mb-4">
          Your University Kuppis
        </h2>
        <p className="text-blue-700 mb-4">
          Browse kuppis from your university for your academic year
        </p>
        <Link
          to="/student/my-university-subjects"
          className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Browse Your University Kuppis
        </Link>
      </div>

      <div className="bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">
          Explore Other Universities
        </h2>
        {universities.length === 0 ? (
          <p className="text-gray-600">No universities available.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {universities.map((university) => (
              <div
                key={university.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold text-gray-800 mb-2">
                  {university.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {university.location}
                </p>
                <Link
                  to={`/student/explore-university/${university.id}`}
                  className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
                >
                  Explore
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
