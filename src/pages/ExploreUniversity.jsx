// src/pages/ExploreUniversity.jsx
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
      console.error("Failed to fetch university details:", err);
    }
  };

  const fetchDepartments = async () => {
    try {
      const data = await studentService.getDepartmentsByUniversity(
        universityId
      );
      setDepartments(data);
    } catch (err) {
      setError("Failed to fetch departments. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error)
    return <div className="text-red-600 text-center py-10">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link to="/student/dashboard" className="text-blue-600 hover:underline">
          ← Back to Dashboard
        </Link>
      </div>

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Explore {university?.name}
      </h1>

      {departments.length === 0 ? (
        <div className="bg-white shadow-lg rounded-xl p-8 text-center">
          <p className="text-gray-600 text-lg">
            No departments available for this university.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((department) => (
            <div
              key={department.id}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-800 mb-2">
                  {department.name}
                </h3>
                <p className="text-gray-600 mb-4">{department.description}</p>
                <Link
                  to={`/student/explore-department/${department.id}`}
                  className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
                >
                  Explore Department
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExploreUniversity;
