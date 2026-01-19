// src/pages/MyUniversitySubjects.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const MyUniversitySubjects = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMyUniversitySubjects();
  }, []);

  const fetchMyUniversitySubjects = async () => {
    try {
      const data = await studentService.getMyUniversitySubjects();
      setSubjects(data);
    } catch (err) {
      setError("Failed to fetch subjects. Please try again.");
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
        Select a Subject
      </h1>

      {subjects.length === 0 ? (
        <div className="bg-white shadow-lg rounded-xl p-8 text-center">
          <p className="text-gray-600 text-lg">
            No subjects available for your academic year.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject) => (
            <div
              key={subject.id}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-800 mb-2">
                  {subject.name}
                </h3>
                <p className="text-gray-600 mb-1">
                  Code: {subject.subjectCode}
                </p>
                <p className="text-gray-600 mb-4">{subject.description}</p>
                <Link
                  to={`/student/my-university-kuppis/${subject.id}`}
                  className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
                >
                  View Kuppis
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyUniversitySubjects;
