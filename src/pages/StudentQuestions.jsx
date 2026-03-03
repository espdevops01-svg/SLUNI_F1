// // src/pages/StudentQuestions.jsx
// import React, { useState, useEffect } from "react";
// import tutorService from "../services/tutorService";

// const StudentQuestions = () => {
//   const [questions, setQuestions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [selectedKuppiId, setSelectedKuppiId] = useState("");
//   const [kuppis, setKuppis] = useState([]);
//   const [answerForm, setAnswerForm] = useState({ questionId: "", answer: "" });
//   const [showAnswerForm, setShowAnswerForm] = useState(false);

//   useEffect(() => {
//     fetchKuppis();
//   }, []);

//   useEffect(() => {
//     if (selectedKuppiId) {
//       fetchQuestions(selectedKuppiId);
//     }
//   }, [selectedKuppiId]);

//   const fetchKuppis = async () => {
//     try {
//       const data = await tutorService.getKuppis();
//       setKuppis(data);
//       if (data.length > 0) {
//         setSelectedKuppiId(data[0].id);
//       }
//     } catch (err) {
//       setError("Failed to fetch Kuppis. Please try again.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchQuestions = async (kuppiId) => {
//     try {
//       const data = await tutorService.getUnansweredQuestions(kuppiId);
//       setQuestions(data);
//     } catch (err) {
//       setError("Failed to fetch questions. Please try again.");
//       console.error(err);
//     }
//   };

//   const handleAnswerClick = (questionId) => {
//     setAnswerForm({ questionId, answer: "" });
//     setShowAnswerForm(true);
//   };

//   const handleAnswerChange = (e) => {
//     setAnswerForm({ ...answerForm, answer: e.target.value });
//   };

//   const handleSubmitAnswer = async (e) => {
//     e.preventDefault();
//     try {
//       await tutorService.answerQuestion(
//         answerForm.questionId,
//         answerForm.answer
//       );
//       setShowAnswerForm(false);
//       fetchQuestions(selectedKuppiId);
//     } catch (err) {
//       setError("Failed to submit answer. Please try again.");
//       console.error(err);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold text-gray-800 mb-6">
//         Student Questions
//       </h1>

//       <div className="bg-white shadow-md rounded-lg p-6 mb-6">
//         <div className="mb-4">
//           <label
//             className="block text-gray-700 text-sm font-bold mb-2"
//             htmlFor="kuppi"
//           >
//             Select Kuppi
//           </label>
//           <select
//             className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//             id="kuppi"
//             value={selectedKuppiId}
//             onChange={(e) => setSelectedKuppiId(e.target.value)}
//           >
//             {kuppis.map((kuppi) => (
//               <option key={kuppi.id} value={kuppi.id}>
//                 {kuppi.title}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {error && (
//         <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 mb-6">
//           {error}
//         </div>
//       )}

//       <div className="bg-white shadow-md rounded-lg p-6">
//         <h2 className="text-xl font-semibold text-gray-700 mb-4">
//           Unanswered Questions ({questions.length})
//         </h2>

//         {questions.length === 0 ? (
//           <p className="text-gray-600">
//             No unanswered questions for this Kuppi.
//           </p>
//         ) : (
//           <div className="space-y-4">
//             {questions.map((question) => (
//               <div key={question.id} className="border rounded-lg p-4">
//                 <div className="flex justify-between items-start mb-2">
//                   <h3 className="text-lg font-medium text-gray-800">
//                     {question.student.fullName}
//                   </h3>
//                   <span className="text-sm text-gray-500">
//                     {new Date(question.createdAt).toLocaleDateString()}
//                   </span>
//                 </div>

//                 <p className="text-gray-700 mb-4">{question.question}</p>

//                 <button
//                   className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded text-sm"
//                   onClick={() => handleAnswerClick(question.id)}
//                 >
//                   Answer
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {showAnswerForm && (
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
//           <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
//             <h3 className="text-lg font-bold text-gray-900 mb-4">
//               Answer Question
//             </h3>

//             <form onSubmit={handleSubmitAnswer}>
//               <div className="mb-4">
//                 <label
//                   className="block text-gray-700 text-sm font-bold mb-2"
//                   htmlFor="answer"
//                 >
//                   Your Answer
//                 </label>
//                 <textarea
//                   className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                   id="answer"
//                   rows="4"
//                   placeholder="Type your answer here"
//                   value={answerForm.answer}
//                   onChange={handleAnswerChange}
//                   required
//                 />
//               </div>

//               <div className="flex justify-end">
//                 <button
//                   type="button"
//                   className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
//                   onClick={() => setShowAnswerForm(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
//                 >
//                   Submit Answer
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default StudentQuestions;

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

  // const fetchKuppis = async () => {
  //   try {
  //     const data = await tutorService.getKuppis();
  //     setKuppis(data);
  //     if (data.length > 0) {
  //       setSelectedKuppiId(data[0].id);
  //     }
  //   } catch (err) {
  //     setError("Failed to fetch Kuppis. Please try again.");
  //     console.error(err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const fetchQuestions = async (kuppiId) => {
  //   try {
  //     const data = await tutorService.getUnansweredQuestions(kuppiId);
  //     setQuestions(data);
  //   } catch (err) {
  //     setError("Failed to fetch questions. Please try again.");
  //     console.error(err);
  //   }
  // };

  // src/pages/StudentQuestions.jsx
  // Update these functions around lines where kuppis and questions are set

  const fetchKuppis = async () => {
    try {
      const data = await tutorService.getKuppis();
      // Ensure data is an array
      const kuppisArray = Array.isArray(data) ? data : [];
      setKuppis(kuppisArray);
      if (kuppisArray.length > 0) {
        setSelectedKuppiId(kuppisArray[0].id);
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
      // Ensure data is an array
      setQuestions(Array.isArray(data) ? data : []);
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
        answerForm.answer,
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
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 
                dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-10">
          Student Questions
        </h1>

        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 mb-8 border border-gray-200/50 dark:border-gray-700/50">
          <div className="mb-6">
            <label
              className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
              htmlFor="kuppi"
            >
              Select Kuppi
            </label>
            <select
              className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                       focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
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
          <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-5 text-red-700 dark:text-red-300 mb-8 rounded-2xl">
            {error}
          </div>
        )}

        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Unanswered Questions ({questions.length})
          </h2>

          {questions.length === 0 ? (
            <div className="text-center py-10">
              <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-gray-100 dark:bg-gray-700 mb-6">
                <svg
                  className="h-12 w-12 text-gray-400 dark:text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                No unanswered questions for this Kuppi.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {questions.map((question) => (
                <div
                  key={question.id}
                  className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-medium text-gray-900 dark:text-white flex items-center">
                      <svg
                        className="w-6 h-6 mr-2 text-indigo-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                      {question.student.fullName}
                    </h3>
                    <span className="text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 px-3 py-1 rounded-full">
                      {new Date(question.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="text-gray-700 dark:text-gray-300 mb-6 text-lg">
                    {question.question}
                  </p>

                  <button
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                             text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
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
          <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-lg w-full p-10 relative">
              <button
                onClick={() => setShowAnswerForm(false)}
                className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
              >
                ✕
              </button>

              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Answer Question
              </h3>

              <form onSubmit={handleSubmitAnswer}>
                <div className="mb-8">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="answer"
                  >
                    Your Answer
                  </label>
                  <textarea
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="answer"
                    rows="5"
                    placeholder="Type your answer here"
                    value={answerForm.answer}
                    onChange={handleAnswerChange}
                    required
                  />
                </div>
                <div className="flex justify-end gap-5">
                  <button
                    type="button"
                    className="px-8 py-4 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 
                             text-gray-800 dark:text-gray-200 rounded-2xl font-bold transition-colors text-lg"
                    onClick={() => setShowAnswerForm(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                             text-white rounded-2xl font-bold shadow-lg transition-all text-lg"
                  >
                    Submit Answer
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentQuestions;
