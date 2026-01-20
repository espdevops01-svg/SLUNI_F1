// // // // // // // import React from "react";
// // // // // // // import { Link, useNavigate } from "react-router-dom";
// // // // // // // import { useAuth } from "../utils/AuthContext";

// // // // // // // const Navbar = () => {
// // // // // // //   const { user, logout, isAdmin } = useAuth();
// // // // // // //   const navigate = useNavigate();

// // // // // // //   const handleLogout = () => {
// // // // // // //     logout();
// // // // // // //     navigate("/login");
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <nav className="bg-blue-600 text-white shadow-lg">
// // // // // // //       <div className="container mx-auto px-4">
// // // // // // //         <div className="flex justify-between items-center py-4">
// // // // // // //           <div className="flex items-center">
// // // // // // //             <Link to="/" className="text-xl font-bold">
// // // // // // //               SLuni
// // // // // // //             </Link>
// // // // // // //           </div>

// // // // // // //           <div className="flex items-center space-x-4">
// // // // // // //             {user ? (
// // // // // // //               <>
// // // // // // //                 <span className="text-sm">
// // // // // // //                   {user.email} ({user.role})
// // // // // // //                 </span>
// // // // // // //                 {isAdmin && (
// // // // // // //                   <Link
// // // // // // //                     to="/master-data"
// // // // // // //                     className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // // // // // //                   >
// // // // // // //                     Admin Panel
// // // // // // //                   </Link>
// // // // // // //                 )}
// // // // // // //                 <button
// // // // // // //                   onClick={handleLogout}
// // // // // // //                   className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm font-medium"
// // // // // // //                 >
// // // // // // //                   Logout
// // // // // // //                 </button>
// // // // // // //               </>
// // // // // // //             ) : (
// // // // // // //               <>
// // // // // // //                 <Link
// // // // // // //                   to="/login"
// // // // // // //                   className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // // // // // //                 >
// // // // // // //                   Login
// // // // // // //                 </Link>
// // // // // // //                 <Link
// // // // // // //                   to="/register"
// // // // // // //                   className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // // // // // //                 >
// // // // // // //                   Register
// // // // // // //                 </Link>
// // // // // // //               </>
// // // // // // //             )}
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </nav>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default Navbar;

// // // // // // import React from "react";
// // // // // // import { Link, useNavigate } from "react-router-dom";
// // // // // // import { useAuth } from "../utils/AuthContext";

// // // // // // const Navbar = () => {
// // // // // //   const { user, logout, isAdmin } = useAuth();
// // // // // //   const navigate = useNavigate();

// // // // // //   const handleLogout = () => {
// // // // // //     logout();
// // // // // //     navigate("/login");
// // // // // //   };

// // // // // //   return (
// // // // // //     <nav className="bg-blue-600 text-white shadow-lg">
// // // // // //       <div className="container mx-auto px-4">
// // // // // //         <div className="flex justify-between items-center py-4">
// // // // // //           <div className="flex items-center">
// // // // // //             <Link to="/" className="text-xl font-bold">
// // // // // //               SLuni
// // // // // //             </Link>
// // // // // //           </div>

// // // // // //           <div className="flex items-center space-x-4">
// // // // // //             {user ? (
// // // // // //               <>
// // // // // //                 <span className="text-sm">
// // // // // //                   {user.email} ({user.role})
// // // // // //                 </span>
// // // // // //                 {isAdmin && (
// // // // // //                   <Link
// // // // // //                     to="/master-data"
// // // // // //                     className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // // // // //                   >
// // // // // //                     Admin Panel
// // // // // //                   </Link>
// // // // // //                 )}
// // // // // //                 <button
// // // // // //                   onClick={handleLogout}
// // // // // //                   className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm font-medium"
// // // // // //                 >
// // // // // //                   Logout
// // // // // //                 </button>
// // // // // //               </>
// // // // // //             ) : (
// // // // // //               <>
// // // // // //                 <Link
// // // // // //                   to="/login"
// // // // // //                   className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // // // // //                 >
// // // // // //                   Login
// // // // // //                 </Link>
// // // // // //                 <Link
// // // // // //                   to="/register"
// // // // // //                   className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // // // // //                 >
// // // // // //                   Register
// // // // // //                 </Link>
// // // // // //               </>
// // // // // //             )}
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </nav>
// // // // // //   );
// // // // // // };

// // // // // // export default Navbar;

// // // // // import React from "react";
// // // // // import { Link, useNavigate } from "react-router-dom";
// // // // // import { useAuth } from "../utils/AuthContext";

// // // // // const Navbar = () => {
// // // // //   const { user, logout, isAdmin } = useAuth();
// // // // //   const navigate = useNavigate();

// // // // //   const handleLogout = () => {
// // // // //     logout();
// // // // //     navigate("/login");
// // // // //   };

// // // // //   return (
// // // // //     <nav className="bg-blue-600 text-white shadow-lg">
// // // // //       <div className="container mx-auto px-4">
// // // // //         <div className="flex justify-between items-center py-4">
// // // // //           <div className="flex items-center">
// // // // //             <Link to="/" className="text-xl font-bold">
// // // // //               SLuni
// // // // //             </Link>
// // // // //           </div>

// // // // //           <div className="flex items-center space-x-4">
// // // // //             {user ? (
// // // // //               <>
// // // // //                 <span className="text-sm">
// // // // //                   {user.email} ({user.role})
// // // // //                 </span>
// // // // //                 {isAdmin && (
// // // // //                   <Link
// // // // //                     to="/master-data"
// // // // //                     className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // // // //                   >
// // // // //                     Admin Panel
// // // // //                   </Link>
// // // // //                 )}
// // // // //                 <button
// // // // //                   onClick={handleLogout}
// // // // //                   className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm font-medium"
// // // // //                 >
// // // // //                   Logout
// // // // //                 </button>
// // // // //               </>
// // // // //             ) : (
// // // // //               <>
// // // // //                 <Link
// // // // //                   to="/login"
// // // // //                   className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // // // //                 >
// // // // //                   Login
// // // // //                 </Link>
// // // // //                 <Link
// // // // //                   to="/register"
// // // // //                   className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // // // //                 >
// // // // //                   Register
// // // // //                 </Link>
// // // // //                 <Link
// // // // //                   to="/apply-tutor"
// // // // //                   className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md text-sm font-medium"
// // // // //                 >
// // // // //                   Apply as Tutor
// // // // //                 </Link>
// // // // //               </>
// // // // //             )}
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>
// // // // //     </nav>
// // // // //   );
// // // // // };

// // // // // export default Navbar;

// // // // // src/components/Navbar.js
// // // // import React from "react";
// // // // import { Link, useNavigate } from "react-router-dom";
// // // // import { useAuth } from "../utils/AuthContext";

// // // // const Navbar = () => {
// // // //   const { user, logout, isAdmin } = useAuth();
// // // //   const navigate = useNavigate();

// // // //   const handleLogout = () => {
// // // //     logout();
// // // //     navigate("/login");
// // // //   };

// // // //   return (
// // // //     <nav className="bg-blue-600 text-white shadow-lg">
// // // //       <div className="container mx-auto px-4">
// // // //         <div className="flex justify-between items-center py-4">
// // // //           <div className="flex items-center">
// // // //             <Link to="/" className="text-xl font-bold">
// // // //               SLuni
// // // //             </Link>
// // // //           </div>
// // // //           <div className="flex items-center space-x-4">
// // // //             {user ? (
// // // //               <>
// // // //                 <span className="text-sm">
// // // //                   {user.email} ({user.role})
// // // //                 </span>
// // // //                 {isAdmin && (
// // // //                   <Link
// // // //                     to="/master-data"
// // // //                     className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // // //                   >
// // // //                     Admin Panel
// // // //                   </Link>
// // // //                 )}
// // // //                 <button
// // // //                   onClick={handleLogout}
// // // //                   className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm font-medium"
// // // //                 >
// // // //                   Logout
// // // //                 </button>
// // // //               </>
// // // //             ) : null}
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </nav>
// // // //   );
// // // // };

// // // // export default Navbar;

// // // // src/components/Navbar.jsx
// // // import React from "react";
// // // import { Link, useNavigate } from "react-router-dom";
// // // import { useAuth } from "../utils/AuthContext";

// // // const Navbar = () => {
// // //   const { user, logout, isAdmin } = useAuth();
// // //   const navigate = useNavigate();

// // //   const handleLogout = () => {
// // //     logout();
// // //     navigate("/login");
// // //   };

// // //   return (
// // //     <nav className="bg-blue-600 text-white shadow-lg">
// // //       <div className="container mx-auto px-4">
// // //         <div className="flex justify-between items-center py-4">
// // //           <div className="flex items-center">
// // //             <Link to="/" className="text-xl font-bold">
// // //               SLuni
// // //             </Link>
// // //           </div>
// // //           <div className="flex items-center space-x-4">
// // //             {user ? (
// // //               <>
// // //                 <span className="text-sm">
// // //                   {user.email} ({user.role})
// // //                 </span>

// // //                 {isAdmin && (
// // //                   <Link
// // //                     to="/master-data"
// // //                     className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // //                   >
// // //                     Admin Panel
// // //                   </Link>
// // //                 )}

// // //                 {user.role === "TUTOR" && (
// // //                   <>
// // //                     <Link
// // //                       to="/tutor/dashboard"
// // //                       className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // //                     >
// // //                       Tutor Dashboard
// // //                     </Link>
// // //                   </>
// // //                 )}

// // //                 <button
// // //                   onClick={handleLogout}
// // //                   className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm font-medium"
// // //                 >
// // //                   Logout
// // //                 </button>
// // //               </>
// // //             ) : null}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </nav>
// // //   );
// // // };

// // // export default Navbar;

// // // src/components/Navbar.jsx
// // import React from "react";
// // import { Link, useNavigate } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";

// // const Navbar = () => {
// //   const { user, logout, isAdmin, isTutor, isStudent } = useAuth();
// //   const navigate = useNavigate();

// //   const handleLogout = () => {
// //     logout();
// //     navigate("/login");
// //   };

// //   return (
// //     <nav className="bg-blue-600 text-white shadow-lg">
// //       <div className="container mx-auto px-4">
// //         <div className="flex justify-between items-center py-4">
// //           <div className="flex items-center">
// //             <Link to="/" className="text-xl font-bold">
// //               SLuni
// //             </Link>
// //           </div>
// //           <div className="flex items-center space-x-4">
// //             {user ? (
// //               <>
// //                 <span className="text-sm">
// //                   {user.email} ({user.role})
// //                 </span>
// //                 {isAdmin && (
// //                   <Link
// //                     to="/master-data"
// //                     className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// //                   >
// //                     Admin Panel
// //                   </Link>
// //                 )}
// //                 {isTutor && (
// //                   <>
// //                     <Link
// //                       to="/tutor/dashboard"
// //                       className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// //                     >
// //                       Tutor Dashboard
// //                     </Link>
// //                   </>
// //                 )}
// //                 {isStudent && (
// //                   <>
// //                     <Link
// //                       to="/student/dashboard"
// //                       className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// //                     >
// //                       Student Dashboard
// //                     </Link>
// //                   </>
// //                 )}
// //                 <button
// //                   onClick={handleLogout}
// //                   className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm font-medium"
// //                 >
// //                   Logout
// //                 </button>
// //               </>
// //             ) : null}
// //           </div>
// //         </div>
// //       </div>
// //     </nav>
// //   );
// // };

// // export default Navbar;

// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";

// const Navbar = () => {
//   const { user, logout, isAdmin, isTutor, isStudent } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl backdrop-blur-lg">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center py-4">
//           <div className="flex items-center">
//             <Link to="/" className="text-2xl font-bold flex items-center">
//               <svg
//                 className="w-8 h-8 mr-2"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
//                 />
//               </svg>
//               SLuni
//             </Link>
//           </div>
//           <div className="flex items-center space-x-4">
//             {user ? (
//               <>
//                 <div className="hidden md:flex items-center bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-2">
//                   <svg
//                     className="w-5 h-5 mr-2"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
//                     />
//                   </svg>
//                   <span className="text-sm font-medium">
//                     {user.email} ({user.role})
//                   </span>
//                 </div>
//                 {isAdmin && (
//                   <Link
//                     to="/master-data"
//                     className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-2xl text-sm font-medium transition-all flex items-center"
//                   >
//                     <svg
//                       className="w-5 h-5 mr-2"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
//                       />
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
//                       />
//                     </svg>
//                     Admin Panel
//                   </Link>
//                 )}
//                 {isTutor && (
//                   <>
//                     <Link
//                       to="/tutor/dashboard"
//                       className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-2xl text-sm font-medium transition-all flex items-center"
//                     >
//                       <svg
//                         className="w-5 h-5 mr-2"
//                         fill="none"
//                         viewBox="0 0 24 24"
//                         stroke="currentColor"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
//                         />
//                       </svg>
//                       Tutor Dashboard
//                     </Link>
//                   </>
//                 )}
//                 {isStudent && (
//                   <>
//                     <Link
//                       to="/student/dashboard"
//                       className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-2xl text-sm font-medium transition-all flex items-center"
//                     >
//                       <svg
//                         className="w-5 h-5 mr-2"
//                         fill="none"
//                         viewBox="0 0 24 24"
//                         stroke="currentColor"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
//                         />
//                       </svg>
//                       Student Dashboard
//                     </Link>
//                   </>
//                 )}
//                 <button
//                   onClick={handleLogout}
//                   className="bg-red-500/80 hover:bg-red-600/80 backdrop-blur-sm px-4 py-2 rounded-2xl text-sm font-medium transition-all flex items-center"
//                 >
//                   <svg
//                     className="w-5 h-5 mr-2"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
//                     />
//                   </svg>
//                   Logout
//                 </button>
//               </>
//             ) : null}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";

const Navbar = () => {
  const { user, logout, isAdmin, isTutor, isStudent } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl backdrop-blur-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold flex items-center">
              <svg
                className="w-8 h-8 mr-2"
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
              SLUNI..LK
            </Link>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                {/* User Info (hidden on mobile) */}
                <div className="hidden md:flex items-center bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-2">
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
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  <span className="text-sm font-medium">
                    {user.email} ({user.role})
                  </span>
                </div>

                {/* Admin Link */}
                {isAdmin && (
                  <Link
                    to="/master-data"
                    className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-2xl text-sm font-medium transition-all flex items-center"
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
                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    Admin Panel
                  </Link>
                )}

                {/* Tutor Dashboard Link */}
                {isTutor && (
                  <Link
                    to="/tutor/dashboard"
                    className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-2xl text-sm font-medium transition-all flex items-center"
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
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    Tutor Dashboard
                  </Link>
                )}

                {/* Student Dashboard Link */}
                {isStudent && (
                  <Link
                    to="/student/dashboard"
                    className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-2xl text-sm font-medium transition-all flex items-center"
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
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    Student Dashboard
                  </Link>
                )}

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="bg-red-500/80 hover:bg-red-600/80 backdrop-blur-sm px-4 py-2 rounded-2xl text-sm font-medium transition-all flex items-center"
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
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                  Logout
                </button>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
