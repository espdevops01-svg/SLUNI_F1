// // // // src/pages/ExploreAcademicYear.jsx
// // // import React, { useState, useEffect } from "react";
// // // import { useParams, Link } from "react-router-dom";
// // // import studentService from "../services/studentService";
// // // import LoadingSpinner from "../components/LoadingSpinner";

// // // const ExploreAcademicYear = () => {
// // //   const { degreeId, academicYear } = useParams();
// // //   const [degree, setDegree] = useState(null);
// // //   const [subjects, setSubjects] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");

// // //   useEffect(() => {
// // //     fetchDegreeDetails();
// // //     fetchSubjects();
// // //   }, [degreeId, academicYear]);

// // //   const fetchDegreeDetails = async () => {
// // //     try {
// // //       const data = await studentService.getDegreeById(degreeId);
// // //       setDegree(data);
// // //     } catch (err) {
// // //       console.error("Failed to fetch degree details:", err);
// // //     }
// // //   };

// // //   const fetchSubjects = async () => {
// // //     try {
// // //       const data = await studentService.getSubjectsByDegreeAndYear(
// // //         degreeId,
// // //         academicYear
// // //       );
// // //       setSubjects(data);
// // //     } catch (err) {
// // //       setError("Failed to fetch subjects. Please try again.");
// // //       console.error(err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   if (loading) return <LoadingSpinner />;
// // //   if (error)
// // //     return <div className="text-red-600 text-center py-10">{error}</div>;

// // //   return (
// // //     <div className="container mx-auto px-4 py-8">
// // //       <div className="mb-6">
// // //         <Link
// // //           to={`/student/explore-degree/${degreeId}`}
// // //           className="text-blue-600 hover:underline"
// // //         >
// // //           ← Back to Degree
// // //         </Link>
// // //       </div>

// // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// // //         {academicYear}
// // //         {getOrdinalSuffix(academicYear)} Year Subjects
// // //       </h1>

// // //       {subjects.length === 0 ? (
// // //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// // //           <p className="text-gray-600 text-lg">
// // //             No subjects available for this academic year.
// // //           </p>
// // //         </div>
// // //       ) : (
// // //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // //           {subjects.map((subject) => (
// // //             <div
// // //               key={subject.id}
// // //               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
// // //             >
// // //               <div className="p-6">
// // //                 <h3 className="font-bold text-xl text-gray-800 mb-2">
// // //                   {subject.name}
// // //                 </h3>
// // //                 <p className="text-gray-600 mb-1">
// // //                   Code: {subject.subjectCode}
// // //                 </p>
// // //                 <p className="text-gray-600 mb-4">{subject.description}</p>
// // //                 <Link
// // //                   to={`/student/explore-kuppis/${subject.id}`}
// // //                   className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
// // //                 >
// // //                   View Kuppis
// // //                 </Link>
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // // Helper function to get ordinal suffix (1st, 2nd, 3rd, 4th, etc.)
// // // const getOrdinalSuffix = (num) => {
// // //   const j = num % 10;
// // //   const k = num % 100;
// // //   if (j === 1 && k !== 11) {
// // //     return "st";
// // //   }
// // //   if (j === 2 && k !== 12) {
// // //     return "nd";
// // //   }
// // //   if (j === 3 && k !== 13) {
// // //     return "rd";
// // //   }
// // //   return "th";
// // // };

// // // export default ExploreAcademicYear;

// // // src/pages/ExploreAcademicYear.jsx
// // import React, { useState, useEffect } from "react";
// // import { useParams, Link } from "react-router-dom";
// // import studentService from "../services/studentService";
// // import LoadingSpinner from "../components/LoadingSpinner";

// // const ExploreAcademicYear = () => {
// //   const { degreeId, academicYear } = useParams();
// //   const [degree, setDegree] = useState(null);
// //   const [subjects, setSubjects] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     fetchDegreeDetails();
// //     fetchSubjects();
// //   }, [degreeId, academicYear]);

// //   const fetchDegreeDetails = async () => {
// //     try {
// //       const data = await studentService.getDegreeById(degreeId);
// //       setDegree(data);
// //     } catch (err) {
// //       console.error("Failed to fetch degree details:", err);
// //     }
// //   };

// //   const fetchSubjects = async () => {
// //     try {
// //       const data = await studentService.getSubjectsByDegreeAndYear(
// //         degreeId,
// //         academicYear
// //       );
// //       setSubjects(data);
// //     } catch (err) {
// //       setError("Failed to fetch subjects. Please try again.");
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (loading) return <LoadingSpinner />;
// //   if (error)
// //     return <div className="text-red-600 text-center py-10">{error}</div>;

// //   return (
// //     <div className="container mx-auto px-4 py-8">
// //       <div className="mb-6">
// //         <Link
// //           to={`/student/explore-degree/${degreeId}`}
// //           className="text-blue-600 hover:underline"
// //         >
// //           ← Back to Degree
// //         </Link>
// //       </div>

// //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// //         {academicYear}
// //         {getOrdinalSuffix(academicYear)} Year Subjects
// //       </h1>

// //       {subjects.length === 0 ? (
// //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// //           <p className="text-gray-600 text-lg">
// //             No subjects available for this academic year.
// //           </p>
// //         </div>
// //       ) : (
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //           {subjects.map((subject) => (
// //             <div
// //               key={subject.id}
// //               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
// //             >
// //               <div className="p-6">
// //                 <h3 className="font-bold text-xl text-gray-800 mb-2">
// //                   {subject.name}
// //                 </h3>
// //                 <p className="text-gray-600 mb-1">
// //                   Code: {subject.subjectCode}
// //                 </p>
// //                 <p className="text-gray-600 mb-4">{subject.description}</p>
// //                 <Link
// //                   to={`/student/explore-kuppis/${subject.id}`}
// //                   className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
// //                 >
// //                   View Kuppis
// //                 </Link>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // // Helper function to get ordinal suffix (1st, 2nd, 3rd, 4th, etc.)
// // const getOrdinalSuffix = (num) => {
// //   const j = num % 10;
// //   const k = num % 100;
// //   if (j === 1 && k !== 11) {
// //     return "st";
// //   }
// //   if (j === 2 && k !== 12) {
// //     return "nd";
// //   }
// //   if (j === 3 && k !== 13) {
// //     return "rd";
// //   }
// //   return "th";
// // };

// // export default ExploreAcademicYear;

// // src/pages/ExploreAcademicYear.jsx
// import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import studentService from "../services/studentService";
// import LoadingSpinner from "../components/LoadingSpinner";

// const ExploreAcademicYear = () => {
//   const { degreeId, academicYear } = useParams();
//   const [degree, setDegree] = useState(null);
//   const [subjects, setSubjects] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchDegreeDetails();
//     fetchSubjects();
//   }, [degreeId, academicYear]);

//   const fetchDegreeDetails = async () => {
//     try {
//       const data = await studentService.getDegreeById(degreeId);
//       setDegree(data);
//     } catch (err) {
//       console.error("Failed to fetch degree:", err);
//     }
//   };

//   const fetchSubjects = async () => {
//     try {
//       const data = await studentService.getSubjectsByDegreeAndYear(
//         degreeId,
//         academicYear,
//       );
//       setSubjects(data);
//     } catch (err) {
//       setError("Failed to load subjects.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) return <LoadingSpinner />;
//   if (error)
//     return (
//       <div className="text-red-600 text-center py-10 font-medium">{error}</div>
//     );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 py-12">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
//         <div className="mb-8">
//           <Link
//             to={`/student/explore-degree/${degreeId}`}
//             className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
//           >
//             ← Back to Degree
//           </Link>
//         </div>

//         <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-10 text-center">
//           {academicYear}
//           {getOrdinalSuffix(academicYear)} Year Subjects
//         </h1>

//         {subjects.length === 0 ? (
//           <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl p-12 text-center shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
//             <p className="text-xl text-gray-600 dark:text-gray-400">
//               No subjects available for this academic year yet.
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {subjects.map((subject) => (
//               <div
//                 key={subject.id}
//                 className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl
//                           hover:shadow-2xl hover:scale-[1.03] transition-all duration-300
//                           border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
//               >
//                 <div className="p-8">
//                   <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
//                     {subject.name}
//                   </h3>
//                   <p className="text-gray-600 dark:text-gray-300 mb-2">
//                     <span className="font-semibold">Code:</span>{" "}
//                     {subject.subjectCode}
//                   </p>
//                   <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3">
//                     {subject.description}
//                   </p>
//                   <Link
//                     to={`/student/explore-kuppis/${subject.id}`}
//                     className="block w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
//                               text-white text-center py-4 rounded-2xl font-bold shadow-md transition-all duration-300"
//                   >
//                     View Kuppis →
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// const getOrdinalSuffix = (num) => {
//   const j = num % 10,
//     k = num % 100;
//   if (j === 1 && k !== 11) return "st";
//   if (j === 2 && k !== 12) return "nd";
//   if (j === 3 && k !== 13) return "rd";
//   return "th";
// };

// export default ExploreAcademicYear;

// src/pages/ExploreAcademicYear.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const ExploreAcademicYear = () => {
  const { degreeId, academicYear } = useParams();
  const navigate = useNavigate();
  const [degree, setDegree] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    fetchDegreeDetails();
    fetchSubjects();
  }, [degreeId, academicYear, retryCount]);

  const fetchDegreeDetails = async () => {
    try {
      const data = await studentService.getDegreeById(degreeId);
      setDegree(data);
    } catch (err) {
      console.error("Failed to fetch degree:", err);
      // Set default to prevent navigation errors
      setDegree({ name: "Degree", id: degreeId });
    }
  };

  const fetchSubjects = async () => {
    try {
      setError("");
      const data = await studentService.getSubjectsByDegreeAndYear(
        degreeId,
        academicYear,
      );
      setSubjects(data);
    } catch (err) {
      setError(
        err.response?.status === 404
          ? "No subjects found for this academic year."
          : "Failed to load subjects. Please try again.",
      );
      console.error("Error fetching subjects:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    setLoading(true);
    setRetryCount((prev) => prev + 1);
  };

  const handleBackNavigation = () => {
    if (degreeId) {
      navigate(`/student/explore-degree/${degreeId}`);
    } else {
      navigate("/student/dashboard");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl p-12 text-center shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Oops! Something went wrong
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">{error}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleRetry}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors"
              >
                Try Again
              </button>
              <button
                onClick={handleBackNavigation}
                className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-xl transition-colors"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Breadcrumb Navigation */}
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link
                to="/student/dashboard"
                className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
              >
                Dashboard
              </Link>
            </li>
            <li className="text-gray-400">/</li>
            <li>
              <Link
                to={`/student/explore-degree/${degreeId}`}
                className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
              >
                {degree?.name || "Degree"}
              </Link>
            </li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-900 dark:text-white font-medium">
              {academicYear}
              {getOrdinalSuffix(academicYear)} Year
            </li>
          </ol>
        </nav>

        {/* Page Header */}
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            {academicYear}
            <span className="text-indigo-600 dark:text-indigo-400">
              {getOrdinalSuffix(academicYear)}
            </span>{" "}
            Year Subjects
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {subjects.length} {subjects.length === 1 ? "subject" : "subjects"}{" "}
            available
          </p>
        </header>

        {/* Subjects Grid */}
        {subjects.length === 0 ? (
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl p-12 text-center shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
            <div className="text-gray-400 text-6xl mb-4">📚</div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              No Subjects Available
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              There are no subjects available for this academic year yet.
            </p>
            <button
              onClick={handleBackNavigation}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors"
            >
              Browse Other Years
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subjects.map((subject) => (
              <article
                key={subject.id}
                className="group bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl 
                          hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 
                          border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
                aria-label={`Subject: ${subject.name}`}
              >
                <div className="relative h-48 bg-gradient-to-br from-indigo-500 to-purple-600 overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl font-bold text-white/90 mb-2">
                        {subject.name.charAt(0)}
                      </div>
                      <div className="text-white/80 text-sm font-medium">
                        {subject.subjectCode}
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className="text-white text-sm font-medium">
                        Year {academicYear}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {subject.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3">
                    {subject.description ||
                      "No description available for this subject."}
                  </p>

                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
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
                      <span className="text-sm">View Kuppis</span>
                    </div>
                  </div>

                  <Link
                    to={`/student/explore-kuppis/${subject.id}`}
                    className="block w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 
                              text-white text-center py-4 rounded-2xl font-bold shadow-md transition-all duration-300 
                              focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                    aria-label={`View kuppis for ${subject.name}`}
                  >
                    Explore Kuppis →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Back to Top Button */}
        {subjects.length > 6 && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-lg transition-colors"
            aria-label="Back to top"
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
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

const getOrdinalSuffix = (num) => {
  const j = num % 10,
    k = num % 100;
  if (j === 1 && k !== 11) return "st";
  if (j === 2 && k !== 12) return "nd";
  if (j === 3 && k !== 13) return "rd";
  return "th";
};

export default ExploreAcademicYear;
