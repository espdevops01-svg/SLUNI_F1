// // // // src/components/RatingComponent.jsx (new)
// // // import React, { useState, useEffect } from "react";
// // // import studentService from "../services/studentService";

// // // const RatingComponent = ({ kuppiId, userRating, onRatingSubmit }) => {
// // //   const [rating, setRating] = useState(userRating || 0);
// // //   const [hoverRating, setHoverRating] = useState(0);
// // //   const [submitting, setSubmitting] = useState(false);
// // //   const [submitted, setSubmitted] = useState(false);

// // //   const handleRatingClick = async (newRating) => {
// // //     if (submitting) return;

// // //     setSubmitting(true);
// // //     try {
// // //       await studentService.submitRating(kuppiId, newRating);
// // //       setRating(newRating);
// // //       setSubmitted(true);
// // //       if (onRatingSubmit) {
// // //         onRatingSubmit(newRating);
// // //       }
// // //     } catch (error) {
// // //       console.error("Failed to submit rating:", error);
// // //     } finally {
// // //       setSubmitting(false);
// // //     }
// // //   };

// // //   return (
// // //     <div className="flex items-center space-x-2">
// // //       <span className="text-sm font-medium text-gray-700">
// // //         Rate this kuppi:
// // //       </span>
// // //       <div className="flex space-x-1">
// // //         {[1, 2, 3, 4, 5].map((star) => (
// // //           <button
// // //             key={star}
// // //             type="button"
// // //             className="text-2xl focus:outline-none"
// // //             onClick={() => handleRatingClick(star)}
// // //             onMouseEnter={() => setHoverRating(star)}
// // //             onMouseLeave={() => setHoverRating(0)}
// // //             disabled={submitting || submitted}
// // //           >
// // //             <span
// // //               className={
// // //                 hoverRating >= star || rating >= star
// // //                   ? "text-yellow-400"
// // //                   : "text-gray-300"
// // //               }
// // //             >
// // //               ★
// // //             </span>
// // //           </button>
// // //         ))}
// // //       </div>
// // //       {submitted && (
// // //         <span className="text-sm text-green-600">Thank you for rating!</span>
// // //       )}
// // //       {submitting && (
// // //         <span className="text-sm text-gray-500">Submitting...</span>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default RatingComponent;

// // // src/components/RatingComponent.jsx (updated)
// // import React, { useState, useEffect } from "react";
// // import studentService from "../services/studentService";

// // const RatingComponent = ({ kuppiId, userRating, onRatingSubmit }) => {
// //   const [rating, setRating] = useState(userRating || 0);
// //   const [hoverRating, setHoverRating] = useState(0);
// //   const [comment, setComment] = useState("");
// //   const [submitting, setSubmitting] = useState(false);
// //   const [submitted, setSubmitted] = useState(false);
// //   const [error, setError] = useState("");

// //   const handleRatingClick = async (newRating) => {
// //     if (submitting) return;

// //     setSubmitting(true);
// //     setError("");

// //     try {
// //       await studentService.submitRating(kuppiId, newRating, comment);
// //       setRating(newRating);
// //       setSubmitted(true);
// //       if (onRatingSubmit) {
// //         onRatingSubmit(newRating);
// //       }
// //     } catch (error) {
// //       console.error("Failed to submit rating:", error);
// //       setError("Failed to submit rating. Please try again.");
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   return (
// //     <div className="bg-white p-4 rounded-lg">
// //       <h3 className="text-lg font-semibold text-gray-800 mb-4">
// //         Rate this kuppi
// //       </h3>

// //       <div className="flex items-center space-x-2 mb-4">
// //         <span className="text-sm font-medium text-gray-700">Rating:</span>
// //         <div className="flex space-x-1">
// //           {[1, 2, 3, 4, 5].map((star) => (
// //             <button
// //               key={star}
// //               type="button"
// //               className="text-2xl focus:outline-none"
// //               onClick={() => setRating(star)}
// //               onMouseEnter={() => setHoverRating(star)}
// //               onMouseLeave={() => setHoverRating(0)}
// //               disabled={submitting || submitted}
// //             >
// //               <span
// //                 className={
// //                   hoverRating >= star || rating >= star
// //                     ? "text-yellow-400"
// //                     : "text-gray-300"
// //                 }
// //               >
// //                 ★
// //               </span>
// //             </button>
// //           ))}
// //         </div>
// //       </div>

// //       <div className="mb-4">
// //         <label
// //           htmlFor="comment"
// //           className="block text-sm font-medium text-gray-700 mb-1"
// //         >
// //           Comment (optional)
// //         </label>
// //         <textarea
// //           id="comment"
// //           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// //           rows="3"
// //           placeholder="Share your experience with this kuppi..."
// //           value={comment}
// //           onChange={(e) => setComment(e.target.value)}
// //           disabled={submitting || submitted}
// //         />
// //       </div>

// //       {error && (
// //         <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm mb-4">
// //           {error}
// //         </div>
// //       )}

// //       <div className="flex justify-end">
// //         {submitted ? (
// //           <span className="text-sm text-green-600">Thank you for rating!</span>
// //         ) : (
// //           <button
// //             type="button"
// //             onClick={() => handleRatingClick(rating)}
// //             disabled={submitting || rating === 0}
// //             className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded disabled:bg-gray-400"
// //           >
// //             {submitting ? "Submitting..." : "Submit Rating"}
// //           </button>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default RatingComponent;

// // src/components/RatingComponent.jsx (updated)
// import React, { useState, useEffect } from "react";
// import studentService from "../services/studentService";

// const RatingComponent = ({ kuppiId, userRating, onRatingSubmit }) => {
//   const [rating, setRating] = useState(userRating || 0);
//   const [hoverRating, setHoverRating] = useState(0);
//   const [comment, setComment] = useState("");
//   const [submitting, setSubmitting] = useState(false);
//   const [submitted, setSubmitted] = useState(false);
//   const [error, setError] = useState("");
//   const [hasRated, setHasRated] = useState(false);

//   useEffect(() => {
//     if (userRating > 0) {
//       setHasRated(true);
//       setSubmitted(true);
//     }
//   }, [userRating]);

//   const handleRatingClick = async (newRating) => {
//     if (submitting || hasRated) return;

//     setSubmitting(true);
//     setError("");

//     try {
//       await studentService.submitRating(kuppiId, newRating, comment);
//       setRating(newRating);
//       setHasRated(true);
//       setSubmitted(true);
//       if (onRatingSubmit) {
//         onRatingSubmit(newRating);
//       }
//     } catch (error) {
//       console.error("Failed to submit rating:", error);
//       setError("Failed to submit rating. Please try again.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="bg-white p-4 rounded-lg">
//       <h3 className="text-lg font-semibold text-gray-800 mb-4">
//         {hasRated ? "Your Rating" : "Rate this kuppi"}
//       </h3>

//       <div className="flex items-center space-x-2 mb-4">
//         <span className="text-sm font-medium text-gray-700">Rating:</span>
//         <div className="flex space-x-1">
//           {[1, 2, 3, 4, 5].map((star) => (
//             <button
//               key={star}
//               type="button"
//               className="text-2xl focus:outline-none"
//               onClick={() => !hasRated && setRating(star)}
//               onMouseEnter={() => !hasRated && setHoverRating(star)}
//               onMouseLeave={() => !hasRated && setHoverRating(0)}
//               disabled={submitting || hasRated}
//             >
//               <span
//                 className={
//                   hoverRating >= star || rating >= star
//                     ? "text-yellow-400"
//                     : "text-gray-300"
//                 }
//               >
//                 ★
//               </span>
//             </button>
//           ))}
//         </div>
//       </div>

//       {!hasRated && (
//         <div className="mb-4">
//           <label
//             htmlFor="comment"
//             className="block text-sm font-medium text-gray-700 mb-1"
//           >
//             Comment (optional)
//           </label>
//           <textarea
//             id="comment"
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             rows="3"
//             placeholder="Share your experience with this kuppi..."
//             value={comment}
//             onChange={(e) => setComment(e.target.value)}
//             disabled={submitting || hasRated}
//           />
//         </div>
//       )}

//       {error && (
//         <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm mb-4">
//           {error}
//         </div>
//       )}

//       <div className="flex justify-end">
//         {submitted ? (
//           <span className="text-sm text-green-600">
//             {hasRated
//               ? "You have already rated this kuppi."
//               : "Thank you for rating!"}
//           </span>
//         ) : (
//           <button
//             type="button"
//             onClick={() => handleRatingClick(rating)}
//             disabled={submitting || rating === 0}
//             className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded disabled:bg-gray-400"
//           >
//             {submitting ? "Submitting..." : "Submit Rating"}
//           </button>
//         )}
//       </div>
//     </div>
//   );
// };

// export default RatingComponent;

// src/components/RatingComponent.jsx
import React, { useState, useEffect } from "react";
import studentService from "../services/studentService";

const RatingComponent = ({ kuppiId, userRating, onRatingSubmit }) => {
  const [rating, setRating] = useState(userRating || 0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [hasRated, setHasRated] = useState(false);

  useEffect(() => {
    if (userRating > 0) {
      setHasRated(true);
      setSubmitted(true);
    }
  }, [userRating]);

  const handleRatingClick = async (newRating) => {
    if (submitting || hasRated) return;

    setSubmitting(true);
    setError("");

    try {
      await studentService.submitRating(kuppiId, newRating, comment);
      setRating(newRating);
      setHasRated(true);
      setSubmitted(true);
      if (onRatingSubmit) onRatingSubmit(newRating);
    } catch (err) {
      setError("Failed to submit rating. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-gray-200/50 dark:border-gray-700/50">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-5">
        {hasRated ? "Your Rating" : "Rate this Kuppi"}
      </h3>

      {/* Stars */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-gray-700 dark:text-gray-300 font-medium">
          Your Rating:
        </span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className="text-3xl focus:outline-none transition-transform hover:scale-110"
              onClick={() => !hasRated && handleRatingClick(star)}
              onMouseEnter={() => !hasRated && setHoverRating(star)}
              onMouseLeave={() => !hasRated && setHoverRating(0)}
              disabled={submitting || hasRated}
            >
              <span
                className={
                  hoverRating >= star || rating >= star
                    ? "text-yellow-400 drop-shadow-md"
                    : "text-gray-300 dark:text-gray-600"
                }
              >
                ★
              </span>
            </button>
          ))}
        </div>
      </div>

      {!hasRated && (
        <div className="mb-6">
          <label
            className="block text-gray-700 dark:text-gray-300 font-medium mb-2"
            htmlFor="comment"
          >
            Add a Comment (optional)
          </label>
          <textarea
            id="comment"
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-2xl 
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                     focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            rows="4"
            placeholder="Share your thoughts about this kuppi..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            disabled={submitting || hasRated}
          />
        </div>
      )}

      {error && (
        <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-4 mb-6 text-red-700 dark:text-red-300 rounded-2xl">
          {error}
        </div>
      )}

      <div className="flex justify-end">
        {submitted ? (
          <span className="text-green-600 dark:text-green-400 font-medium text-lg">
            {hasRated
              ? "Thank you! You've already rated this kuppi."
              : "Rating submitted successfully!"}
          </span>
        ) : (
          <button
            type="button"
            onClick={() => handleRatingClick(rating)}
            disabled={submitting || rating === 0}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                     text-white font-bold py-3 px-8 rounded-2xl shadow-lg disabled:opacity-50 transition-all duration-300"
          >
            {submitting ? "Submitting..." : "Submit Rating"}
          </button>
        )}
      </div>
    </div>
  );
};

export default RatingComponent;
