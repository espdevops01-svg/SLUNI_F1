// // src/pages/MyUniversitySubjects.jsx
// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import studentService from "../services/studentService";
// import LoadingSpinner from "../components/LoadingSpinner";

// const MyUniversitySubjects = () => {
//   const [subjects, setSubjects] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchMyUniversitySubjects();
//   }, []);

//   const fetchMyUniversitySubjects = async () => {
//     try {
//       const data = await studentService.getMyUniversitySubjects();
//       setSubjects(data);
//     } catch (err) {
//       setError("Failed to fetch subjects. Please try again.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) return <LoadingSpinner />;
//   if (error)
//     return <div className="text-red-600 text-center py-10">{error}</div>;

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="mb-6">
//         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
//           ← Back to Dashboard
//         </Link>
//       </div>

//       <h1 className="text-3xl font-bold text-gray-800 mb-6">
//         Select a Subject
//       </h1>

//       {subjects.length === 0 ? (
//         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
//           <p className="text-gray-600 text-lg">
//             No subjects available for your academic year.
//           </p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {subjects.map((subject) => (
//             <div
//               key={subject.id}
//               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
//             >
//               <div className="p-6">
//                 <h3 className="font-bold text-xl text-gray-800 mb-2">
//                   {subject.name}
//                 </h3>
//                 <p className="text-gray-600 mb-1">
//                   Code: {subject.subjectCode}
//                 </p>
//                 <p className="text-gray-600 mb-4">{subject.description}</p>
//                 <Link
//                   to={`/student/my-university-kuppis/${subject.id}`}
//                   className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
//                 >
//                   View Kuppis
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyUniversitySubjects;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const MyUniversitySubjects = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMyUniversitySubjects();
  }, []);

  const fetchMyUniversitySubjects = async () => {
    try {
      const data = await studentService.getMyUniversitySubjects();
      setSubjects(data);
    } catch (err) {
      setError("Failed to fetch subjects. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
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
        <div className="mb-6">
          <Link
            to="/student/dashboard"
            className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium text-lg transition-colors"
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
            Back to Dashboard
          </Link>
        </div>

        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 mb-8 border border-gray-200/50 dark:border-gray-700/50">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6">
            Select a Subject
          </h1>
        </div>

        {subjects.length === 0 ? (
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-10 text-center border border-gray-200/50 dark:border-gray-700/50">
            <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-gray-100 dark:bg-gray-700 mb-6">
              <svg
                className="h-12 w-12 text-gray-400 dark:text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-xl">
              No subjects available for your academic year.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subjects.map((subject) => (
              <div
                key={subject.id}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl 
                          hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 
                          border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
              >
                <div className="p-8">
                  <div className="mb-4">
                    <div className="h-16 w-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                      {subject.name.charAt(0)}
                    </div>
                  </div>
                  <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-3">
                    {subject.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-2 flex items-center">
                    <svg
                      className="w-5 h-5 mr-2 text-indigo-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                      />
                    </svg>
                    Code: {subject.subjectCode}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {subject.description}
                  </p>
                  <Link
                    to={`/student/my-university-kuppis/${subject.id}`}
                    className="block w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                             text-white text-center py-3 rounded-2xl font-bold shadow-lg transition-all"
                  >
                    View Kuppis
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyUniversitySubjects;
