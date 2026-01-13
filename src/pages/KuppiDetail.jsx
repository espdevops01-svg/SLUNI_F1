// src/pages/KuppiDetail.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const KuppiDetail = () => {
  const { id } = useParams();
  const [kuppi, setKuppi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchKuppiDetail();
  }, [id]);

  const fetchKuppiDetail = async () => {
    try {
      const data = await studentService.getKuppiById(id);
      setKuppi(data);
    } catch (err) {
      setError("Failed to fetch kuppi details. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error)
    return <div className="text-red-600 text-center py-10">{error}</div>;
  if (!kuppi) return <div className="text-center py-10">Kuppi not found</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link to="/student/dashboard" className="text-blue-600 hover:underline">
          ← Back to Dashboard
        </Link>
      </div>

      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            {kuppi.title}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-700 mb-3">
                Kuppi Information
              </h2>
              <div className="space-y-2">
                <p className="text-gray-600">
                  <span className="font-medium">University:</span>{" "}
                  {kuppi.universityName}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Department:</span>{" "}
                  {kuppi.departmentName}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Degree:</span>{" "}
                  {kuppi.degreeName}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Subject:</span>{" "}
                  {kuppi.subjectName}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Academic Year:</span>{" "}
                  {kuppi.academicYear}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Tutor:</span>{" "}
                  {kuppi.tutorFullName}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-700 mb-3">
                Purchase Information
              </h2>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-2xl font-bold text-blue-600 mb-4">
                  LKR {kuppi.price}
                </p>
                <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
                  Purchase Kuppi
                </button>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-700 mb-3">
              Description
            </h2>
            <p className="text-gray-600">{kuppi.description}</p>
          </div>

          {kuppi.contents && kuppi.contents.length > 0 && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold text-gray-700 mb-3">
                Kuppi Contents
              </h2>
              <div className="space-y-4">
                {kuppi.contents.map((content, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <h3 className="font-medium text-gray-800 mb-2">
                      {content.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      Type: {content.type}
                    </p>
                    {content.type === "VIDEO" && content.url && (
                      <div className="aspect-w-16 aspect-h-9">
                        <iframe
                          src={content.url.replace("watch?v=", "embed/")}
                          title={content.title}
                          className="w-full h-64 rounded-md"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      </div>
                    )}
                    {content.type === "DOCUMENT" && content.textDescription && (
                      <p className="text-gray-700">{content.textDescription}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KuppiDetail;
