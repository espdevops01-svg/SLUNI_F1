// src/pages/StudentQuestions.jsx
import React, { useState, useEffect } from "react";
import tutorService from "../services/tutorService";

const StudentQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedKuppiId, setSelectedKuppiId] = useState("");
  const [kuppis, setKuppis] = useState([]);
  const [answerForm, setAnswerForm] = useState({ questionId: "", answer: "" });
  const [showAnswerForm, setShowAnswerForm] = useState(false);

  useEffect(() => {
    fetchKuppis();
  }, []);

  useEffect(() => {
    if (selectedKuppiId) {
      fetchQuestions(selectedKuppiId);
    }
  }, [selectedKuppiId]);

  const fetchKuppis = async () => {
    try {
      const data = await tutorService.getKuppis();
      setKuppis(data);
      if (data.length > 0) {
        setSelectedKuppiId(data[0].id);
      }
    } catch (err) {
      setError("Failed to fetch Kuppis. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchQuestions = async (kuppiId) => {
    try {
      const data = await tutorService.getUnansweredQuestions(kuppiId);
      setQuestions(data);
    } catch (err) {
      setError("Failed to fetch questions. Please try again.");
      console.error(err);
    }
  };

  const handleAnswerClick = (questionId) => {
    setAnswerForm({ questionId, answer: "" });
    setShowAnswerForm(true);
  };

  const handleAnswerChange = (e) => {
    setAnswerForm({ ...answerForm, answer: e.target.value });
  };

  const handleSubmitAnswer = async (e) => {
    e.preventDefault();
    try {
      await tutorService.answerQuestion(
        answerForm.questionId,
        answerForm.answer
      );
      setShowAnswerForm(false);
      fetchQuestions(selectedKuppiId);
    } catch (err) {
      setError("Failed to submit answer. Please try again.");
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Student Questions
      </h1>

      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="kuppi"
          >
            Select Kuppi
          </label>
          <select
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="kuppi"
            value={selectedKuppiId}
            onChange={(e) => setSelectedKuppiId(e.target.value)}
          >
            {kuppis.map((kuppi) => (
              <option key={kuppi.id} value={kuppi.id}>
                {kuppi.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 mb-6">
          {error}
        </div>
      )}

      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Unanswered Questions ({questions.length})
        </h2>

        {questions.length === 0 ? (
          <p className="text-gray-600">
            No unanswered questions for this Kuppi.
          </p>
        ) : (
          <div className="space-y-4">
            {questions.map((question) => (
              <div key={question.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-medium text-gray-800">
                    {question.student.fullName}
                  </h3>
                  <span className="text-sm text-gray-500">
                    {new Date(question.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <p className="text-gray-700 mb-4">{question.question}</p>

                <button
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded text-sm"
                  onClick={() => handleAnswerClick(question.id)}
                >
                  Answer
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showAnswerForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Answer Question
            </h3>

            <form onSubmit={handleSubmitAnswer}>
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="answer"
                >
                  Your Answer
                </label>
                <textarea
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="answer"
                  rows="4"
                  placeholder="Type your answer here"
                  value={answerForm.answer}
                  onChange={handleAnswerChange}
                  required
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
                  onClick={() => setShowAnswerForm(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                  Submit Answer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentQuestions;
