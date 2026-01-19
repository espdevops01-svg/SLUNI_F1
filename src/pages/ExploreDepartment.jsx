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
      console.error("Failed to fetch department details:", err);
    }
  };

  const fetchDegrees = async () => {
    try {
      const data = await studentService.getDegreesByDepartment(departmentId);
      setDegrees(data);
    } catch (err) {
      setError("Failed to fetch degrees. Please try again.");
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
        <Link
          to={`/student/explore-university/${department?.university?.id}`}
          className="text-blue-600 hover:underline"
        >
          ← Back to University
        </Link>
      </div>

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Explore {department?.name}
      </h1>

      {degrees.length === 0 ? (
        <div className="bg-white shadow-lg rounded-xl p-8 text-center">
          <p className="text-gray-600 text-lg">
            No degrees available for this department.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {degrees.map((degree) => (
            <div
              key={degree.id}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-800 mb-2">
                  {degree.name}
                </h3>
                <p className="text-gray-600 mb-1">
                  Duration: {degree.duration} years
                </p>
                <p className="text-gray-600 mb-4">{degree.description}</p>
                <Link
                  to={`/student/explore-degree/${degree.id}`}
                  className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
                >
                  Explore Degree
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExploreDepartment;
