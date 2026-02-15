// src/components/RoleBasedRedirect.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";

const RoleBasedRedirect = () => {
  const { user, isAdmin, isTutor, isStudent, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      navigate("/login");
      return;
    }

    // Redirect based on role
    if (isAdmin) {
      navigate("/master-data");
    } else if (isTutor) {
      navigate("/tutor/dashboard");
    } else if (isStudent) {
      navigate("/student/dashboard");
    } else {
      // Fallback for any other role
      navigate("/login");
    }
  }, [user, isAdmin, isTutor, isStudent, loading, navigate]);

  // Show loading while redirecting
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );
};

export default RoleBasedRedirect;
