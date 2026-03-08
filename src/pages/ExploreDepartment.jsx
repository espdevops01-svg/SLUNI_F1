// // // src/pages/ExploreDepartment.jsx
// // import React, { useState, useEffect } from "react";
// // import { useParams, Link } from "react-router-dom";
// // import studentService from "../services/studentService";
// // import LoadingSpinner from "../components/LoadingSpinner";

// // const ExploreDepartment = () => {
// //   const { departmentId } = useParams();
// //   const [department, setDepartment] = useState(null);
// //   const [degrees, setDegrees] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     fetchDepartmentDetails();
// //     fetchDegrees();
// //   }, [departmentId]);

// //   const fetchDepartmentDetails = async () => {
// //     try {
// //       const data = await studentService.getDepartmentById(departmentId);
// //       setDepartment(data);
// //     } catch (err) {
// //       console.error("Failed to fetch department details:", err);
// //     }
// //   };

// //   const fetchDegrees = async () => {
// //     try {
// //       const data = await studentService.getDegreesByDepartment(departmentId);
// //       setDegrees(data);
// //     } catch (err) {
// //       setError("Failed to fetch degrees. Please try again.");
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
// //           to={`/student/explore-university/${department?.university?.id}`}
// //           className="text-blue-600 hover:underline"
// //         >
// //           ← Back to University
// //         </Link>
// //       </div>

// //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// //         Explore {department?.name}
// //       </h1>

// //       {degrees.length === 0 ? (
// //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// //           <p className="text-gray-600 text-lg">
// //             No degrees available for this department.
// //           </p>
// //         </div>
// //       ) : (
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //           {degrees.map((degree) => (
// //             <div
// //               key={degree.id}
// //               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
// //             >
// //               <div className="p-6">
// //                 <h3 className="font-bold text-xl text-gray-800 mb-2">
// //                   {degree.name}
// //                 </h3>
// //                 <p className="text-gray-600 mb-1">
// //                   Duration: {degree.duration} years
// //                 </p>
// //                 <p className="text-gray-600 mb-4">{degree.description}</p>
// //                 <Link
// //                   to={`/student/explore-degree/${degree.id}`}
// //                   className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
// //                 >
// //                   Explore Degree
// //                 </Link>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default ExploreDepartment;

// // src/pages/ExploreDepartment.jsx
// import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import studentService from "../services/studentService";
// import LoadingSpinner from "../components/LoadingSpinner";

// const ExploreDepartment = () => {
//   const { departmentId } = useParams();
//   const [department, setDepartment] = useState(null);
//   const [degrees, setDegrees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchDepartmentDetails();
//     fetchDegrees();
//   }, [departmentId]);

//   const fetchDepartmentDetails = async () => {
//     try {
//       const data = await studentService.getDepartmentById(departmentId);
//       setDepartment(data);
//     } catch (err) {
//       console.error("Failed to fetch department:", err);
//     }
//   };

//   const fetchDegrees = async () => {
//     try {
//       const data = await studentService.getDegreesByDepartment(departmentId);
//       setDegrees(data);
//     } catch (err) {
//       setError("Failed to load degrees.");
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
//             to={`/student/explore-university/${department?.university?.id}`}
//             className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
//           >
//             ← Back to University
//           </Link>
//         </div>

//         <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-12 text-center">
//           Explore {department?.name}
//         </h1>

//         {degrees.length === 0 ? (
//           <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl p-12 text-center shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
//             <p className="text-xl text-gray-600 dark:text-gray-400">
//               No degrees available in this department yet.
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {degrees.map((degree) => (
//               <div
//                 key={degree.id}
//                 className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl
//                           hover:shadow-2xl hover:scale-[1.03] transition-all duration-300
//                           border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
//               >
//                 <div className="p-8">
//                   <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
//                     {degree.name}
//                   </h3>
//                   <p className="text-gray-600 dark:text-gray-300 mb-2">
//                     <span className="font-semibold">Duration:</span>{" "}
//                     {degree.duration} years
//                   </p>
//                   <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3">
//                     {degree.description}
//                   </p>
//                   <Link
//                     to={`/student/explore-degree/${degree.id}`}
//                     className="block w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
//                               text-white text-center py-4 rounded-2xl font-bold shadow-md transition-all duration-300"
//                   >
//                     Explore Degree →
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

// export default ExploreDepartment;

// src/pages/ExploreDepartment.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const ExploreDepartment = () => {
  const { departmentId } = useParams();
  const [department, setDepartment] = useState(null);
  const [degrees, setDegrees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDepartmentDetails();
    fetchDegrees();
  }, [departmentId]);

  const fetchDepartmentDetails = async () => {
    try {
      const data = await studentService.getDepartmentById(departmentId);
      setDepartment(data);
    } catch (err) {
      console.error("Failed to fetch department:", err);
    }
  };

  const fetchDegrees = async () => {
    try {
      const data = await studentService.getDegreesByDepartment(departmentId);
      setDegrees(data);
    } catch (err) {
      setError("Failed to load degrees.");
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
            to={`/student/explore-university/${department?.university?.id}`}
            className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
          >
            ← Back to University
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Explore {department?.name}
        </h1>

        {degrees.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 text-center shadow-lg">
            <p className="text-gray-600 dark:text-gray-400">
              No degrees available in this department yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {degrees.map((degree) => (
              <div
                key={degree.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden"
              >
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {degree.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">
                    <span className="font-medium">Duration:</span>{" "}
                    {degree.duration} years
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                    {degree.description}
                  </p>
                  <Link
                    to={`/student/explore-degree/${degree.id}`}
                    className="block w-full bg-indigo-600 hover:bg-indigo-700 text-white text-center py-2 px-4 rounded-lg font-medium transition-colors"
                  >
                    Explore Degree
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

export default ExploreDepartment;
