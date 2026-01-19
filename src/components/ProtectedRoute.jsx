// // import React from "react";
// // import { Navigate, useLocation } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";

// // const ProtectedRoute = ({ children, adminOnly = false }) => {
// //   const { isAuthenticated, isAdmin, loading } = useAuth();
// //   const location = useLocation();

// //   if (loading) {
// //     return (
// //       <div className="flex justify-center items-center h-screen">
// //         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
// //       </div>
// //     );
// //   }

// //   if (!isAuthenticated) {
// //     return <Navigate to="/login" state={{ from: location }} replace />;
// //   }

// //   if (adminOnly && !isAdmin) {
// //     return <Navigate to="/unauthorized" replace />;
// //   }

// //   return children;
// // };

// // export default ProtectedRoute;

// // src/components/ProtectedRoute.jsx
// import React from "react";
// import { Navigate, useLocation } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";

// const ProtectedRoute = ({ children, adminOnly = false, tutorOnly = false }) => {
//   const { isAuthenticated, isAdmin, isTutor, loading } = useAuth();
//   const location = useLocation();

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   if (!isAuthenticated) {
//     return <Navigate to="/login" state={{ from: location }} replace />;
//   }

//   if (adminOnly && !isAdmin) {
//     return <Navigate to="/unauthorized" replace />;
//   }

//   if (tutorOnly && !isTutor) {
//     return <Navigate to="/unauthorized" replace />;
//   }

//   return children;
// };

// export default ProtectedRoute;

// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";

const ProtectedRoute = ({
  children,
  adminOnly = false,
  tutorOnly = false,
  studentOnly = false,
}) => {
  const { isAuthenticated, isAdmin, isTutor, isStudent, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/unauthorized" replace />;
  }

  if (tutorOnly && !isTutor) {
    return <Navigate to="/unauthorized" replace />;
  }

  if (studentOnly && !isStudent) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
