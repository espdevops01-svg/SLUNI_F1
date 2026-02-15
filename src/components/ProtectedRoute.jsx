// // // import React from "react";
// // // import { Navigate, useLocation } from "react-router-dom";
// // // import { useAuth } from "../utils/AuthContext";

// // // const ProtectedRoute = ({ children, adminOnly = false }) => {
// // //   const { isAuthenticated, isAdmin, loading } = useAuth();
// // //   const location = useLocation();

// // //   if (loading) {
// // //     return (
// // //       <div className="flex justify-center items-center h-screen">
// // //         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
// // //       </div>
// // //     );
// // //   }

// // //   if (!isAuthenticated) {
// // //     return <Navigate to="/login" state={{ from: location }} replace />;
// // //   }

// // //   if (adminOnly && !isAdmin) {
// // //     return <Navigate to="/unauthorized" replace />;
// // //   }

// // //   return children;
// // // };

// // // export default ProtectedRoute;

// // // src/components/ProtectedRoute.jsx
// // import React from "react";
// // import { Navigate, useLocation } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";

// // const ProtectedRoute = ({ children, adminOnly = false, tutorOnly = false }) => {
// //   const { isAuthenticated, isAdmin, isTutor, loading } = useAuth();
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

// //   if (tutorOnly && !isTutor) {
// //     return <Navigate to="/unauthorized" replace />;
// //   }

// //   return children;
// // };

// // export default ProtectedRoute;

// // src/components/ProtectedRoute.jsx
// import React from "react";
// import { Navigate, useLocation } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";

// const ProtectedRoute = ({
//   children,
//   adminOnly = false,
//   tutorOnly = false,
//   studentOnly = false,
// }) => {
//   const { isAuthenticated, isAdmin, isTutor, isStudent, loading } = useAuth();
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

//   if (studentOnly && !isStudent) {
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
  const { isAuthenticated, isAdmin, isTutor, isStudent, loading, user } =
    useAuth();
  const location = useLocation();

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check for role-specific access
  if (adminOnly && !isAdmin) {
    // Redirect to appropriate dashboard based on role
    if (isTutor) {
      return <Navigate to="/tutor/dashboard" replace />;
    } else if (isStudent) {
      return <Navigate to="/student/dashboard" replace />;
    } else {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  if (tutorOnly && !isTutor) {
    // Redirect to appropriate dashboard based on role
    if (isAdmin) {
      return <Navigate to="/master-data" replace />;
    } else if (isStudent) {
      return <Navigate to="/student/dashboard" replace />;
    } else {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  if (studentOnly && !isStudent) {
    // Redirect to appropriate dashboard based on role
    if (isAdmin) {
      return <Navigate to="/master-data" replace />;
    } else if (isTutor) {
      return <Navigate to="/tutor/dashboard" replace />;
    } else {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // If all checks pass, render the children
  return children;
};

export default ProtectedRoute;
