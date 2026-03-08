// // // // src/pages/ExploreDegree.jsx
// // // import React, { useState, useEffect } from "react";
// // // import { useParams, Link } from "react-router-dom";
// // // import studentService from "../services/studentService";
// // // import LoadingSpinner from "../components/LoadingSpinner";

// // // const ExploreDegree = () => {
// // //   const { degreeId } = useParams();
// // //   const [degree, setDegree] = useState(null);
// // //   const [academicYears, setAcademicYears] = useState([1, 2, 3, 4, 5]); // Default academic years
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");

// // //   useEffect(() => {
// // //     fetchDegreeDetails();
// // //   }, [degreeId]);

// // //   const fetchDegreeDetails = async () => {
// // //     try {
// // //       const data = await studentService.getDegreeById(degreeId);
// // //       setDegree(data);
// // //     } catch (err) {
// // //       setError("Failed to fetch degree details. Please try again.");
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
// // //           to={`/student/explore-department/${degree?.department?.id}`}
// // //           className="text-blue-600 hover:underline"
// // //         >
// // //           ← Back to Department
// // //         </Link>
// // //       </div>

// // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// // //         Explore {degree?.name}
// // //       </h1>

// // //       <div className="bg-white shadow-lg rounded-xl p-6">
// // //         <h2 className="text-xl font-bold text-gray-800 mb-4">
// // //           Select Academic Year
// // //         </h2>

// // //         <div className="grid grid-cols-5 gap-4 mb-6">
// // //           {academicYears.map((year) => (
// // //             <Link
// // //               key={year}
// // //               to={`/student/explore-academic-year/${degreeId}/${year}`}
// // //               className="bg-blue-600 text-white text-center py-4 px-4 rounded-lg hover:bg-blue-700 font-bold text-lg"
// // //             >
// // //               {year}
// // //               {getOrdinalSuffix(year)} Year
// // //             </Link>
// // //           ))}
// // //         </div>
// // //       </div>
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

// // // export default ExploreDegree;

// // // src/pages/ExploreDegree.jsx
// // import React, { useState, useEffect } from "react";
// // import { useParams, Link } from "react-router-dom";
// // import studentService from "../services/studentService";
// // import LoadingSpinner from "../components/LoadingSpinner";

// // const ExploreDegree = () => {
// //   const { degreeId } = useParams();
// //   const [degree, setDegree] = useState(null);
// //   const [academicYears, setAcademicYears] = useState([1, 2, 3, 4, 5]); // Default academic years
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     fetchDegreeDetails();
// //   }, [degreeId]);

// //   const fetchDegreeDetails = async () => {
// //     try {
// //       const data = await studentService.getDegreeById(degreeId);
// //       setDegree(data);
// //     } catch (err) {
// //       setError("Failed to fetch degree details. Please try again.");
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
// //           to={`/student/explore-department/${degree?.department?.id}`}
// //           className="text-blue-600 hover:underline"
// //         >
// //           ← Back to Department
// //         </Link>
// //       </div>

// //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// //         Explore {degree?.name}
// //       </h1>

// //       <div className="bg-white shadow-lg rounded-xl p-6">
// //         <h2 className="text-xl font-bold text-gray-800 mb-4">
// //           Select Academic Year
// //         </h2>
// //         <div className="grid grid-cols-5 gap-4 mb-6">
// //           {academicYears.map((year) => (
// //             <Link
// //               key={year}
// //               to={`/student/explore-academic-year/${degreeId}/${year}`}
// //               className="bg-blue-600 text-white text-center py-4 px-4 rounded-lg hover:bg-blue-700 font-bold text-lg"
// //             >
// //               {year}
// //               {getOrdinalSuffix(year)} Year
// //             </Link>
// //           ))}
// //         </div>
// //       </div>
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

// // export default ExploreDegree;

// // src/pages/ExploreDegree.jsx
// import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import studentService from "../services/studentService";
// import LoadingSpinner from "../components/LoadingSpinner";

// const ExploreDegree = () => {
//   const { degreeId } = useParams();
//   const [degree, setDegree] = useState(null);
//   const [academicYears] = useState([1, 2, 3, 4, 5]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchDegreeDetails = async () => {
//       try {
//         const data = await studentService.getDegreeById(degreeId);
//         setDegree(data);
//       } catch (err) {
//         setError("Failed to load degree details.");
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchDegreeDetails();
//   }, [degreeId]);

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
//             to={`/student/explore-department/${degree?.department?.id}`}
//             className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
//           >
//             ← Back to Department
//           </Link>
//         </div>

//         <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-12 text-center">
//           Explore {degree?.name}
//         </h1>

//         <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl p-10 shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
//           <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
//             Select Your Academic Year
//           </h2>

//           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
//             {academicYears.map((year) => (
//               <Link
//                 key={year}
//                 to={`/student/explore-academic-year/${degreeId}/${year}`}
//                 className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
//                          text-white text-center py-8 px-6 rounded-2xl shadow-xl transform hover:scale-105
//                          transition-all duration-300 font-bold text-xl flex items-center justify-center"
//               >
//                 {year}
//                 {getOrdinalSuffix(year)} Year
//               </Link>
//             ))}
//           </div>
//         </div>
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

// export default ExploreDegree;

// src/pages/ExploreDegree.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const ExploreDegree = () => {
  const { degreeId } = useParams();
  const [degree, setDegree] = useState(null);
  const [academicYears] = useState([1, 2, 3, 4, 5]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDegreeDetails = async () => {
      try {
        const data = await studentService.getDegreeById(degreeId);
        setDegree(data);
      } catch (err) {
        setError("Failed to load degree details.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDegreeDetails();
  }, [degreeId]);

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
            to={`/student/explore-department/${degree?.department?.id}`}
            className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
          >
            ← Back to Department
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Explore {degree?.name}
        </h1>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Select Academic Year
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {academicYears.map((year) => (
              <Link
                key={year}
                to={`/student/explore-academic-year/${degreeId}/${year}`}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-center py-4 px-4 rounded-lg font-medium transition-colors"
              >
                {year}
                {getOrdinalSuffix(year)} Year
              </Link>
            ))}
          </div>
        </div>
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

export default ExploreDegree;
