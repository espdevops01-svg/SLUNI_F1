// // src/pages/PurchasedKuppis.jsx
// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import studentService from "../services/studentService";
// import LoadingSpinner from "../components/LoadingSpinner";

// const PurchasedKuppis = () => {
//   const [purchasedKuppis, setPurchasedKuppis] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchPurchasedKuppis = async () => {
//       try {
//         const data = await studentService.getPurchasedKuppis();
//         setPurchasedKuppis(data);
//       } catch (err) {
//         console.error("Failed to fetch purchased kuppis:", err);
//         setError("Couldn't load your purchased kuppis right now.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchPurchasedKuppis();
//   }, []);

//   if (loading) return <LoadingSpinner />;

//   if (error) {
//     return (
//       <div className="container mx-auto px-4 py-12 text-center">
//         <p className="text-red-600 text-lg">{error}</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 py-12">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
//         <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-10 text-center">
//           My Purchased Kuppis
//         </h1>

//         {purchasedKuppis.length === 0 ? (
//           <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl p-10 text-center shadow-xl border border-gray-200/50 dark:border-gray-700/50">
//             <p className="text-xl text-gray-600 dark:text-gray-400">
//               You haven't purchased any kuppis yet.
//               <br />
//               <Link
//                 to="/student/my-university-subjects"
//                 className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
//               >
//                 Start exploring now →
//               </Link>
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {purchasedKuppis.map((kuppi) => (
//               <div
//                 key={kuppi.id}
//                 className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-xl
//                           hover:shadow-2xl hover:scale-[1.02] transition-all duration-300
//                           border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
//               >
//                 {/* Image */}
//                 <div className="h-56 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
//                   {kuppi.imageUrl ? (
//                     <img
//                       src={kuppi.imageUrl}
//                       alt={kuppi.title}
//                       className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
//                     />
//                   ) : (
//                     <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
//                       <svg
//                         className="w-20 h-20"
//                         fill="none"
//                         viewBox="0 0 24 24"
//                         stroke="currentColor"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={1.5}
//                           d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
//                         />
//                       </svg>
//                     </div>
//                   )}
//                 </div>

//                 <div className="p-6">
//                   <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
//                     {kuppi.title}
//                   </h3>
//                   <p className="text-gray-600 dark:text-gray-300 mb-2">
//                     <span className="font-semibold">Tutor:</span>{" "}
//                     {kuppi.tutorFullName}
//                   </p>
//                   <p className="text-gray-600 dark:text-gray-300 mb-4">
//                     <span className="font-semibold">Subject:</span>{" "}
//                     {kuppi.subjectName}
//                   </p>

//                   <div className="flex gap-4">
//                     <Link
//                       to={`/student/kuppi/${kuppi.id}`}
//                       className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-center py-3 rounded-xl font-medium transition-colors"
//                     >
//                       View Details
//                     </Link>
//                     <Link
//                       to={`/student/purchased-kuppi/${kuppi.id}/questions`}
//                       className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-center py-3 rounded-xl font-medium transition-colors"
//                     >
//                       Ask Question
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default PurchasedKuppis;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const PurchasedKuppis = () => {
  const [purchasedKuppis, setPurchasedKuppis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPurchasedKuppis = async () => {
      try {
        const data = await studentService.getPurchasedKuppis();
        setPurchasedKuppis(data);
      } catch (err) {
        console.error("Failed to fetch purchased kuppis:", err);
        setError("Couldn't load your purchased kuppis right now.");
      } finally {
        setLoading(false);
      }
    };
    fetchPurchasedKuppis();
  }, []);

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-red-600 text-lg font-medium">{error}</p>
      </div>
    );
  }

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
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 text-center">
            My Purchased Kuppis
          </h1>
        </div>

        {purchasedKuppis.length === 0 ? (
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
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
              You haven't purchased any kuppis yet.
            </p>
            <Link
              to="/student/my-university-subjects"
              className="inline-flex items-center bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                       text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Start exploring now →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {purchasedKuppis.map((kuppi) => (
              <div
                key={kuppi.id}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl 
                          hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 
                          border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
              >
                {/* Image */}
                <div className="h-56 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
                  {kuppi.imageUrl ? (
                    <img
                      src={kuppi.imageUrl}
                      alt={kuppi.title}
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
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 line-clamp-2">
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
                  <p className="text-gray-600 dark:text-gray-300 mb-6 flex items-center">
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
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      />
                    </svg>
                    Subject: {kuppi.subjectName}
                  </p>

                  <div className="flex gap-4">
                    <Link
                      to={`/student/kuppi/${kuppi.id}`}
                      className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                               text-white text-center py-3 rounded-2xl font-bold shadow-lg transition-all"
                    >
                      View Details
                    </Link>
                    <Link
                      to={`/student/purchased-kuppi/${kuppi.id}/questions`}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 
                               text-white text-center py-3 rounded-2xl font-bold shadow-lg transition-all"
                    >
                      Ask Question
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

export default PurchasedKuppis;
