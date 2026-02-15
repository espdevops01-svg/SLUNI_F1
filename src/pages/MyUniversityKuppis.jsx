// // // // // src/pages/MyUniversityKuppis.jsx
// // // // import React, { useState, useEffect } from "react";
// // // // import { Link } from "react-router-dom";
// // // // import studentService from "../services/studentService";
// // // // import LoadingSpinner from "../components/LoadingSpinner";

// // // // const MyUniversityKuppis = () => {
// // // //   const [kuppis, setKuppis] = useState([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [error, setError] = useState("");

// // // //   useEffect(() => {
// // // //     fetchMyUniversityKuppis();
// // // //   }, []);

// // // //   const fetchMyUniversityKuppis = async () => {
// // // //     try {
// // // //       const data = await studentService.getMyUniversityKuppis();
// // // //       setKuppis(data);
// // // //     } catch (err) {
// // // //       setError("Failed to fetch kuppis. Please try again.");
// // // //       console.error(err);
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   if (loading) return <LoadingSpinner />;
// // // //   if (error)
// // // //     return <div className="text-red-600 text-center py-10">{error}</div>;

// // // //   return (
// // // //     <div className="container mx-auto px-4 py-8">
// // // //       <div className="mb-6">
// // // //         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
// // // //           ← Back to Dashboard
// // // //         </Link>
// // // //       </div>

// // // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// // // //         Your University Kuppis
// // // //       </h1>

// // // //       {kuppis.length === 0 ? (
// // // //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// // // //           <p className="text-gray-600 text-lg">
// // // //             No kuppis available from your university for your academic year.
// // // //           </p>
// // // //         </div>
// // // //       ) : (
// // // //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // // //           {kuppis.map((kuppi) => (
// // // //             <div
// // // //               key={kuppi.id}
// // // //               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
// // // //             >
// // // //               <div className="p-6">
// // // //                 <h3 className="font-bold text-xl text-gray-800 mb-2">
// // // //                   {kuppi.title}
// // // //                 </h3>
// // // //                 <p className="text-gray-600 mb-1">
// // // //                   Subject: {kuppi.subjectName}
// // // //                 </p>
// // // //                 <p className="text-gray-600 mb-1">
// // // //                   Tutor: {kuppi.tutorFullName}
// // // //                 </p>
// // // //                 <p className="text-gray-600 mb-1">
// // // //                   Academic Year: {kuppi.academicYear}
// // // //                 </p>
// // // //                 <p className="text-lg font-bold text-blue-600 mt-3 mb-4">
// // // //                   LKR {kuppi.price}
// // // //                 </p>
// // // //                 <Link
// // // //                   to={`/student/kuppi/${kuppi.id}`}
// // // //                   className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
// // // //                 >
// // // //                   View Details
// // // //                 </Link>
// // // //               </div>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default MyUniversityKuppis;

// // // // src/pages/MyUniversityKuppis.jsx
// // // import React, { useState, useEffect } from "react";
// // // import { useParams, Link } from "react-router-dom";
// // // import studentService from "../services/studentService";
// // // import LoadingSpinner from "../components/LoadingSpinner";

// // // const MyUniversityKuppis = () => {
// // //   const { subjectId } = useParams();
// // //   const [kuppis, setKuppis] = useState([]);
// // //   const [subject, setSubject] = useState(null);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");

// // //   useEffect(() => {
// // //     fetchMyUniversityKuppis();
// // //   }, [subjectId]);

// // //   const fetchMyUniversityKuppis = async () => {
// // //     try {
// // //       const data = await studentService.getMyUniversityKuppis(subjectId);
// // //       setKuppis(data);

// // //       // Get subject details
// // //       const subjectData = await studentService.getSubjectById(subjectId);
// // //       setSubject(subjectData);
// // //     } catch (err) {
// // //       setError("Failed to fetch kuppis. Please try again.");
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
// // //           to="/student/my-university-subjects"
// // //           className="text-blue-600 hover:underline"
// // //         >
// // //           ← Back to Subjects
// // //         </Link>
// // //       </div>

// // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// // //         Kuppis for {subject?.name}
// // //       </h1>

// // //       {kuppis.length === 0 ? (
// // //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// // //           <p className="text-gray-600 text-lg">
// // //             No kuppis available for this subject.
// // //           </p>
// // //         </div>
// // //       ) : (
// // //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // //           {kuppis.map((kuppi) => (
// // //             <div
// // //               key={kuppi.id}
// // //               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
// // //             >
// // //               <div className="p-6">
// // //                 <h3 className="font-bold text-xl text-gray-800 mb-2">
// // //                   {kuppi.title}
// // //                 </h3>
// // //                 <p className="text-gray-600 mb-1">
// // //                   Tutor: {kuppi.tutorFullName}
// // //                 </p>
// // //                 <p className="text-gray-600 mb-1">
// // //                   Academic Year: {kuppi.academicYear}
// // //                 </p>
// // //                 <p className="text-lg font-bold text-blue-600 mt-3 mb-4">
// // //                   LKR {kuppi.price}
// // //                 </p>
// // //                 <Link
// // //                   to={`/student/kuppi/${kuppi.id}`}
// // //                   className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
// // //                 >
// // //                   View Details
// // //                 </Link>
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default MyUniversityKuppis;

// // // src/pages/MyUniversityKuppis.jsx
// // import React, { useState, useEffect } from "react";
// // import { useParams, Link } from "react-router-dom";
// // import studentService from "../services/studentService";
// // import LoadingSpinner from "../components/LoadingSpinner";

// // const MyUniversityKuppis = () => {
// //   const { subjectId } = useParams();
// //   const [kuppis, setKuppis] = useState([]);
// //   const [subject, setSubject] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     fetchMyUniversityKuppis();
// //   }, [subjectId]);

// //   const fetchMyUniversityKuppis = async () => {
// //     try {
// //       const data = await studentService.getMyUniversityKuppis(subjectId);
// //       setKuppis(data);

// //       // Get subject details
// //       const subjectData = await studentService.getSubjectById(subjectId);
// //       setSubject(subjectData);
// //     } catch (err) {
// //       setError("Failed to fetch kuppis. Please try again.");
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
// //           to="/student/my-university-subjects"
// //           className="text-blue-600 hover:underline"
// //         >
// //           ← Back to Subjects
// //         </Link>
// //       </div>

// //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// //         Kuppis for {subject?.name}
// //       </h1>

// //       {kuppis.length === 0 ? (
// //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// //           <p className="text-gray-600 text-lg">
// //             No kuppis available for this subject.
// //           </p>
// //         </div>
// //       ) : (
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //           {kuppis.map((kuppi) => (
// //             <div
// //               key={kuppi.id}
// //               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
// //             >
// //               <div className="p-6">
// //                 <h3 className="font-bold text-xl text-gray-800 mb-2">
// //                   {kuppi.title}
// //                 </h3>
// //                 <p className="text-gray-600 mb-1">
// //                   Tutor: {kuppi.tutorFullName}
// //                 </p>
// //                 <p className="text-gray-600 mb-1">
// //                   Academic Year: {kuppi.academicYear}
// //                 </p>
// //                 <p className="text-lg font-bold text-blue-600 mt-3 mb-4">
// //                   LKR {kuppi.price}
// //                 </p>
// //                 <Link
// //                   to={`/student/kuppi/${kuppi.id}`}
// //                   className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
// //                 >
// //                   View Details
// //                 </Link>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default MyUniversityKuppis;

// // src/pages/MyUniversityKuppis.jsx
// import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import studentService from "../services/studentService";
// import LoadingSpinner from "../components/LoadingSpinner";

// const MyUniversityKuppis = () => {
//   const { subjectId } = useParams();
//   const [kuppis, setKuppis] = useState([]);
//   const [subject, setSubject] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchMyUniversityKuppis();
//   }, [subjectId]);

//   const fetchMyUniversityKuppis = async () => {
//     try {
//       const data = await studentService.getMyUniversityKuppis(subjectId);
//       setKuppis(data);
//       // Get subject details
//       const subjectData = await studentService.getSubjectById(subjectId);
//       setSubject(subjectData);
//     } catch (err) {
//       setError("Failed to fetch kuppis. Please try again.");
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
//         <Link
//           to="/student/my-university-subjects"
//           className="text-blue-600 hover:underline"
//         >
//           ← Back to Subjects
//         </Link>
//       </div>
//       <h1 className="text-3xl font-bold text-gray-800 mb-6">
//         Kuppis for {subject?.name}
//       </h1>
//       {kuppis.length === 0 ? (
//         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
//           <p className="text-gray-600 text-lg">
//             No kuppis available for this subject.
//           </p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {kuppis.map((kuppi) => (
//             <div
//               key={kuppi.id}
//               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
//             >
//               {/* Cover Image */}
//               {kuppi.imageUrl ? (
//                 <div className="w-full h-48 bg-gray-200">
//                   <img
//                     src={kuppi.imageUrl}
//                     alt={kuppi.title}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//               ) : (
//                 <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
//                   <svg
//                     className="h-12 w-12"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
//                     />
//                   </svg>
//                 </div>
//               )}

//               <div className="p-6">
//                 <h3 className="font-bold text-xl text-gray-800 mb-2">
//                   {kuppi.title}
//                 </h3>
//                 <p className="text-gray-600 mb-1">
//                   Tutor: {kuppi.tutorFullName}
//                 </p>
//                 <p className="text-gray-600 mb-1">
//                   Academic Year: {kuppi.academicYear}
//                 </p>
//                 <p className="text-lg font-bold text-blue-600 mt-3 mb-4">
//                   LKR {kuppi.price}
//                 </p>
//                 <Link
//                   to={`/student/kuppi/${kuppi.id}`}
//                   className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
//                 >
//                   View Details
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyUniversityKuppis;

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const MyUniversityKuppis = () => {
  const { subjectId } = useParams();
  const [kuppis, setKuppis] = useState([]);
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMyUniversityKuppis();
  }, [subjectId]);

  const fetchMyUniversityKuppis = async () => {
    try {
      const data = await studentService.getMyUniversityKuppis(subjectId);
      setKuppis(data);
      // Get subject details
      const subjectData = await studentService.getSubjectById(subjectId);
      setSubject(subjectData);
    } catch (err) {
      setError("Failed to fetch kuppis. Please try again.");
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
            to="/student/my-university-subjects"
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
            Back to Subjects
          </Link>
        </div>

        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 mb-8 border border-gray-200/50 dark:border-gray-700/50">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6">
            Kuppis for {subject?.name}
          </h1>
        </div>

        {kuppis.length === 0 ? (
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
              No kuppis available for this subject.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {kuppis.map((kuppi) => (
              <div
                key={kuppi.id}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl 
                          hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 
                          border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
              >
                {/* Cover Image */}
                {kuppi.imageUrl ? (
                  <div className="h-56 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
                    <img
                      src={kuppi.imageUrl}
                      alt={kuppi.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                ) : (
                  <div className="h-56 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                    <svg
                      className="h-20 w-20 text-gray-400 dark:text-gray-500"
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

                <div className="p-6">
                  <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-3">
                    {kuppi.title}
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
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    Tutor: {kuppi.tutorFullName}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 flex items-center">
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
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    Academic Year: {kuppi.academicYear}
                  </p>
                  <div className="flex items-center justify-between mt-6">
                    <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                      LKR {kuppi.price}
                    </p>
                    <Link
                      to={`/student/kuppi/${kuppi.id}`}
                      className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                               text-white font-bold py-3 px-6 rounded-2xl shadow-lg transition-all"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyUniversityKuppis;
