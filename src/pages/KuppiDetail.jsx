// // src/pages/KuppiDetail.jsx
// import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import studentService from "../services/studentService";
// import LoadingSpinner from "../components/LoadingSpinner";
// import PaymentModal from "../components/PaymentModal";
// import RatingComponent from "../components/RatingComponent";

// const KuppiDetail = () => {
//   const { id } = useParams();
//   const [kuppi, setKuppi] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
//   const [isPurchased, setIsPurchased] = useState(false);
//   const [userRating, setUserRating] = useState(0);
//   const [averageRating, setAverageRating] = useState(0);

//   useEffect(() => {
//     fetchKuppiDetail();
//     checkIfPurchased();
//   }, [id]);

//   const fetchKuppiDetail = async () => {
//     try {
//       const data = await studentService.getKuppiById(id);
//       setKuppi(data);
//       setAverageRating(data.averageRating || 0);
//     } catch (err) {
//       setError("Failed to load kuppi details.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const checkIfPurchased = async () => {
//     try {
//       const enrolled = await studentService.checkEnrollment(id);
//       setIsPurchased(enrolled);

//       if (enrolled) {
//         const ratingData = await studentService.getUserRating(id);
//         if (ratingData) {
//           setUserRating(ratingData.rating || 0);
//         }
//       }
//     } catch (err) {
//       console.error("Failed to check enrollment:", err);
//     }
//   };

//   const handlePurchaseSuccess = () => {
//     setIsPurchased(true);
//     fetchKuppiDetail(); // Refresh details
//   };

//   const handleRatingSubmit = (newRating) => {
//     setUserRating(newRating);
//     if (kuppi.ratingCount) {
//       const newAvg =
//         (averageRating * kuppi.ratingCount + newRating) /
//         (kuppi.ratingCount + 1);
//       setAverageRating(newAvg);
//       setKuppi((prev) => ({ ...prev, ratingCount: prev.ratingCount + 1 }));
//     }
//   };

//   if (loading) return <LoadingSpinner />;
//   if (error)
//     return (
//       <div className="text-red-600 text-center py-10 font-medium">{error}</div>
//     );
//   if (!kuppi)
//     return (
//       <div className="text-center py-10 text-gray-600 dark:text-gray-400">
//         Kuppi not found
//       </div>
//     );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 py-12">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
//         <div className="mb-8">
//           <Link
//             to="/student/dashboard"
//             className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium text-lg"
//           >
//             ← Back to Dashboard
//           </Link>
//         </div>

//         {/* Main Content */}
//         <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-gray-200/50 dark:border-gray-700/50">
//           {/* Hero Image */}
//           {kuppi.imageUrl && (
//             <div className="w-full h-96 overflow-hidden">
//               <img
//                 src={kuppi.imageUrl}
//                 alt={kuppi.title}
//                 className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
//               />
//             </div>
//           )}

//           <div className="p-10 lg:p-12">
//             <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
//               {/* Left Column */}
//               <div className="flex-1">
//                 <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
//                   {kuppi.title}
//                 </h1>

//                 {/* Rating */}
//                 <div className="flex items-center gap-4 mb-8">
//                   <div className="flex gap-1">
//                     {[1, 2, 3, 4, 5].map((star) => (
//                       <span
//                         key={star}
//                         className={`text-4xl ${star <= averageRating ? "text-yellow-400 drop-shadow-md" : "text-gray-300 dark:text-gray-600"}`}
//                       >
//                         ★
//                       </span>
//                     ))}
//                   </div>
//                   <div className="text-2xl font-bold text-gray-900 dark:text-white">
//                     {averageRating.toFixed(1)}
//                     <span className="text-lg font-normal text-gray-600 dark:text-gray-400 ml-2">
//                       ({kuppi.ratingCount || 0} ratings)
//                     </span>
//                   </div>
//                 </div>

//                 {/* Info Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
//                   <div className="space-y-4">
//                     <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
//                       Kuppi Details
//                     </h2>
//                     <div className="space-y-3 text-gray-700 dark:text-gray-300">
//                       <p>
//                         <span className="font-semibold">University:</span>{" "}
//                         {kuppi.universityName}
//                       </p>
//                       <p>
//                         <span className="font-semibold">Department:</span>{" "}
//                         {kuppi.departmentName}
//                       </p>
//                       <p>
//                         <span className="font-semibold">Degree:</span>{" "}
//                         {kuppi.degreeName}
//                       </p>
//                       <p>
//                         <span className="font-semibold">Subject:</span>{" "}
//                         {kuppi.subjectName}
//                       </p>
//                       <p>
//                         <span className="font-semibold">Academic Year:</span>{" "}
//                         {kuppi.academicYear}
//                       </p>
//                       <p>
//                         <span className="font-semibold">Tutor:</span>{" "}
//                         {kuppi.tutorFullName}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="space-y-4">
//                     <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
//                       Purchase
//                     </h2>
//                     <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 p-6 rounded-2xl">
//                       <p className="text-4xl font-extrabold text-indigo-700 dark:text-indigo-400 mb-6">
//                         LKR {kuppi.price?.toLocaleString()}
//                       </p>

//                       {isPurchased ? (
//                         <div className="bg-green-100 dark:bg-green-900/30 p-5 rounded-2xl text-center">
//                           <p className="text-xl font-bold text-green-700 dark:text-green-300">
//                             ✓ Purchased – Full Access Granted!
//                           </p>
//                         </div>
//                       ) : (
//                         <button
//                           onClick={() => setIsPaymentModalOpen(true)}
//                           className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
//                                    text-white font-bold py-5 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 text-xl"
//                         >
//                           Purchase Now →
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Description */}
//                 <div className="mb-10">
//                   <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
//                     Description
//                   </h2>
//                   <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
//                     {kuppi.description}
//                   </p>
//                 </div>

//                 {/* Rating Component */}
//                 {isPurchased && (
//                   <div className="mb-10">
//                     <RatingComponent
//                       kuppiId={parseInt(id)}
//                       userRating={userRating}
//                       onRatingSubmit={handleRatingSubmit}
//                     />
//                   </div>
//                 )}

//                 {/* Ask Question Button */}
//                 {isPurchased && (
//                   <Link
//                     to={`/student/purchased-kuppi/${id}/questions`}
//                     className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700
//                              text-white font-bold py-4 px-10 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 text-lg"
//                   >
//                     Ask a Question →
//                   </Link>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Gated Content */}
//         {isPurchased && kuppi.contents?.length > 0 && (
//           <div className="mt-16">
//             <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-10 text-center">
//               Kuppi Contents
//             </h2>
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//               {kuppi.contents.map((content, index) => (
//                 <div
//                   key={index}
//                   className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50"
//                 >
//                   <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
//                     {content.title}
//                   </h3>
//                   <p className="text-gray-600 dark:text-gray-300 mb-4">
//                     Type: <span className="font-semibold">{content.type}</span>
//                   </p>

//                   {content.type === "VIDEO" && content.url && (
//                     <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
//                       <iframe
//                         src={content.url.replace("watch?v=", "embed/")}
//                         title={content.title}
//                         className="w-full h-full"
//                         frameBorder="0"
//                         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                         allowFullScreen
//                       />
//                     </div>
//                   )}

//                   {content.type === "DOCUMENT" && content.textDescription && (
//                     <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
//                       {content.textDescription}
//                     </p>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>

//       <PaymentModal
//         isOpen={isPaymentModalOpen}
//         onClose={() => setIsPaymentModalOpen(false)}
//         kuppiId={parseInt(id)}
//         onPaymentSuccess={handlePurchaseSuccess}
//       />
//     </div>
//   );
// };

// export default KuppiDetail;

// src/pages/KuppiDetail.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";
import PaymentModal from "../components/PaymentModal";
import RatingComponent from "../components/RatingComponent";

const KuppiDetail = () => {
  const { id } = useParams();
  const [kuppi, setKuppi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isPurchased, setIsPurchased] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    fetchKuppiDetail();
    checkIfPurchased();
  }, [id]);

  const fetchKuppiDetail = async () => {
    try {
      const data = await studentService.getKuppiById(id);
      setKuppi(data);
      setAverageRating(data.averageRating || 0);
    } catch (err) {
      setError("Failed to load kuppi details.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const checkIfPurchased = async () => {
    try {
      const enrolled = await studentService.checkEnrollment(id);
      setIsPurchased(enrolled);

      if (enrolled) {
        const ratingData = await studentService.getUserRating(id);
        if (ratingData) {
          setUserRating(ratingData.rating || 0);
        }
      }
    } catch (err) {
      console.error("Failed to check enrollment:", err);
    }
  };

  const handlePurchaseSuccess = () => {
    setIsPurchased(true);
    fetchKuppiDetail();
  };

  const handleRatingSubmit = (newRating) => {
    setUserRating(newRating);
    if (kuppi.ratingCount) {
      const newAvg =
        (averageRating * kuppi.ratingCount + newRating) /
        (kuppi.ratingCount + 1);
      setAverageRating(newAvg);
      setKuppi((prev) => ({ ...prev, ratingCount: prev.ratingCount + 1 }));
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error)
    return (
      <div className="text-red-600 text-center py-10 font-medium">{error}</div>
    );
  if (!kuppi)
    return (
      <div className="text-center py-10 text-gray-600 dark:text-gray-400">
        Kuppi not found
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            to="/student/dashboard"
            className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 text-sm"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                clipRule="evenodd"
              />
            </svg>
            Back to Courses
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {/* Course Header with Image */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
              {/* Course Image Container */}
              <div className="relative w-full aspect-video bg-gray-200 dark:bg-gray-700">
                {!imageError && kuppi.imageUrl ? (
                  <img
                    src={kuppi.imageUrl}
                    alt={kuppi.title}
                    className="w-full h-full object-cover"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg
                      className="w-24 h-24 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}

                {/* Overlay with course type badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-black/70 text-white">
                    {kuppi.subjectName}
                  </span>
                </div>
              </div>

              {/* Course Title and Info */}
              <div className="p-6">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  {kuppi.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <div className="flex items-center">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    </svg>
                    {kuppi.universityName}
                  </div>
                  <div className="flex items-center">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {kuppi.departmentName}
                  </div>
                  <div className="flex items-center">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {kuppi.academicYear}
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-3">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className={`w-5 h-5 ${star <= averageRating ? "text-yellow-400" : "text-gray-300"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {averageRating.toFixed(1)}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    ({kuppi.ratingCount || 0} ratings)
                  </span>
                </div>
              </div>
            </div>

            {/* Course Description */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mt-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                About this course
              </h2>
              <div className="prose prose-gray dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {kuppi.description}
                </p>
              </div>
            </div>

            {/* Course Content (if purchased) */}
            {isPurchased && kuppi.contents?.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mt-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Course Content
                </h2>
                <div className="space-y-3">
                  {kuppi.contents.map((content, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {content.title}
                        </h3>
                        <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-gray-600 dark:text-gray-300">
                          {content.type}
                        </span>
                      </div>

                      {content.type === "VIDEO" && content.url && (
                        <div className="aspect-video rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 mt-3">
                          <iframe
                            src={content.url.replace("watch?v=", "embed/")}
                            title={content.title}
                            className="w-full h-full"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      )}

                      {content.type === "DOCUMENT" &&
                        content.textDescription && (
                          <p className="text-gray-600 dark:text-gray-400 text-sm mt-2 line-clamp-2">
                            {content.textDescription}
                          </p>
                        )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Rating Section (if purchased) */}
            {isPurchased && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mt-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Leave a Rating
                </h2>
                <RatingComponent
                  kuppiId={parseInt(id)}
                  userRating={userRating}
                  onRatingSubmit={handleRatingSubmit}
                />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 space-y-6">
              {/* Purchase Card */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
                <div className="p-6">
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">
                      LKR {kuppi.price?.toLocaleString()}
                    </span>
                  </div>

                  {isPurchased ? (
                    <div className="space-y-3">
                      <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg text-center">
                        <svg
                          className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-2"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <p className="text-green-700 dark:text-green-300 font-semibold">
                          Enrolled
                        </p>
                      </div>

                      <Link
                        to={`/student/purchased-kuppi/${id}/questions`}
                        className="block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
                      >
                        Ask a Question
                      </Link>
                    </div>
                  ) : (
                    <button
                      onClick={() => setIsPaymentModalOpen(true)}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                    >
                      Enroll Now
                    </button>
                  )}
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 p-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                    This course includes:
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li className="flex items-center">
                      <svg
                        className="w-4 h-4 text-green-500 mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {kuppi.contents?.length || 0} lessons
                    </li>
                    <li className="flex items-center">
                      <svg
                        className="w-4 h-4 text-green-500 mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Lifetime access
                    </li>
                    <li className="flex items-center">
                      <svg
                        className="w-4 h-4 text-green-500 mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Certificate of completion
                    </li>
                  </ul>
                </div>
              </div>

              {/* Course Details Card */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Course Details
                </h2>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      University
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {kuppi.universityName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Department
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {kuppi.departmentName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Degree
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {kuppi.degreeName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Subject
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {kuppi.subjectName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Academic Year
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {kuppi.academicYear}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Tutor
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {kuppi.tutorFullName}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        kuppiId={parseInt(id)}
        onPaymentSuccess={handlePurchaseSuccess}
      />
    </div>
  );
};

export default KuppiDetail;
