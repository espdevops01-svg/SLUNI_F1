// src/pages/StudentKuppiQuestions.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const StudentKuppiQuestions = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [kuppi, setKuppi] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [questionText, setQuestionText] = useState("");

  useEffect(() => {
    fetchKuppiDetails();
    fetchQuestions();
  }, [id]);

  const fetchKuppiDetails = async () => {
    try {
      const data = await studentService.getKuppiById(id);
      setKuppi(data);
    } catch (err) {
      setError("Failed to fetch kuppi details. Please try again.");
      console.error(err);
    }
  };

  const fetchQuestions = async () => {
    try {
      const data = await studentService.getQuestionsByKuppi(id);
      setQuestions(data);
    } catch (err) {
      setError("Failed to fetch questions. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitQuestion = async (e) => {
    e.preventDefault();
    if (!questionText.trim()) return;

    try {
      await studentService.createQuestion({
        kuppiId: parseInt(id),
        question: questionText,
      });

      setQuestionText("");
      setShowQuestionForm(false);
      fetchQuestions();
    } catch (err) {
      setError("Failed to submit question. Please try again.");
      console.error(err);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error)
    return <div className="text-red-600 text-center py-10">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link
          to={`/student/kuppi/${id}`}
          className="text-blue-600 hover:underline"
        >
          ← Back to Kuppi
        </Link>
      </div>

      <div className="bg-white shadow-lg rounded-xl p-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          {kuppi?.title}
        </h1>
        <p className="text-gray-600">Questions about this kuppi</p>
      </div>

      <div className="bg-white shadow-lg rounded-xl p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Your Questions
          </h2>
          <button
            className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
            onClick={() => setShowQuestionForm(true)}
          >
            Ask a Question
          </button>
        </div>

        {questions.length === 0 ? (
          <p className="text-gray-600">
            No questions yet. Be the first to ask!
          </p>
        ) : (
          <div className="space-y-4">
            {questions.map((question) => (
              <div
                key={question.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-gray-800">
                    {question.question}
                  </h3>
                  <span className="text-sm text-gray-500">
                    {new Date(question.createdAt).toLocaleDateString()}
                  </span>
                </div>
                {question.answer ? (
                  <div className="bg-green-50 p-3 rounded-md mt-2">
                    <p className="font-medium text-green-800 mb-1">
                      Answer from {question.answeredBy?.fullName}:
                    </p>
                    <p className="text-green-700">{question.answer}</p>
                  </div>
                ) : (
                  <div className="bg-yellow-50 p-3 rounded-md mt-2">
                    <p className="text-yellow-700">Not answered yet</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {showQuestionForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Ask a Question
            </h3>
            <form onSubmit={handleSubmitQuestion}>
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="question"
                >
                  Your Question
                </label>
                <textarea
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="question"
                  rows="4"
                  placeholder="Type your question here..."
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  required
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
                  onClick={() => setShowQuestionForm(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                  Submit Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentKuppiQuestions;
