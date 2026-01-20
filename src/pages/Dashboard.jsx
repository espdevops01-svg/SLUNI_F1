// // // import React from "react";
// // // import { useAuth } from "../utils/AuthContext";

// // // const Dashboard = () => {
// // //   const { user, isAdmin } = useAuth();

// // //   return (
// // //     <div className="container mx-auto px-4 py-8">
// // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// // //         Welcome, {user?.email}
// // //       </h1>

// // //       <div className="bg-white shadow-md rounded-lg p-6">
// // //         <h2 className="text-xl font-semibold text-gray-700 mb-4">
// // //           Your Dashboard
// // //         </h2>

// // //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // //           {isAdmin && (
// // //             <div className="bg-blue-50 p-4 rounded-lg">
// // //               <h3 className="text-lg font-medium text-blue-800 mb-2">
// // //                 Admin Panel
// // //               </h3>
// // //               <p className="text-blue-600 mb-4">
// // //                 Manage universities, departments, degrees, and more.
// // //               </p>
// // //               <a
// // //                 href="/master-data"
// // //                 className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
// // //               >
// // //                 Go to Admin Panel
// // //               </a>
// // //             </div>
// // //           )}

// // //           <div className="bg-green-50 p-4 rounded-lg">
// // //             <h3 className="text-lg font-medium text-green-800 mb-2">Profile</h3>
// // //             <p className="text-green-600 mb-4">
// // //               View and update your profile information.
// // //             </p>
// // //             <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
// // //               View Profile
// // //             </button>
// // //           </div>

// // //           <div className="bg-purple-50 p-4 rounded-lg">
// // //             <h3 className="text-lg font-medium text-purple-800 mb-2">
// // //               Settings
// // //             </h3>
// // //             <p className="text-purple-600 mb-4">
// // //               Manage your account settings and preferences.
// // //             </p>
// // //             <button className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
// // //               Settings
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Dashboard;

// // // src/pages/Dashboard.jsx
// // import React from "react";
// // import { Link } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";

// // const Dashboard = () => {
// //   const { user, isAdmin } = useAuth();
// //   const isTutor = user?.role === "TUTOR";

// //   return (
// //     <div className="container mx-auto px-4 py-8">
// //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// //         Welcome, {user?.email}
// //       </h1>
// //       <div className="bg-white shadow-md rounded-lg p-6">
// //         <h2 className="text-xl font-semibold text-gray-700 mb-4">
// //           Your Dashboard
// //         </h2>
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //           {isAdmin && (
// //             <div className="bg-blue-50 p-4 rounded-lg">
// //               <h3 className="text-lg font-medium text-blue-800 mb-2">
// //                 Admin Panel
// //               </h3>
// //               <p className="text-blue-600 mb-4">
// //                 Manage universities, departments, degrees, and more.
// //               </p>
// //               <Link
// //                 to="/master-data"
// //                 className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
// //               >
// //                 Go to Admin Panel
// //               </Link>
// //             </div>
// //           )}

// //           {isTutor && (
// //             <div className="bg-green-50 p-4 rounded-lg">
// //               <h3 className="text-lg font-medium text-green-800 mb-2">
// //                 Tutor Dashboard
// //               </h3>
// //               <p className="text-green-600 mb-4">
// //                 Manage your Kuppis, view earnings, and answer student questions.
// //               </p>
// //               <Link
// //                 to="/tutor/dashboard"
// //                 className="inline-block bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
// //               >
// //                 Go to Tutor Dashboard
// //               </Link>
// //             </div>
// //           )}

// //           <div className="bg-purple-50 p-4 rounded-lg">
// //             <h3 className="text-lg font-medium text-purple-800 mb-2">
// //               Profile
// //             </h3>
// //             <p className="text-purple-600 mb-4">
// //               View and update your profile information.
// //             </p>
// //             <button className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
// //               View Profile
// //             </button>
// //           </div>

// //           <div className="bg-gray-50 p-4 rounded-lg">
// //             <h3 className="text-lg font-medium text-gray-800 mb-2">Settings</h3>
// //             <p className="text-gray-600 mb-4">
// //               Manage your account settings and preferences.
// //             </p>
// //             <button className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700">
// //               Settings
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Dashboard;

// // src/pages/Dashboard.jsx
// import React, { useEffect } from "react";
// import { Navigate } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";

// const Dashboard = () => {
//   const { user, isAdmin, isTutor, isStudent } = useAuth();

//   // Redirect based on user role
//   if (isStudent) {
//     return <Navigate to="/student/dashboard" replace />;
//   }

//   if (isAdmin) {
//     return <Navigate to="/master-data" replace />;
//   }

//   if (isTutor) {
//     return <Navigate to="/tutor/dashboard" replace />;
//   }

//   return <div>Loading...</div>;
// };

// export default Dashboard;

// src/pages/Dashboard.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";

const Dashboard = () => {
  const { user, isAdmin, isTutor, isStudent } = useAuth();

  // Redirect based on role
  if (isStudent) return <Navigate to="/student/dashboard" replace />;
  if (isAdmin) return <Navigate to="/master-data" replace />;
  if (isTutor) return <Navigate to="/tutor/dashboard" replace />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
      <div className="text-center p-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl max-w-lg mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          Welcome to SLuni!
        </h1>
        <p className="text-xl text-gray-700 dark:text-gray-300 mb-8">
          Please log in to access your personalized dashboard.
        </p>
        <Link
          to="/login"
          className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                   text-white font-bold py-4 px-10 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300"
        >
          Login Now
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
