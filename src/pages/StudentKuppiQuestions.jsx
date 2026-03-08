// // // src/pages/StudentKuppiQuestions.jsx
// // import React, { useState, useEffect } from "react";
// // import { useParams, Link } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";
// // import studentService from "../services/studentService";
// // import LoadingSpinner from "../components/LoadingSpinner";

// // const StudentKuppiQuestions = () => {
// //   const { id } = useParams();
// //   const { user } = useAuth();
// //   const [kuppi, setKuppi] = useState(null);
// //   const [questions, setQuestions] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [showQuestionForm, setShowQuestionForm] = useState(false);
// //   const [questionText, setQuestionText] = useState("");

// //   useEffect(() => {
// //     fetchKuppiDetails();
// //     fetchQuestions();
// //   }, [id]);

// //   const fetchKuppiDetails = async () => {
// //     try {
// //       const data = await studentService.getKuppiById(id);
// //       setKuppi(data);
// //     } catch (err) {
// //       setError("Failed to fetch kuppi details. Please try again.");
// //       console.error(err);
// //     }
// //   };

// //   const fetchQuestions = async () => {
// //     try {
// //       const data = await studentService.getQuestionsByKuppi(id);
// //       setQuestions(data);
// //     } catch (err) {
// //       setError("Failed to fetch questions. Please try again.");
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleSubmitQuestion = async (e) => {
// //     e.preventDefault();
// //     if (!questionText.trim()) return;

// //     try {
// //       await studentService.createQuestion({
// //         kuppiId: parseInt(id),
// //         question: questionText,
// //       });

// //       setQuestionText("");
// //       setShowQuestionForm(false);
// //       fetchQuestions();
// //     } catch (err) {
// //       setError("Failed to submit question. Please try again.");
// //       console.error(err);
// //     }
// //   };

// //   if (loading) return <LoadingSpinner />;
// //   if (error)
// //     return <div className="text-red-600 text-center py-10">{error}</div>;

// //   return (
// //     <div className="container mx-auto px-4 py-8">
// //       <div className="mb-6">
// //         <Link
// //           to={`/student/kuppi/${id}`}
// //           className="text-blue-600 hover:underline"
// //         >
// //           ← Back to Kuppi
// //         </Link>
// //       </div>

// //       <div className="bg-white shadow-lg rounded-xl p-6 mb-6">
// //         <h1 className="text-2xl font-bold text-gray-800 mb-2">
// //           {kuppi?.title}
// //         </h1>
// //         <p className="text-gray-600">Questions about this kuppi</p>
// //       </div>

// //       <div className="bg-white shadow-lg rounded-xl p-6 mb-6">
// //         <div className="flex justify-between items-center mb-4">
// //           <h2 className="text-xl font-semibold text-gray-800">
// //             Your Questions
// //           </h2>
// //           <button
// //             className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
// //             onClick={() => setShowQuestionForm(true)}
// //           >
// //             Ask a Question
// //           </button>
// //         </div>

// //         {questions.length === 0 ? (
// //           <p className="text-gray-600">
// //             No questions yet. Be the first to ask!
// //           </p>
// //         ) : (
// //           <div className="space-y-4">
// //             {questions.map((question) => (
// //               <div
// //                 key={question.id}
// //                 className="border border-gray-200 rounded-lg p-4"
// //               >
// //                 <div className="flex justify-between items-start mb-2">
// //                   <h3 className="font-medium text-gray-800">
// //                     {question.question}
// //                   </h3>
// //                   <span className="text-sm text-gray-500">
// //                     {new Date(question.createdAt).toLocaleDateString()}
// //                   </span>
// //                 </div>
// //                 {question.answer ? (
// //                   <div className="bg-green-50 p-3 rounded-md mt-2">
// //                     <p className="font-medium text-green-800 mb-1">
// //                       Answer from {question.answeredBy?.fullName}:
// //                     </p>
// //                     <p className="text-green-700">{question.answer}</p>
// //                   </div>
// //                 ) : (
// //                   <div className="bg-yellow-50 p-3 rounded-md mt-2">
// //                     <p className="text-yellow-700">Not answered yet</p>
// //                   </div>
// //                 )}
// //               </div>
// //             ))}
// //           </div>
// //         )}
// //       </div>

// //       {showQuestionForm && (
// //         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
// //           <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
// //             <h3 className="text-lg font-bold text-gray-900 mb-4">
// //               Ask a Question
// //             </h3>
// //             <form onSubmit={handleSubmitQuestion}>
// //               <div className="mb-4">
// //                 <label
// //                   className="block text-gray-700 text-sm font-bold mb-2"
// //                   htmlFor="question"
// //                 >
// //                   Your Question
// //                 </label>
// //                 <textarea
// //                   className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                   id="question"
// //                   rows="4"
// //                   placeholder="Type your question here..."
// //                   value={questionText}
// //                   onChange={(e) => setQuestionText(e.target.value)}
// //                   required
// //                 />
// //               </div>
// //               <div className="flex justify-end">
// //                 <button
// //                   type="button"
// //                   className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
// //                   onClick={() => setShowQuestionForm(false)}
// //                 >
// //                   Cancel
// //                 </button>
// //                 <button
// //                   type="submit"
// //                   className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
// //                 >
// //                   Submit Question
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default StudentKuppiQuestions;

// import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";
// import studentService from "../services/studentService";
// import LoadingSpinner from "../components/LoadingSpinner";

// const StudentKuppiQuestions = () => {
//   const { id } = useParams();
//   const { user } = useAuth();
//   const [kuppi, setKuppi] = useState(null);
//   const [questions, setQuestions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [showQuestionForm, setShowQuestionForm] = useState(false);
//   const [questionText, setQuestionText] = useState("");

//   useEffect(() => {
//     fetchKuppiDetails();
//     fetchQuestions();
//   }, [id]);

//   const fetchKuppiDetails = async () => {
//     try {
//       const data = await studentService.getKuppiById(id);
//       setKuppi(data);
//     } catch (err) {
//       setError("Failed to fetch kuppi details. Please try again.");
//       console.error(err);
//     }
//   };

//   // const fetchQuestions = async () => {
//   //   try {
//   //     const data = await studentService.getQuestionsByKuppi(id);
//   //     setQuestions(data);
//   //   } catch (err) {
//   //     setError("Failed to fetch questions. Please try again.");
//   //     console.error(err);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   // src/pages/StudentKuppiQuestions.jsx
//   // Update the fetchQuestions function around line where questions are set

//   const fetchQuestions = async () => {
//     try {
//       const data = await studentService.getQuestionsByKuppi(id);
//       // Ensure data is an array
//       setQuestions(Array.isArray(data) ? data : []);
//     } catch (err) {
//       setError("Failed to fetch questions. Please try again.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSubmitQuestion = async (e) => {
//     e.preventDefault();
//     if (!questionText.trim()) return;

//     try {
//       await studentService.createQuestion({
//         kuppiId: parseInt(id),
//         question: questionText,
//       });

//       setQuestionText("");
//       setShowQuestionForm(false);
//       fetchQuestions();
//     } catch (err) {
//       setError("Failed to submit question. Please try again.");
//       console.error(err);
//     }
//   };

//   if (loading) return <LoadingSpinner />;
//   if (error)
//     return (
//       <div className="text-red-600 text-center py-10 font-medium">{error}</div>
//     );

//   return (
//     <div
//       className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
//                 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
//     >
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
//         <div className="mb-6">
//           <Link
//             to={`/student/kuppi/${id}`}
//             className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium text-lg transition-colors"
//           >
//             <svg
//               className="w-5 h-5 mr-2"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M10 19l-7-7m0 0l7-7m-7 7h18"
//               />
//             </svg>
//             Back to Kuppi
//           </Link>
//         </div>

//         <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 mb-8 border border-gray-200/50 dark:border-gray-700/50">
//           <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
//             {kuppi?.title}
//           </h1>
//           <p className="text-xl text-gray-600 dark:text-gray-300">
//             Questions about this kuppi
//           </p>
//         </div>

//         <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 mb-8 border border-gray-200/50 dark:border-gray-700/50">
//           <div className="flex justify-between items-center mb-8">
//             <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
//               Your Questions
//             </h2>
//             <button
//               className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
//                        text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
//               onClick={() => setShowQuestionForm(true)}
//             >
//               Ask a Question
//             </button>
//           </div>

//           {questions.length === 0 ? (
//             <div className="text-center py-10">
//               <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-gray-100 dark:bg-gray-700 mb-6">
//                 <svg
//                   className="h-12 w-12 text-gray-400 dark:text-gray-500"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={1.5}
//                     d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//                   />
//                 </svg>
//               </div>
//               <p className="text-xl text-gray-600 dark:text-gray-400">
//                 No questions yet. Be the first to ask!
//               </p>
//             </div>
//           ) : (
//             <div className="space-y-6">
//               {questions.map((question) => (
//                 <div
//                   key={question.id}
//                   className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50"
//                 >
//                   <div className="flex justify-between items-start mb-4">
//                     <h3 className="text-xl font-medium text-gray-900 dark:text-white">
//                       {question.question}
//                     </h3>
//                     <span className="text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 px-3 py-1 rounded-full">
//                       {new Date(question.createdAt).toLocaleDateString()}
//                     </span>
//                   </div>
//                   {question.answer ? (
//                     <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-2xl mt-4 border border-green-200/50 dark:border-green-800/50">
//                       <p className="font-medium text-green-800 dark:text-green-400 mb-2 flex items-center">
//                         <svg
//                           className="w-5 h-5 mr-2"
//                           fill="none"
//                           viewBox="0 0 24 24"
//                           stroke="currentColor"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
//                           />
//                         </svg>
//                         Answer from {question.answeredBy?.fullName}:
//                       </p>
//                       <p className="text-green-700 dark:text-green-300">
//                         {question.answer}
//                       </p>
//                     </div>
//                   ) : (
//                     <div className="bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-2xl mt-4 border border-yellow-200/50 dark:border-yellow-800/50">
//                       <p className="text-yellow-700 dark:text-yellow-300 flex items-center">
//                         <svg
//                           className="w-5 h-5 mr-2"
//                           fill="none"
//                           viewBox="0 0 24 24"
//                           stroke="currentColor"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
//                           />
//                         </svg>
//                         Not answered yet
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {showQuestionForm && (
//           <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//             <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-lg w-full p-10 relative">
//               <button
//                 onClick={() => setShowQuestionForm(false)}
//                 className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
//               >
//                 ✕
//               </button>

//               <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
//                 Ask a Question
//               </h3>

//               <form onSubmit={handleSubmitQuestion}>
//                 <div className="mb-8">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="question"
//                   >
//                     Your Question
//                   </label>
//                   <textarea
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="question"
//                     rows="5"
//                     placeholder="Type your question here..."
//                     value={questionText}
//                     onChange={(e) => setQuestionText(e.target.value)}
//                     required
//                   />
//                 </div>
//                 <div className="flex justify-end gap-5">
//                   <button
//                     type="button"
//                     className="px-8 py-4 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600
//                              text-gray-800 dark:text-gray-200 rounded-2xl font-bold transition-colors text-lg"
//                     onClick={() => setShowQuestionForm(false)}
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
//                              text-white rounded-2xl font-bold shadow-lg transition-all text-lg"
//                   >
//                     Submit Question
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default StudentKuppiQuestions;

import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const StudentKuppiQuestions = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [kuppi, setKuppi] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [questionText, setQuestionText] = useState("");

  useEffect(() => {
    fetchKuppiDetails();
    fetchMyQuestions();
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

  // Fetch only the current student's questions
  const fetchMyQuestions = async () => {
    try {
      const data = await studentService.getMyQuestionsByKuppi(id);
      setQuestions(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Failed to fetch your questions. Please try again.");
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
      fetchMyQuestions(); // Refresh only this student's questions
    } catch (err) {
      setError("Failed to submit question. Please try again.");
      console.error(err);
    }
  };

  const handleDeleteQuestion = async (questionId) => {
    if (!window.confirm("Are you sure you want to delete this question?")) {
      return;
    }

    try {
      await studentService.deleteQuestion(questionId);
      fetchMyQuestions(); // Refresh the list
    } catch (err) {
      setError("Failed to delete question. Please try again.");
      console.error(err);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error)
    return (
      <div className="text-red-600 text-center py-10 font-medium">{error}</div>
    );

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 
                dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate("/student/purchased-kuppis")}
            className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium text-lg transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Purchased Kuppis
          </button>
        </div>

        {/* Header */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 mb-8 border border-gray-200/50 dark:border-gray-700/50">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            {kuppi?.title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Your questions about this kuppi
          </p>
        </div>

        {/* Questions Section */}
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 mb-8 border border-gray-200/50 dark:border-gray-700/50">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Your Questions ({questions.length})
            </h2>
            <button
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                       text-white font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
              onClick={() => setShowQuestionForm(true)}
            >
              Ask a Question
            </button>
          </div>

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
                You haven't asked any questions yet.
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
                    <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                      {question.question}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 px-3 py-1 rounded-full">
                        {new Date(question.createdAt).toLocaleDateString()}
                      </span>
                      {!question.answer && (
                        <button
                          onClick={() => handleDeleteQuestion(question.id)}
                          className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                          title="Delete question"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>

                  {question.answer ? (
                    <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-2xl mt-4 border border-green-200/50 dark:border-green-800/50">
                      <p className="font-medium text-green-800 dark:text-green-400 mb-2 flex items-center">
                        <svg
                          className="w-5 h-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        Answer from {question.answeredBy?.fullName || "Tutor"}:
                      </p>
                      <p className="text-green-700 dark:text-green-300">
                        {question.answer}
                      </p>
                      {question.answeredAt && (
                        <p className="text-xs text-green-600 dark:text-green-400 mt-2">
                          Answered on:{" "}
                          {new Date(question.answeredAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-2xl mt-4 border border-yellow-200/50 dark:border-yellow-800/50">
                      <p className="text-yellow-700 dark:text-yellow-300 flex items-center">
                        <svg
                          className="w-5 h-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        Waiting for tutor's answer
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Question Form Modal */}
        {showQuestionForm && (
          <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-lg w-full p-10 relative">
              <button
                onClick={() => setShowQuestionForm(false)}
                className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
              >
                ✕
              </button>

              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Ask a Question
              </h3>

              <form onSubmit={handleSubmitQuestion}>
                <div className="mb-8">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="question"
                  >
                    Your Question
                  </label>
                  <textarea
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="question"
                    rows="5"
                    placeholder="Type your question here..."
                    value={questionText}
                    onChange={(e) => setQuestionText(e.target.value)}
                    required
                  />
                </div>
                <div className="flex justify-end gap-5">
                  <button
                    type="button"
                    className="px-8 py-4 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 
                             text-gray-800 dark:text-gray-200 rounded-2xl font-bold transition-colors text-lg"
                    onClick={() => setShowQuestionForm(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                             text-white rounded-2xl font-bold shadow-lg transition-all text-lg"
                  >
                    Submit Question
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

export default StudentKuppiQuestions;
