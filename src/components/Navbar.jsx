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
// // // // //               </>
// // // // //             )}
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>
// // // // //     </nav>
// // // // //   );
// // // // // };

// // // // // export default Navbar;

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
// // // //             ) : (
// // // //               <>
// // // //                 <Link
// // // //                   to="/login"
// // // //                   className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // // //                 >
// // // //                   Login
// // // //                 </Link>
// // // //                 <Link
// // // //                   to="/register"
// // // //                   className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // // //                 >
// // // //                   Register
// // // //                 </Link>
// // // //               </>
// // // //             )}
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </nav>
// // // //   );
// // // // };

// // // // export default Navbar;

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
// // //                 <button
// // //                   onClick={handleLogout}
// // //                   className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm font-medium"
// // //                 >
// // //                   Logout
// // //                 </button>
// // //               </>
// // //             ) : (
// // //               <>
// // //                 <Link
// // //                   to="/login"
// // //                   className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // //                 >
// // //                   Login
// // //                 </Link>
// // //                 <Link
// // //                   to="/register"
// // //                   className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
// // //                 >
// // //                   Register
// // //                 </Link>
// // //                 <Link
// // //                   to="/apply-tutor"
// // //                   className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md text-sm font-medium"
// // //                 >
// // //                   Apply as Tutor
// // //                 </Link>
// // //               </>
// // //             )}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </nav>
// // //   );
// // // };

// // // export default Navbar;

// // // src/components/Navbar.js
// // import React from "react";
// // import { Link, useNavigate } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";

// // const Navbar = () => {
// //   const { user, logout, isAdmin } = useAuth();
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

// // src/components/Navbar.jsx
// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";

// const Navbar = () => {
//   const { user, logout, isAdmin } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <nav className="bg-blue-600 text-white shadow-lg">
//       <div className="container mx-auto px-4">
//         <div className="flex justify-between items-center py-4">
//           <div className="flex items-center">
//             <Link to="/" className="text-xl font-bold">
//               SLuni
//             </Link>
//           </div>
//           <div className="flex items-center space-x-4">
//             {user ? (
//               <>
//                 <span className="text-sm">
//                   {user.email} ({user.role})
//                 </span>

//                 {isAdmin && (
//                   <Link
//                     to="/master-data"
//                     className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
//                   >
//                     Admin Panel
//                   </Link>
//                 )}

//                 {user.role === "TUTOR" && (
//                   <>
//                     <Link
//                       to="/tutor/dashboard"
//                       className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
//                     >
//                       Tutor Dashboard
//                     </Link>
//                   </>
//                 )}

//                 <button
//                   onClick={handleLogout}
//                   className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm font-medium"
//                 >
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
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";

const Navbar = () => {
  const { user, logout, isAdmin, isTutor, isStudent } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold">
              SLuni
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-sm">
                  {user.email} ({user.role})
                </span>
                {isAdmin && (
                  <Link
                    to="/master-data"
                    className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
                  >
                    Admin Panel
                  </Link>
                )}
                {isTutor && (
                  <>
                    <Link
                      to="/tutor/dashboard"
                      className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
                    >
                      Tutor Dashboard
                    </Link>
                  </>
                )}
                {isStudent && (
                  <>
                    <Link
                      to="/student/dashboard"
                      className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
                    >
                      Student Dashboard
                    </Link>
                  </>
                )}
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm font-medium"
                >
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
