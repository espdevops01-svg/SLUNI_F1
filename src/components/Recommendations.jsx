// src/components/Recommendations.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "./LoadingSpinner";

const Recommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      const data = await studentService.getRecommendations();
      setRecommendations(data.recommendations || []);
    } catch (err) {
      setError("Failed to load recommendations. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-bold text-yellow-800 mb-4">
          Recommended for You
        </h2>
        <p className="text-yellow-700">{error}</p>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-bold text-yellow-800 mb-4">
          Recommended for You
        </h2>
        <p className="text-yellow-700">
          No recommendations available at the moment. Start exploring kuppis to
          get personalized recommendations!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
      <h2 className="text-xl font-bold text-yellow-800 mb-4">
        Recommended for You
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((kuppi) => (
          <div
            key={kuppi.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="p-4">
              <h3 className="font-semibold text-gray-800 mb-2 truncate">
                {kuppi.title}
              </h3>
              <p className="text-sm text-gray-600 mb-1">
                Tutor: {kuppi.tutorName}
              </p>
              <p className="text-sm text-gray-600 mb-1">
                Subject: {kuppi.subjectName}
              </p>
              <p className="text-sm text-gray-600 mb-1">
                University: {kuppi.universityName}
              </p>
              <div className="flex justify-between items-center mt-3">
                <span className="text-lg font-bold text-blue-600">
                  LKR {kuppi.price}
                </span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {Math.round(kuppi.similarityScore * 100)}% match
                </span>
              </div>
              <Link
                to={`/student/kuppi/${kuppi.id}`}
                className="block w-full bg-blue-600 text-white text-center py-2 rounded mt-3 hover:bg-blue-700"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Recommendations;
