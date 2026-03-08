// // // // src/pages/ExploreUniversity.jsx
// // // import React, { useState, useEffect } from "react";
// // // import { useParams, Link } from "react-router-dom";
// // // import studentService from "../services/studentService";
// // // import LoadingSpinner from "../components/LoadingSpinner";

// // // const ExploreUniversity = () => {
// // //   const { universityId } = useParams();
// // //   const [university, setUniversity] = useState(null);
// // //   const [departments, setDepartments] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");

// // //   useEffect(() => {
// // //     fetchUniversityDetails();
// // //     fetchDepartments();
// // //   }, [universityId]);

// // //   const fetchUniversityDetails = async () => {
// // //     try {
// // //       const data = await studentService.getUniversityById(universityId);
// // //       setUniversity(data);
// // //     } catch (err) {
// // //       console.error("Failed to fetch university details:", err);
// // //     }
// // //   };

// // //   const fetchDepartments = async () => {
// // //     try {
// // //       const data = await studentService.getDepartmentsByUniversity(
// // //         universityId
// // //       );
// // //       setDepartments(data);
// // //     } catch (err) {
// // //       setError("Failed to fetch departments. Please try again.");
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
// // //         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
// // //           ← Back to Dashboard
// // //         </Link>
// // //       </div>

// // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// // //         Explore {university?.name}
// // //       </h1>

// // //       {departments.length === 0 ? (
// // //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// // //           <p className="text-gray-600 text-lg">
// // //             No departments available for this university.
// // //           </p>
// // //         </div>
// // //       ) : (
// // //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // //           {departments.map((department) => (
// // //             <div
// // //               key={department.id}
// // //               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
// // //             >
// // //               <div className="p-6">
// // //                 <h3 className="font-bold text-xl text-gray-800 mb-2">
// // //                   {department.name}
// // //                 </h3>
// // //                 <p className="text-gray-600 mb-4">{department.description}</p>
// // //                 <Link
// // //                   to={`/student/explore-department/${department.id}`}
// // //                   className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
// // //                 >
// // //                   Explore Department
// // //                 </Link>
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default ExploreUniversity;

// // // src/pages/ExploreUniversity.jsx
// // import React, { useState, useEffect } from "react";
// // import { useParams, Link } from "react-router-dom";
// // import studentService from "../services/studentService";
// // import LoadingSpinner from "../components/LoadingSpinner";

// // const ExploreUniversity = () => {
// //   const { universityId } = useParams();
// //   const [university, setUniversity] = useState(null);
// //   const [departments, setDepartments] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     fetchUniversityDetails();
// //     fetchDepartments();
// //   }, [universityId]);

// //   const fetchUniversityDetails = async () => {
// //     try {
// //       const data = await studentService.getUniversityById(universityId);
// //       setUniversity(data);
// //     } catch (err) {
// //       console.error("Failed to fetch university details:", err);
// //     }
// //   };

// //   const fetchDepartments = async () => {
// //     try {
// //       const data =
// //         await studentService.getDepartmentsByUniversity(universityId);
// //       setDepartments(data);
// //     } catch (err) {
// //       setError("Failed to fetch departments. Please try again.");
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
// //         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
// //           ← Back to Dashboard
// //         </Link>
// //       </div>

// //       {/* University Image and Details */}
// //       <div className="bg-white shadow-lg rounded-xl overflow-hidden mb-8">
// //         {university?.imageUrl && (
// //           <div className="w-full h-64 bg-gray-200">
// //             <img
// //               src={university.imageUrl}
// //               alt={university.name}
// //               className="w-full h-full object-cover"
// //             />
// //           </div>
// //         )}

// //         <div className="p-6">
// //           <h1 className="text-3xl font-bold text-gray-800 mb-4">
// //             Explore {university?.name}
// //           </h1>
// //           {university?.description && (
// //             <p className="text-gray-600 mb-4">{university.description}</p>
// //           )}
// //           <p className="text-gray-600 mb-4">
// //             <span className="font-medium">Location:</span>{" "}
// //             {university?.location}
// //           </p>
// //         </div>
// //       </div>

// //       {/* Departments section */}
// //       {departments.length === 0 ? (
// //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// //           <p className="text-gray-600 text-lg">
// //             No departments available for this university.
// //           </p>
// //         </div>
// //       ) : (
// //         <div>
// //           <h2 className="text-2xl font-bold text-gray-800 mb-6">Departments</h2>
// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //             {departments.map((department) => (
// //               <div
// //                 key={department.id}
// //                 className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
// //               >
// //                 <div className="p-6">
// //                   <h3 className="font-bold text-xl text-gray-800 mb-2">
// //                     {department.name}
// //                   </h3>
// //                   <p className="text-gray-600 mb-4">{department.description}</p>
// //                   <Link
// //                     to={`/student/explore-department/${department.id}`}
// //                     className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
// //                   >
// //                     Explore Department
// //                   </Link>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default ExploreUniversity;

// // src/pages/ExploreUniversity.jsx
// import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import studentService from "../services/studentService";
// import LoadingSpinner from "../components/LoadingSpinner";

// const ExploreUniversity = () => {
//   const { universityId } = useParams();
//   const [university, setUniversity] = useState(null);
//   const [departments, setDepartments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchUniversityDetails();
//     fetchDepartments();
//   }, [universityId]);

//   const fetchUniversityDetails = async () => {
//     try {
//       const data = await studentService.getUniversityById(universityId);
//       setUniversity(data);
//     } catch (err) {
//       console.error("Failed to fetch university:", err);
//     }
//   };

//   const fetchDepartments = async () => {
//     try {
//       const data =
//         await studentService.getDepartmentsByUniversity(universityId);
//       setDepartments(data);
//     } catch (err) {
//       setError("Failed to load departments.");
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
//             to="/student/dashboard"
//             className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
//           >
//             ← Back to Dashboard
//           </Link>
//         </div>

//         {/* University Hero */}
//         <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden mb-16 border border-gray-200/50 dark:border-gray-700/50">
//           {university?.imageUrl && (
//             <div className="w-full h-96 overflow-hidden">
//               <img
//                 src={university.imageUrl}
//                 alt={university.name}
//                 className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
//               />
//             </div>
//           )}

//           <div className="p-10">
//             <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
//               {university?.name}
//             </h1>
//             {university?.description && (
//               <p className="text-xl text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
//                 {university.description}
//               </p>
//             )}
//             <p className="text-lg text-gray-600 dark:text-gray-400">
//               <span className="font-semibold">Location:</span>{" "}
//               {university?.location}
//             </p>
//           </div>
//         </div>

//         {/* Departments */}
//         {departments.length === 0 ? (
//           <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl p-12 text-center shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
//             <p className="text-xl text-gray-600 dark:text-gray-400">
//               No departments available for this university yet.
//             </p>
//           </div>
//         ) : (
//           <div>
//             <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
//               Departments
//             </h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//               {departments.map((department) => (
//                 <div
//                   key={department.id}
//                   className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl
//                             hover:shadow-2xl hover:scale-[1.03] transition-all duration-300
//                             border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
//                 >
//                   <div className="p-10">
//                     <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-5">
//                       {department.name}
//                     </h3>
//                     <p className="text-gray-700 dark:text-gray-300 mb-8 line-clamp-4">
//                       {department.description}
//                     </p>
//                     <Link
//                       to={`/student/explore-department/${department.id}`}
//                       className="block w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
//                                 text-white text-center py-5 rounded-2xl font-bold shadow-lg transition-all duration-300 text-lg"
//                     >
//                       Explore Department →
//                     </Link>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ExploreUniversity;

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const ExploreUniversity = () => {
  const { universityId } = useParams();
  const [university, setUniversity] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUniversityDetails();
    fetchDepartments();
  }, [universityId]);

  const fetchUniversityDetails = async () => {
    try {
      const data = await studentService.getUniversityById(universityId);
      setUniversity(data);
    } catch (err) {
      console.error("Failed to fetch university:", err);
    }
  };

  const fetchDepartments = async () => {
    try {
      const data =
        await studentService.getDepartmentsByUniversity(universityId);
      setDepartments(data);
    } catch (err) {
      setError("Failed to load departments.");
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="mb-6">
          <Link
            to="/student/dashboard"
            className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* University Header */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden mb-8">
          {university?.imageUrl && (
            <div className="w-full h-64 overflow-hidden">
              <img
                src={university.imageUrl}
                alt={university.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
              {university?.name}
            </h1>
            {university?.description && (
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                {university.description}
              </p>
            )}
            <p className="text-gray-600 dark:text-gray-400">
              <span className="font-medium">Location:</span>{" "}
              {university?.location}
            </p>
          </div>
        </div>

        {/* Departments Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Departments
          </h2>
          {departments.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 text-center shadow-lg">
              <p className="text-gray-600 dark:text-gray-400">
                No departments available for this university yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {departments.map((department) => (
                <div
                  key={department.id}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden"
                >
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                      {department.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                      {department.description}
                    </p>
                    <Link
                      to={`/student/explore-department/${department.id}`}
                      className="block w-full bg-indigo-600 hover:bg-indigo-700 text-white text-center py-2 px-4 rounded-lg font-medium transition-colors"
                    >
                      Explore Department
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExploreUniversity;
