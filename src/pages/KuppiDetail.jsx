// // // // // // // // src/pages/KuppiDetail.jsx
// // // // // // // import React, { useState, useEffect } from "react";
// // // // // // // import { useParams, Link } from "react-router-dom";
// // // // // // // import studentService from "../services/studentService";
// // // // // // // import LoadingSpinner from "../components/LoadingSpinner";

// // // // // // // const KuppiDetail = () => {
// // // // // // //   const { id } = useParams();
// // // // // // //   const [kuppi, setKuppi] = useState(null);
// // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // //   const [error, setError] = useState("");

// // // // // // //   useEffect(() => {
// // // // // // //     fetchKuppiDetail();
// // // // // // //   }, [id]);

// // // // // // //   const fetchKuppiDetail = async () => {
// // // // // // //     try {
// // // // // // //       const data = await studentService.getKuppiById(id);
// // // // // // //       setKuppi(data);
// // // // // // //     } catch (err) {
// // // // // // //       setError("Failed to fetch kuppi details. Please try again.");
// // // // // // //       console.error(err);
// // // // // // //     } finally {
// // // // // // //       setLoading(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   if (loading) return <LoadingSpinner />;
// // // // // // //   if (error)
// // // // // // //     return <div className="text-red-600 text-center py-10">{error}</div>;
// // // // // // //   if (!kuppi) return <div className="text-center py-10">Kuppi not found</div>;

// // // // // // //   return (
// // // // // // //     <div className="container mx-auto px-4 py-8">
// // // // // // //       <div className="mb-6">
// // // // // // //         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
// // // // // // //           ← Back to Dashboard
// // // // // // //         </Link>
// // // // // // //       </div>

// // // // // // //       <div className="bg-white shadow-lg rounded-xl overflow-hidden">
// // // // // // //         <div className="p-6">
// // // // // // //           <h1 className="text-3xl font-bold text-gray-800 mb-4">
// // // // // // //             {kuppi.title}
// // // // // // //           </h1>

// // // // // // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// // // // // // //             <div>
// // // // // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // // // //                 Kuppi Information
// // // // // // //               </h2>
// // // // // // //               <div className="space-y-2">
// // // // // // //                 <p className="text-gray-600">
// // // // // // //                   <span className="font-medium">University:</span>{" "}
// // // // // // //                   {kuppi.universityName}
// // // // // // //                 </p>
// // // // // // //                 <p className="text-gray-600">
// // // // // // //                   <span className="font-medium">Department:</span>{" "}
// // // // // // //                   {kuppi.departmentName}
// // // // // // //                 </p>
// // // // // // //                 <p className="text-gray-600">
// // // // // // //                   <span className="font-medium">Degree:</span>{" "}
// // // // // // //                   {kuppi.degreeName}
// // // // // // //                 </p>
// // // // // // //                 <p className="text-gray-600">
// // // // // // //                   <span className="font-medium">Subject:</span>{" "}
// // // // // // //                   {kuppi.subjectName}
// // // // // // //                 </p>
// // // // // // //                 <p className="text-gray-600">
// // // // // // //                   <span className="font-medium">Academic Year:</span>{" "}
// // // // // // //                   {kuppi.academicYear}
// // // // // // //                 </p>
// // // // // // //                 <p className="text-gray-600">
// // // // // // //                   <span className="font-medium">Tutor:</span>{" "}
// // // // // // //                   {kuppi.tutorFullName}
// // // // // // //                 </p>
// // // // // // //               </div>
// // // // // // //             </div>

// // // // // // //             <div>
// // // // // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // // // //                 Purchase Information
// // // // // // //               </h2>
// // // // // // //               <div className="bg-blue-50 p-4 rounded-lg">
// // // // // // //                 <p className="text-2xl font-bold text-blue-600 mb-4">
// // // // // // //                   LKR {kuppi.price}
// // // // // // //                 </p>
// // // // // // //                 <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
// // // // // // //                   Purchase Kuppi
// // // // // // //                 </button>
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           </div>

// // // // // // //           <div>
// // // // // // //             <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // // // //               Description
// // // // // // //             </h2>
// // // // // // //             <p className="text-gray-600">{kuppi.description}</p>
// // // // // // //           </div>

// // // // // // //           {kuppi.contents && kuppi.contents.length > 0 && (
// // // // // // //             <div className="mt-6">
// // // // // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // // // //                 Kuppi Contents
// // // // // // //               </h2>
// // // // // // //               <div className="space-y-4">
// // // // // // //                 {kuppi.contents.map((content, index) => (
// // // // // // //                   <div
// // // // // // //                     key={index}
// // // // // // //                     className="border border-gray-200 rounded-lg p-4"
// // // // // // //                   >
// // // // // // //                     <h3 className="font-medium text-gray-800 mb-2">
// // // // // // //                       {content.title}
// // // // // // //                     </h3>
// // // // // // //                     <p className="text-sm text-gray-600 mb-2">
// // // // // // //                       Type: {content.type}
// // // // // // //                     </p>
// // // // // // //                     {content.type === "VIDEO" && content.url && (
// // // // // // //                       <div className="aspect-w-16 aspect-h-9">
// // // // // // //                         <iframe
// // // // // // //                           src={content.url.replace("watch?v=", "embed/")}
// // // // // // //                           title={content.title}
// // // // // // //                           className="w-full h-64 rounded-md"
// // // // // // //                           frameBorder="0"
// // // // // // //                           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// // // // // // //                           allowFullScreen
// // // // // // //                         ></iframe>
// // // // // // //                       </div>
// // // // // // //                     )}
// // // // // // //                     {content.type === "DOCUMENT" && content.textDescription && (
// // // // // // //                       <p className="text-gray-700">{content.textDescription}</p>
// // // // // // //                     )}
// // // // // // //                   </div>
// // // // // // //                 ))}
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           )}
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default KuppiDetail;

// // // // // // // // src/pages/KuppiDetail.jsx (updated)
// // // // // // // import React, { useState, useEffect } from "react";
// // // // // // // import { useParams, Link } from "react-router-dom";
// // // // // // // import studentService from "../services/studentService";
// // // // // // // import LoadingSpinner from "../components/LoadingSpinner";
// // // // // // // import PaymentModal from "../components/PaymentModal";

// // // // // // // const KuppiDetail = () => {
// // // // // // //   const { id } = useParams();
// // // // // // //   const [kuppi, setKuppi] = useState(null);
// // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // //   const [error, setError] = useState("");
// // // // // // //   const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
// // // // // // //   const [isPurchased, setIsPurchased] = useState(false);

// // // // // // //   useEffect(() => {
// // // // // // //     fetchKuppiDetail();
// // // // // // //     checkIfPurchased();
// // // // // // //   }, [id]);

// // // // // // //   const fetchKuppiDetail = async () => {
// // // // // // //     try {
// // // // // // //       const data = await studentService.getKuppiById(id);
// // // // // // //       setKuppi(data);
// // // // // // //     } catch (err) {
// // // // // // //       setError("Failed to fetch kuppi details. Please try again.");
// // // // // // //       console.error(err);
// // // // // // //     } finally {
// // // // // // //       setLoading(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const checkIfPurchased = async () => {
// // // // // // //     try {
// // // // // // //       const isEnrolled = await studentService.checkEnrollment(id);
// // // // // // //       setIsPurchased(isEnrolled);
// // // // // // //     } catch (err) {
// // // // // // //       console.error("Failed to check enrollment status:", err);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const handlePurchaseSuccess = () => {
// // // // // // //     setIsPurchased(true);
// // // // // // //   };

// // // // // // //   if (loading) return <LoadingSpinner />;
// // // // // // //   if (error)
// // // // // // //     return <div className="text-red-600 text-center py-10">{error}</div>;
// // // // // // //   if (!kuppi) return <div className="text-center py-10">Kuppi not found</div>;

// // // // // // //   return (
// // // // // // //     <div className="container mx-auto px-4 py-8">
// // // // // // //       <div className="mb-6">
// // // // // // //         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
// // // // // // //           ← Back to Dashboard
// // // // // // //         </Link>
// // // // // // //       </div>

// // // // // // //       <div className="bg-white shadow-lg rounded-xl overflow-hidden">
// // // // // // //         <div className="p-6">
// // // // // // //           <h1 className="text-3xl font-bold text-gray-800 mb-4">
// // // // // // //             {kuppi.title}
// // // // // // //           </h1>

// // // // // // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// // // // // // //             <div>
// // // // // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // // // //                 Kuppi Information
// // // // // // //               </h2>
// // // // // // //               <div className="space-y-2">
// // // // // // //                 <p className="text-gray-600">
// // // // // // //                   <span className="font-medium">University:</span>{" "}
// // // // // // //                   {kuppi.universityName}
// // // // // // //                 </p>
// // // // // // //                 <p className="text-gray-600">
// // // // // // //                   <span className="font-medium">Department:</span>{" "}
// // // // // // //                   {kuppi.departmentName}
// // // // // // //                 </p>
// // // // // // //                 <p className="text-gray-600">
// // // // // // //                   <span className="font-medium">Degree:</span>{" "}
// // // // // // //                   {kuppi.degreeName}
// // // // // // //                 </p>
// // // // // // //                 <p className="text-gray-600">
// // // // // // //                   <span className="font-medium">Subject:</span>{" "}
// // // // // // //                   {kuppi.subjectName}
// // // // // // //                 </p>
// // // // // // //                 <p className="text-gray-600">
// // // // // // //                   <span className="font-medium">Academic Year:</span>{" "}
// // // // // // //                   {kuppi.academicYear}
// // // // // // //                 </p>
// // // // // // //                 <p className="text-gray-600">
// // // // // // //                   <span className="font-medium">Tutor:</span>{" "}
// // // // // // //                   {kuppi.tutorFullName}
// // // // // // //                 </p>
// // // // // // //               </div>
// // // // // // //             </div>

// // // // // // //             <div>
// // // // // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // // // //                 Purchase Information
// // // // // // //               </h2>
// // // // // // //               <div className="bg-blue-50 p-4 rounded-lg">
// // // // // // //                 <p className="text-2xl font-bold text-blue-600 mb-4">
// // // // // // //                   LKR {kuppi.price}
// // // // // // //                 </p>

// // // // // // //                 {isPurchased ? (
// // // // // // //                   <div className="bg-green-100 text-green-800 p-3 rounded-md text-center">
// // // // // // //                     <p className="font-semibold">✓ Purchased</p>
// // // // // // //                     <p className="text-sm">You have access to this kuppi</p>
// // // // // // //                   </div>
// // // // // // //                 ) : (
// // // // // // //                   <button
// // // // // // //                     className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
// // // // // // //                     onClick={() => setIsPaymentModalOpen(true)}
// // // // // // //                   >
// // // // // // //                     Purchase Kuppi
// // // // // // //                   </button>
// // // // // // //                 )}
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           </div>

// // // // // // //           <div>
// // // // // // //             <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // // // //               Description
// // // // // // //             </h2>
// // // // // // //             <p className="text-gray-600">{kuppi.description}</p>
// // // // // // //           </div>

// // // // // // //           {kuppi.contents && kuppi.contents.length > 0 && (
// // // // // // //             <div className="mt-6">
// // // // // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // // // //                 Kuppi Contents
// // // // // // //               </h2>
// // // // // // //               <div className="space-y-4">
// // // // // // //                 {kuppi.contents.map((content, index) => (
// // // // // // //                   <div
// // // // // // //                     key={index}
// // // // // // //                     className="border border-gray-200 rounded-lg p-4"
// // // // // // //                   >
// // // // // // //                     <h3 className="font-medium text-gray-800 mb-2">
// // // // // // //                       {content.title}
// // // // // // //                     </h3>
// // // // // // //                     <p className="text-sm text-gray-600 mb-2">
// // // // // // //                       Type: {content.type}
// // // // // // //                     </p>

// // // // // // //                     {content.type === "VIDEO" && content.url && (
// // // // // // //                       <div className="aspect-w-16 aspect-h-9">
// // // // // // //                         <iframe
// // // // // // //                           src={content.url.replace("watch?v=", "embed/")}
// // // // // // //                           title={content.title}
// // // // // // //                           className="w-full h-64 rounded-md"
// // // // // // //                           frameBorder="0"
// // // // // // //                           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// // // // // // //                           allowFullScreen
// // // // // // //                         ></iframe>
// // // // // // //                       </div>
// // // // // // //                     )}

// // // // // // //                     {content.type === "DOCUMENT" && content.textDescription && (
// // // // // // //                       <p className="text-gray-700">{content.textDescription}</p>
// // // // // // //                     )}
// // // // // // //                   </div>
// // // // // // //                 ))}
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           )}

// // // // // // //           {isPurchased && (
// // // // // // //             <div className="mt-6">
// // // // // // //               <Link
// // // // // // //                 to={`/student/purchased-kuppi/${id}/questions`}
// // // // // // //                 className="inline-block bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
// // // // // // //               >
// // // // // // //                 Ask a Question About This Kuppi
// // // // // // //               </Link>
// // // // // // //             </div>
// // // // // // //           )}
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       <PaymentModal
// // // // // // //         isOpen={isPaymentModalOpen}
// // // // // // //         onClose={() => setIsPaymentModalOpen(false)}
// // // // // // //         kuppiId={parseInt(id)}
// // // // // // //         onPaymentSuccess={handlePurchaseSuccess}
// // // // // // //       />
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default KuppiDetail;

// // // // // // // src/pages/KuppiDetail.jsx
// // // // // // import React, { useState, useEffect } from "react";
// // // // // // import { useParams, Link } from "react-router-dom";
// // // // // // import studentService from "../services/studentService";
// // // // // // import LoadingSpinner from "../components/LoadingSpinner";
// // // // // // import PaymentModal from "../components/PaymentModal";

// // // // // // const KuppiDetail = () => {
// // // // // //   const { id } = useParams();
// // // // // //   const [kuppi, setKuppi] = useState(null);
// // // // // //   const [loading, setLoading] = useState(true);
// // // // // //   const [error, setError] = useState("");
// // // // // //   const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
// // // // // //   const [isPurchased, setIsPurchased] = useState(false);

// // // // // //   useEffect(() => {
// // // // // //     fetchKuppiDetail();
// // // // // //     checkIfPurchased();
// // // // // //   }, [id]);

// // // // // //   const fetchKuppiDetail = async () => {
// // // // // //     try {
// // // // // //       const data = await studentService.getKuppiById(id);
// // // // // //       setKuppi(data);
// // // // // //     } catch (err) {
// // // // // //       setError("Failed to fetch kuppi details. Please try again.");
// // // // // //       console.error(err);
// // // // // //     } finally {
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   const checkIfPurchased = async () => {
// // // // // //     try {
// // // // // //       const isEnrolled = await studentService.checkEnrollment(id);
// // // // // //       setIsPurchased(isEnrolled);
// // // // // //     } catch (err) {
// // // // // //       console.error("Failed to check enrollment status:", err);
// // // // // //     }
// // // // // //   };

// // // // // //   const handlePurchaseSuccess = () => {
// // // // // //     setIsPurchased(true);
// // // // // //   };

// // // // // //   if (loading) return <LoadingSpinner />;
// // // // // //   if (error)
// // // // // //     return <div className="text-red-600 text-center py-10">{error}</div>;
// // // // // //   if (!kuppi) return <div className="text-center py-10">Kuppi not found</div>;

// // // // // //   return (
// // // // // //     <div className="container mx-auto px-4 py-8">
// // // // // //       <div className="mb-6">
// // // // // //         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
// // // // // //           ← Back to Dashboard
// // // // // //         </Link>
// // // // // //       </div>

// // // // // //       <div className="bg-white shadow-lg rounded-xl overflow-hidden">
// // // // // //         <div className="p-6">
// // // // // //           <h1 className="text-3xl font-bold text-gray-800 mb-4">
// // // // // //             {kuppi.title}
// // // // // //           </h1>

// // // // // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// // // // // //             <div>
// // // // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // // //                 Kuppi Information
// // // // // //               </h2>
// // // // // //               <div className="space-y-2">
// // // // // //                 <p className="text-gray-600">
// // // // // //                   <span className="font-medium">University:</span>{" "}
// // // // // //                   {kuppi.universityName}
// // // // // //                 </p>
// // // // // //                 <p className="text-gray-600">
// // // // // //                   <span className="font-medium">Department:</span>{" "}
// // // // // //                   {kuppi.departmentName}
// // // // // //                 </p>
// // // // // //                 <p className="text-gray-600">
// // // // // //                   <span className="font-medium">Degree:</span>{" "}
// // // // // //                   {kuppi.degreeName}
// // // // // //                 </p>
// // // // // //                 <p className="text-gray-600">
// // // // // //                   <span className="font-medium">Subject:</span>{" "}
// // // // // //                   {kuppi.subjectName}
// // // // // //                 </p>
// // // // // //                 <p className="text-gray-600">
// // // // // //                   <span className="font-medium">Academic Year:</span>{" "}
// // // // // //                   {kuppi.academicYear}
// // // // // //                 </p>
// // // // // //                 <p className="text-gray-600">
// // // // // //                   <span className="font-medium">Tutor:</span>{" "}
// // // // // //                   {kuppi.tutorFullName}
// // // // // //                 </p>
// // // // // //               </div>
// // // // // //             </div>

// // // // // //             <div>
// // // // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // // //                 Purchase Information
// // // // // //               </h2>
// // // // // //               <div className="bg-blue-50 p-4 rounded-lg">
// // // // // //                 <p className="text-2xl font-bold text-blue-600 mb-4">
// // // // // //                   LKR {kuppi.price}
// // // // // //                 </p>

// // // // // //                 {isPurchased ? (
// // // // // //                   <div className="bg-green-100 text-green-800 p-3 rounded-md text-center">
// // // // // //                     <p className="font-semibold">✓ Purchased</p>
// // // // // //                     <p className="text-sm">You have access to this kuppi</p>
// // // // // //                   </div>
// // // // // //                 ) : (
// // // // // //                   <button
// // // // // //                     className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
// // // // // //                     onClick={() => setIsPaymentModalOpen(true)}
// // // // // //                   >
// // // // // //                     Purchase Kuppi
// // // // // //                   </button>
// // // // // //                 )}
// // // // // //               </div>
// // // // // //             </div>
// // // // // //           </div>

// // // // // //           <div>
// // // // // //             <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // // //               Description
// // // // // //             </h2>
// // // // // //             <p className="text-gray-600">{kuppi.description}</p>
// // // // // //           </div>

// // // // // //           {kuppi.contents && kuppi.contents.length > 0 && (
// // // // // //             <div className="mt-6">
// // // // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // // //                 Kuppi Contents
// // // // // //               </h2>
// // // // // //               <div className="space-y-4">
// // // // // //                 {kuppi.contents.map((content, index) => (
// // // // // //                   <div
// // // // // //                     key={index}
// // // // // //                     className="border border-gray-200 rounded-lg p-4"
// // // // // //                   >
// // // // // //                     <h3 className="font-medium text-gray-800 mb-2">
// // // // // //                       {content.title}
// // // // // //                     </h3>
// // // // // //                     <p className="text-sm text-gray-600 mb-2">
// // // // // //                       Type: {content.type}
// // // // // //                     </p>

// // // // // //                     {content.type === "VIDEO" && content.url && (
// // // // // //                       <div className="aspect-w-16 aspect-h-9">
// // // // // //                         <iframe
// // // // // //                           src={content.url.replace("watch?v=", "embed/")}
// // // // // //                           title={content.title}
// // // // // //                           className="w-full h-64 rounded-md"
// // // // // //                           frameBorder="0"
// // // // // //                           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// // // // // //                           allowFullScreen
// // // // // //                         ></iframe>
// // // // // //                       </div>
// // // // // //                     )}

// // // // // //                     {content.type === "DOCUMENT" && content.textDescription && (
// // // // // //                       <p className="text-gray-700">{content.textDescription}</p>
// // // // // //                     )}
// // // // // //                   </div>
// // // // // //                 ))}
// // // // // //               </div>
// // // // // //             </div>
// // // // // //           )}

// // // // // //           {isPurchased && (
// // // // // //             <div className="mt-6">
// // // // // //               <Link
// // // // // //                 to={`/student/purchased-kuppi/${id}/questions`}
// // // // // //                 className="inline-block bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
// // // // // //               >
// // // // // //                 Ask a Question About This Kuppi
// // // // // //               </Link>
// // // // // //             </div>
// // // // // //           )}
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       <PaymentModal
// // // // // //         isOpen={isPaymentModalOpen}
// // // // // //         onClose={() => setIsPaymentModalOpen(false)}
// // // // // //         kuppiId={parseInt(id)}
// // // // // //         onPaymentSuccess={handlePurchaseSuccess}
// // // // // //       />
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default KuppiDetail;

// // // // // // src/pages/KuppiDetail.jsx (updated)
// // // // // import React, { useState, useEffect } from "react";
// // // // // import { useParams, Link } from "react-router-dom";
// // // // // import studentService from "../services/studentService";
// // // // // import LoadingSpinner from "../components/LoadingSpinner";
// // // // // import PaymentModal from "../components/PaymentModal";
// // // // // import RatingComponent from "../components/RatingComponent";

// // // // // const KuppiDetail = () => {
// // // // //   const { id } = useParams();
// // // // //   const [kuppi, setKuppi] = useState(null);
// // // // //   const [loading, setLoading] = useState(true);
// // // // //   const [error, setError] = useState("");
// // // // //   const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
// // // // //   const [isPurchased, setIsPurchased] = useState(false);
// // // // //   const [userRating, setUserRating] = useState(0);
// // // // //   const [averageRating, setAverageRating] = useState(0);

// // // // //   useEffect(() => {
// // // // //     fetchKuppiDetail();
// // // // //     checkIfPurchased();
// // // // //   }, [id]);

// // // // //   const fetchKuppiDetail = async () => {
// // // // //     try {
// // // // //       const data = await studentService.getKuppiById(id);
// // // // //       setKuppi(data);
// // // // //       setAverageRating(data.averageRating || 0);
// // // // //     } catch (err) {
// // // // //       setError("Failed to fetch kuppi details. Please try again.");
// // // // //       console.error(err);
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   const checkIfPurchased = async () => {
// // // // //     try {
// // // // //       const isEnrolled = await studentService.checkEnrollment(id);
// // // // //       setIsPurchased(isEnrolled);

// // // // //       // If purchased, get user's rating
// // // // //       if (isEnrolled) {
// // // // //         try {
// // // // //           const ratingData = await studentService.getUserRating(id);
// // // // //           setUserRating(ratingData.rating || 0);
// // // // //         } catch (err) {
// // // // //           // User might not have rated yet
// // // // //           console.log("No rating found for this kuppi");
// // // // //         }
// // // // //       }
// // // // //     } catch (err) {
// // // // //       console.error("Failed to check enrollment status:", err);
// // // // //     }
// // // // //   };

// // // // //   const handlePurchaseSuccess = () => {
// // // // //     setIsPurchased(true);
// // // // //   };

// // // // //   const handleRatingSubmit = (newRating) => {
// // // // //     setUserRating(newRating);
// // // // //     // Recalculate average rating
// // // // //     if (kuppi.ratingCount !== undefined) {
// // // // //       const newAverage =
// // // // //         (averageRating * kuppi.ratingCount + newRating) /
// // // // //         (kuppi.ratingCount + 1);
// // // // //       setAverageRating(newAverage);
// // // // //       setKuppi((prev) => ({
// // // // //         ...prev,
// // // // //         ratingCount: prev.ratingCount + 1,
// // // // //       }));
// // // // //     }
// // // // //   };

// // // // //   if (loading) return <LoadingSpinner />;
// // // // //   if (error)
// // // // //     return <div className="text-red-600 text-center py-10">{error}</div>;
// // // // //   if (!kuppi) return <div className="text-center py-10">Kuppi not found</div>;

// // // // //   return (
// // // // //     <div className="container mx-auto px-4 py-8">
// // // // //       <div className="mb-6">
// // // // //         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
// // // // //           ← Back to Dashboard
// // // // //         </Link>
// // // // //       </div>

// // // // //       <div className="bg-white shadow-lg rounded-xl overflow-hidden">
// // // // //         <div className="p-6">
// // // // //           <h1 className="text-3xl font-bold text-gray-800 mb-4">
// // // // //             {kuppi.title}
// // // // //           </h1>

// // // // //           {/* Rating Display */}
// // // // //           <div className="flex items-center mb-4">
// // // // //             <div className="flex space-x-1 mr-2">
// // // // //               {[1, 2, 3, 4, 5].map((star) => (
// // // // //                 <span
// // // // //                   key={star}
// // // // //                   className={
// // // // //                     star <= averageRating
// // // // //                       ? "text-yellow-400 text-xl"
// // // // //                       : "text-gray-300 text-xl"
// // // // //                   }
// // // // //                 >
// // // // //                   ★
// // // // //                 </span>
// // // // //               ))}
// // // // //             </div>
// // // // //             <span className="text-sm text-gray-600">
// // // // //               {averageRating.toFixed(1)} ({kuppi.ratingCount || 0} ratings)
// // // // //             </span>
// // // // //           </div>

// // // // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// // // // //             <div>
// // // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // //                 Kuppi Information
// // // // //               </h2>
// // // // //               <div className="space-y-2">
// // // // //                 <p className="text-gray-600">
// // // // //                   <span className="font-medium">University:</span>{" "}
// // // // //                   {kuppi.universityName}
// // // // //                 </p>
// // // // //                 <p className="text-gray-600">
// // // // //                   <span className="font-medium">Department:</span>{" "}
// // // // //                   {kuppi.departmentName}
// // // // //                 </p>
// // // // //                 <p className="text-gray-600">
// // // // //                   <span className="font-medium">Degree:</span>{" "}
// // // // //                   {kuppi.degreeName}
// // // // //                 </p>
// // // // //                 <p className="text-gray-600">
// // // // //                   <span className="font-medium">Subject:</span>{" "}
// // // // //                   {kuppi.subjectName}
// // // // //                 </p>
// // // // //                 <p className="text-gray-600">
// // // // //                   <span className="font-medium">Academic Year:</span>{" "}
// // // // //                   {kuppi.academicYear}
// // // // //                 </p>
// // // // //                 <p className="text-gray-600">
// // // // //                   <span className="font-medium">Tutor:</span>{" "}
// // // // //                   {kuppi.tutorFullName}
// // // // //                 </p>
// // // // //               </div>
// // // // //             </div>
// // // // //             <div>
// // // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // //                 Purchase Information
// // // // //               </h2>
// // // // //               <div className="bg-blue-50 p-4 rounded-lg">
// // // // //                 <p className="text-2xl font-bold text-blue-600 mb-4">
// // // // //                   LKR {kuppi.price}
// // // // //                 </p>
// // // // //                 {isPurchased ? (
// // // // //                   <div className="bg-green-100 text-green-800 p-3 rounded-md text-center">
// // // // //                     <p className="font-semibold">✓ Purchased</p>
// // // // //                     <p className="text-sm">You have access to this kuppi</p>
// // // // //                   </div>
// // // // //                 ) : (
// // // // //                   <button
// // // // //                     className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
// // // // //                     onClick={() => setIsPaymentModalOpen(true)}
// // // // //                   >
// // // // //                     Purchase Kuppi
// // // // //                   </button>
// // // // //                 )}
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>

// // // // //           <div>
// // // // //             <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // //               Description
// // // // //             </h2>
// // // // //             <p className="text-gray-600">{kuppi.description}</p>
// // // // //           </div>

// // // // //           {/* Rating Component - Only show if purchased */}
// // // // //           {isPurchased && (
// // // // //             <div className="mt-6 p-4 bg-gray-50 rounded-lg">
// // // // //               <RatingComponent
// // // // //                 kuppiId={parseInt(id)}
// // // // //                 userRating={userRating}
// // // // //                 onRatingSubmit={handleRatingSubmit}
// // // // //               />
// // // // //             </div>
// // // // //           )}

// // // // //           {kuppi.contents && kuppi.contents.length > 0 && (
// // // // //             <div className="mt-6">
// // // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // // //                 Kuppi Contents
// // // // //               </h2>
// // // // //               <div className="space-y-4">
// // // // //                 {kuppi.contents.map((content, index) => (
// // // // //                   <div
// // // // //                     key={index}
// // // // //                     className="border border-gray-200 rounded-lg p-4"
// // // // //                   >
// // // // //                     <h3 className="font-medium text-gray-800 mb-2">
// // // // //                       {content.title}
// // // // //                     </h3>
// // // // //                     <p className="text-sm text-gray-600 mb-2">
// // // // //                       Type: {content.type}
// // // // //                     </p>
// // // // //                     {content.type === "VIDEO" && content.url && (
// // // // //                       <div className="aspect-w-16 aspect-h-9">
// // // // //                         <iframe
// // // // //                           src={content.url.replace("watch?v=", "embed/")}
// // // // //                           title={content.title}
// // // // //                           className="w-full h-64 rounded-md"
// // // // //                           frameBorder="0"
// // // // //                           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// // // // //                           allowFullScreen
// // // // //                         ></iframe>
// // // // //                       </div>
// // // // //                     )}
// // // // //                     {content.type === "DOCUMENT" && content.textDescription && (
// // // // //                       <p className="text-gray-700">{content.textDescription}</p>
// // // // //                     )}
// // // // //                   </div>
// // // // //                 ))}
// // // // //               </div>
// // // // //             </div>
// // // // //           )}

// // // // //           {isPurchased && (
// // // // //             <div className="mt-6">
// // // // //               <Link
// // // // //                 to={`/student/purchased-kuppi/${id}/questions`}
// // // // //                 className="inline-block bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
// // // // //               >
// // // // //                 Ask a Question About This Kuppi
// // // // //               </Link>
// // // // //             </div>
// // // // //           )}
// // // // //         </div>
// // // // //       </div>

// // // // //       <PaymentModal
// // // // //         isOpen={isPaymentModalOpen}
// // // // //         onClose={() => setIsPaymentModalOpen(false)}
// // // // //         kuppiId={parseInt(id)}
// // // // //         onPaymentSuccess={handlePurchaseSuccess}
// // // // //       />
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default KuppiDetail;

// // // // // src/pages/KuppiDetail.jsx (updated)
// // // // import React, { useState, useEffect } from "react";
// // // // import { useParams, Link } from "react-router-dom";
// // // // import studentService from "../services/studentService";
// // // // import LoadingSpinner from "../components/LoadingSpinner";
// // // // import PaymentModal from "../components/PaymentModal";
// // // // import RatingComponent from "../components/RatingComponent";

// // // // const KuppiDetail = () => {
// // // //   const { id } = useParams();
// // // //   const [kuppi, setKuppi] = useState(null);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [error, setError] = useState("");
// // // //   const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
// // // //   const [isPurchased, setIsPurchased] = useState(false);
// // // //   const [userRating, setUserRating] = useState(0);
// // // //   const [userComment, setUserComment] = useState("");
// // // //   const [averageRating, setAverageRating] = useState(0);

// // // //   useEffect(() => {
// // // //     fetchKuppiDetail();
// // // //     checkIfPurchased();
// // // //   }, [id]);

// // // //   const fetchKuppiDetail = async () => {
// // // //     try {
// // // //       const data = await studentService.getKuppiById(id);
// // // //       setKuppi(data);
// // // //       setAverageRating(data.averageRating || 0);
// // // //     } catch (err) {
// // // //       setError("Failed to fetch kuppi details. Please try again.");
// // // //       console.error(err);
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   const checkIfPurchased = async () => {
// // // //     try {
// // // //       const isEnrolled = await studentService.checkEnrollment(id);
// // // //       setIsPurchased(isEnrolled);

// // // //       // If purchased, get user's rating
// // // //       if (isEnrolled) {
// // // //         try {
// // // //           const ratingData = await studentService.getUserRating(id);
// // // //           setUserRating(ratingData.rating || 0);
// // // //           setUserComment(ratingData.comment || "");
// // // //         } catch (err) {
// // // //           // User might not have rated yet
// // // //           console.log("No rating found for this kuppi");
// // // //         }
// // // //       }
// // // //     } catch (err) {
// // // //       console.error("Failed to check enrollment status:", err);
// // // //     }
// // // //   };

// // // //   const handlePurchaseSuccess = () => {
// // // //     setIsPurchased(true);
// // // //   };

// // // //   const handleRatingSubmit = (newRating) => {
// // // //     setUserRating(newRating);
// // // //     // Recalculate average rating
// // // //     if (kuppi.ratingCount !== undefined) {
// // // //       const newAverage =
// // // //         (averageRating * kuppi.ratingCount + newRating) /
// // // //         (kuppi.ratingCount + 1);
// // // //       setAverageRating(newAverage);
// // // //       setKuppi((prev) => ({
// // // //         ...prev,
// // // //         ratingCount: prev.ratingCount + 1,
// // // //       }));
// // // //     }
// // // //   };

// // // //   if (loading) return <LoadingSpinner />;
// // // //   if (error)
// // // //     return <div className="text-red-600 text-center py-10">{error}</div>;
// // // //   if (!kuppi) return <div className="text-center py-10">Kuppi not found</div>;

// // // //   return (
// // // //     <div className="container mx-auto px-4 py-8">
// // // //       <div className="mb-6">
// // // //         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
// // // //           ← Back to Dashboard
// // // //         </Link>
// // // //       </div>

// // // //       <div className="bg-white shadow-lg rounded-xl overflow-hidden">
// // // //         <div className="p-6">
// // // //           <h1 className="text-3xl font-bold text-gray-800 mb-4">
// // // //             {kuppi.title}
// // // //           </h1>

// // // //           {/* Rating Display */}
// // // //           <div className="flex items-center mb-4">
// // // //             <div className="flex space-x-1 mr-2">
// // // //               {[1, 2, 3, 4, 5].map((star) => (
// // // //                 <span
// // // //                   key={star}
// // // //                   className={
// // // //                     star <= averageRating
// // // //                       ? "text-yellow-400 text-xl"
// // // //                       : "text-gray-300 text-xl"
// // // //                   }
// // // //                 >
// // // //                   ★
// // // //                 </span>
// // // //               ))}
// // // //             </div>
// // // //             <span className="text-sm text-gray-600">
// // // //               {averageRating.toFixed(1)} ({kuppi.ratingCount || 0} ratings)
// // // //             </span>
// // // //           </div>

// // // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// // // //             <div>
// // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // //                 Kuppi Information
// // // //               </h2>
// // // //               <div className="space-y-2">
// // // //                 <p className="text-gray-600">
// // // //                   <span className="font-medium">University:</span>{" "}
// // // //                   {kuppi.universityName}
// // // //                 </p>
// // // //                 <p className="text-gray-600">
// // // //                   <span className="font-medium">Department:</span>{" "}
// // // //                   {kuppi.departmentName}
// // // //                 </p>
// // // //                 <p className="text-gray-600">
// // // //                   <span className="font-medium">Degree:</span>{" "}
// // // //                   {kuppi.degreeName}
// // // //                 </p>
// // // //                 <p className="text-gray-600">
// // // //                   <span className="font-medium">Subject:</span>{" "}
// // // //                   {kuppi.subjectName}
// // // //                 </p>
// // // //                 <p className="text-gray-600">
// // // //                   <span className="font-medium">Academic Year:</span>{" "}
// // // //                   {kuppi.academicYear}
// // // //                 </p>
// // // //                 <p className="text-gray-600">
// // // //                   <span className="font-medium">Tutor:</span>{" "}
// // // //                   {kuppi.tutorFullName}
// // // //                 </p>
// // // //               </div>
// // // //             </div>
// // // //             <div>
// // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // //                 Purchase Information
// // // //               </h2>
// // // //               <div className="bg-blue-50 p-4 rounded-lg">
// // // //                 <p className="text-2xl font-bold text-blue-600 mb-4">
// // // //                   LKR {kuppi.price}
// // // //                 </p>
// // // //                 {isPurchased ? (
// // // //                   <div className="bg-green-100 text-green-800 p-3 rounded-md text-center">
// // // //                     <p className="font-semibold">✓ Purchased</p>
// // // //                     <p className="text-sm">You have access to this kuppi</p>
// // // //                   </div>
// // // //                 ) : (
// // // //                   <button
// // // //                     className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
// // // //                     onClick={() => setIsPaymentModalOpen(true)}
// // // //                   >
// // // //                     Purchase Kuppi
// // // //                   </button>
// // // //                 )}
// // // //               </div>
// // // //             </div>
// // // //           </div>

// // // //           <div>
// // // //             <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // //               Description
// // // //             </h2>
// // // //             <p className="text-gray-600">{kuppi.description}</p>
// // // //           </div>

// // // //           {/* Rating Component - Only show if purchased */}
// // // //           {isPurchased && (
// // // //             <div className="mt-6 p-4 bg-gray-50 rounded-lg">
// // // //               <RatingComponent
// // // //                 kuppiId={parseInt(id)}
// // // //                 userRating={userRating}
// // // //                 onRatingSubmit={handleRatingSubmit}
// // // //               />
// // // //             </div>
// // // //           )}

// // // //           {kuppi.contents && kuppi.contents.length > 0 && (
// // // //             <div className="mt-6">
// // // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // // //                 Kuppi Contents
// // // //               </h2>
// // // //               <div className="space-y-4">
// // // //                 {kuppi.contents.map((content, index) => (
// // // //                   <div
// // // //                     key={index}
// // // //                     className="border border-gray-200 rounded-lg p-4"
// // // //                   >
// // // //                     <h3 className="font-medium text-gray-800 mb-2">
// // // //                       {content.title}
// // // //                     </h3>
// // // //                     <p className="text-sm text-gray-600 mb-2">
// // // //                       Type: {content.type}
// // // //                     </p>
// // // //                     {content.type === "VIDEO" && content.url && (
// // // //                       <div className="aspect-w-16 aspect-h-9">
// // // //                         <iframe
// // // //                           src={content.url.replace("watch?v=", "embed/")}
// // // //                           title={content.title}
// // // //                           className="w-full h-64 rounded-md"
// // // //                           frameBorder="0"
// // // //                           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// // // //                           allowFullScreen
// // // //                         ></iframe>
// // // //                       </div>
// // // //                     )}
// // // //                     {content.type === "DOCUMENT" && content.textDescription && (
// // // //                       <p className="text-gray-700">{content.textDescription}</p>
// // // //                     )}
// // // //                   </div>
// // // //                 ))}
// // // //               </div>
// // // //             </div>
// // // //           )}

// // // //           {isPurchased && (
// // // //             <div className="mt-6">
// // // //               <Link
// // // //                 to={`/student/purchased-kuppi/${id}/questions`}
// // // //                 className="inline-block bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
// // // //               >
// // // //                 Ask a Question About This Kuppi
// // // //               </Link>
// // // //             </div>
// // // //           )}
// // // //         </div>
// // // //       </div>

// // // //       <PaymentModal
// // // //         isOpen={isPaymentModalOpen}
// // // //         onClose={() => setIsPaymentModalOpen(false)}
// // // //         kuppiId={parseInt(id)}
// // // //         onPaymentSuccess={handlePurchaseSuccess}
// // // //       />
// // // //     </div>
// // // //   );
// // // // };

// // // // export default KuppiDetail;

// // // // src/pages/KuppiDetail.jsx (updated)
// // // import React, { useState, useEffect } from "react";
// // // import { useParams, Link } from "react-router-dom";
// // // import studentService from "../services/studentService";
// // // import LoadingSpinner from "../components/LoadingSpinner";
// // // import PaymentModal from "../components/PaymentModal";
// // // import RatingComponent from "../components/RatingComponent";

// // // const KuppiDetail = () => {
// // //   const { id } = useParams();
// // //   const [kuppi, setKuppi] = useState(null);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");
// // //   const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
// // //   const [isPurchased, setIsPurchased] = useState(false);
// // //   const [userRating, setUserRating] = useState(0);
// // //   const [userComment, setUserComment] = useState("");
// // //   const [averageRating, setAverageRating] = useState(0);

// // //   useEffect(() => {
// // //     fetchKuppiDetail();
// // //     checkIfPurchased();
// // //   }, [id]);

// // //   const fetchKuppiDetail = async () => {
// // //     try {
// // //       const data = await studentService.getKuppiById(id);
// // //       setKuppi(data);
// // //       setAverageRating(data.averageRating || 0);
// // //     } catch (err) {
// // //       setError("Failed to fetch kuppi details. Please try again.");
// // //       console.error(err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const checkIfPurchased = async () => {
// // //     try {
// // //       const isEnrolled = await studentService.checkEnrollment(id);
// // //       setIsPurchased(isEnrolled);

// // //       // If purchased, get user's rating
// // //       if (isEnrolled) {
// // //         try {
// // //           const ratingData = await studentService.getUserRating(id);
// // //           if (ratingData) {
// // //             setUserRating(ratingData.rating || 0);
// // //             setUserComment(ratingData.comment || "");
// // //           }
// // //         } catch (err) {
// // //           // User might not have rated yet
// // //           console.log("No rating found for this kuppi");
// // //         }
// // //       }
// // //     } catch (err) {
// // //       console.error("Failed to check enrollment status:", err);
// // //     }
// // //   };

// // //   const handlePurchaseSuccess = () => {
// // //     setIsPurchased(true);
// // //   };

// // //   const handleRatingSubmit = (newRating) => {
// // //     setUserRating(newRating);
// // //     // Recalculate average rating
// // //     if (kuppi.ratingCount !== undefined) {
// // //       const newAverage =
// // //         (averageRating * kuppi.ratingCount + newRating) /
// // //         (kuppi.ratingCount + 1);
// // //       setAverageRating(newAverage);
// // //       setKuppi((prev) => ({
// // //         ...prev,
// // //         ratingCount: prev.ratingCount + 1,
// // //       }));
// // //     }
// // //   };

// // //   if (loading) return <LoadingSpinner />;
// // //   if (error)
// // //     return <div className="text-red-600 text-center py-10">{error}</div>;
// // //   if (!kuppi) return <div className="text-center py-10">Kuppi not found</div>;

// // //   return (
// // //     <div className="container mx-auto px-4 py-8">
// // //       <div className="mb-6">
// // //         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
// // //           ← Back to Dashboard
// // //         </Link>
// // //       </div>

// // //       <div className="bg-white shadow-lg rounded-xl overflow-hidden">
// // //         <div className="p-6">
// // //           <h1 className="text-3xl font-bold text-gray-800 mb-4">
// // //             {kuppi.title}
// // //           </h1>

// // //           {/* Rating Display */}
// // //           <div className="flex items-center mb-4">
// // //             <div className="flex space-x-1 mr-2">
// // //               {[1, 2, 3, 4, 5].map((star) => (
// // //                 <span
// // //                   key={star}
// // //                   className={
// // //                     star <= averageRating
// // //                       ? "text-yellow-400 text-xl"
// // //                       : "text-gray-300 text-xl"
// // //                   }
// // //                 >
// // //                   ★
// // //                 </span>
// // //               ))}
// // //             </div>
// // //             <span className="text-sm text-gray-600">
// // //               {averageRating.toFixed(1)} ({kuppi.ratingCount || 0} ratings)
// // //             </span>
// // //           </div>

// // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// // //             <div>
// // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // //                 Kuppi Information
// // //               </h2>
// // //               <div className="space-y-2">
// // //                 <p className="text-gray-600">
// // //                   <span className="font-medium">University:</span>{" "}
// // //                   {kuppi.universityName}
// // //                 </p>
// // //                 <p className="text-gray-600">
// // //                   <span className="font-medium">Department:</span>{" "}
// // //                   {kuppi.departmentName}
// // //                 </p>
// // //                 <p className="text-gray-600">
// // //                   <span className="font-medium">Degree:</span>{" "}
// // //                   {kuppi.degreeName}
// // //                 </p>
// // //                 <p className="text-gray-600">
// // //                   <span className="font-medium">Subject:</span>{" "}
// // //                   {kuppi.subjectName}
// // //                 </p>
// // //                 <p className="text-gray-600">
// // //                   <span className="font-medium">Academic Year:</span>{" "}
// // //                   {kuppi.academicYear}
// // //                 </p>
// // //                 <p className="text-gray-600">
// // //                   <span className="font-medium">Tutor:</span>{" "}
// // //                   {kuppi.tutorFullName}
// // //                 </p>
// // //               </div>
// // //             </div>
// // //             <div>
// // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // //                 Purchase Information
// // //               </h2>
// // //               <div className="bg-blue-50 p-4 rounded-lg">
// // //                 <p className="text-2xl font-bold text-blue-600 mb-4">
// // //                   LKR {kuppi.price}
// // //                 </p>
// // //                 {isPurchased ? (
// // //                   <div className="bg-green-100 text-green-800 p-3 rounded-md text-center">
// // //                     <p className="font-semibold">✓ Purchased</p>
// // //                     <p className="text-sm">You have access to this kuppi</p>
// // //                   </div>
// // //                 ) : (
// // //                   <button
// // //                     className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
// // //                     onClick={() => setIsPaymentModalOpen(true)}
// // //                   >
// // //                     Purchase Kuppi
// // //                   </button>
// // //                 )}
// // //               </div>
// // //             </div>
// // //           </div>

// // //           <div>
// // //             <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // //               Description
// // //             </h2>
// // //             <p className="text-gray-600">{kuppi.description}</p>
// // //           </div>

// // //           {/* Rating Component - Only show if purchased */}
// // //           {isPurchased && (
// // //             <div className="mt-6 p-4 bg-gray-50 rounded-lg">
// // //               <RatingComponent
// // //                 kuppiId={parseInt(id)}
// // //                 userRating={userRating}
// // //                 userComment={userComment}
// // //                 onRatingSubmit={handleRatingSubmit}
// // //               />
// // //             </div>
// // //           )}

// // //           {kuppi.contents && kuppi.contents.length > 0 && (
// // //             <div className="mt-6">
// // //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// // //                 Kuppi Contents
// // //               </h2>
// // //               <div className="space-y-4">
// // //                 {kuppi.contents.map((content, index) => (
// // //                   <div
// // //                     key={index}
// // //                     className="border border-gray-200 rounded-lg p-4"
// // //                   >
// // //                     <h3 className="font-medium text-gray-800 mb-2">
// // //                       {content.title}
// // //                     </h3>
// // //                     <p className="text-sm text-gray-600 mb-2">
// // //                       Type: {content.type}
// // //                     </p>
// // //                     {content.type === "VIDEO" && content.url && (
// // //                       <div className="aspect-w-16 aspect-h-9">
// // //                         <iframe
// // //                           src={content.url.replace("watch?v=", "embed/")}
// // //                           title={content.title}
// // //                           className="w-full h-64 rounded-md"
// // //                           frameBorder="0"
// // //                           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// // //                           allowFullScreen
// // //                         ></iframe>
// // //                       </div>
// // //                     )}
// // //                     {content.type === "DOCUMENT" && content.textDescription && (
// // //                       <p className="text-gray-700">{content.textDescription}</p>
// // //                     )}
// // //                   </div>
// // //                 ))}
// // //               </div>
// // //             </div>
// // //           )}

// // //           {isPurchased && (
// // //             <div className="mt-6">
// // //               <Link
// // //                 to={`/student/purchased-kuppi/${id}/questions`}
// // //                 className="inline-block bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
// // //               >
// // //                 Ask a Question About This Kuppi
// // //               </Link>
// // //             </div>
// // //           )}
// // //         </div>
// // //       </div>

// // //       <PaymentModal
// // //         isOpen={isPaymentModalOpen}
// // //         onClose={() => setIsPaymentModalOpen(false)}
// // //         kuppiId={parseInt(id)}
// // //         onPaymentSuccess={handlePurchaseSuccess}
// // //       />
// // //     </div>
// // //   );
// // // };

// // // export default KuppiDetail;

// // // src/pages/KuppiDetail.jsx
// // import React, { useState, useEffect } from "react";
// // import { useParams, Link } from "react-router-dom";
// // import studentService from "../services/studentService";
// // import LoadingSpinner from "../components/LoadingSpinner";
// // import PaymentModal from "../components/PaymentModal";
// // import RatingComponent from "../components/RatingComponent";

// // const KuppiDetail = () => {
// //   const { id } = useParams();
// //   const [kuppi, setKuppi] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
// //   const [isPurchased, setIsPurchased] = useState(false);
// //   const [userRating, setUserRating] = useState(0);
// //   const [userComment, setUserComment] = useState("");
// //   const [averageRating, setAverageRating] = useState(0);

// //   useEffect(() => {
// //     fetchKuppiDetail();
// //     checkIfPurchased();
// //   }, [id]);

// //   const fetchKuppiDetail = async () => {
// //     try {
// //       const data = await studentService.getKuppiById(id);
// //       setKuppi(data);
// //       setAverageRating(data.averageRating || 0);
// //     } catch (err) {
// //       setError("Failed to fetch kuppi details. Please try again.");
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const checkIfPurchased = async () => {
// //     try {
// //       const isEnrolled = await studentService.checkEnrollment(id);
// //       setIsPurchased(isEnrolled);
// //       // If purchased, get user's rating
// //       if (isEnrolled) {
// //         try {
// //           const ratingData = await studentService.getUserRating(id);
// //           if (ratingData) {
// //             setUserRating(ratingData.rating || 0);
// //             setUserComment(ratingData.comment || "");
// //           }
// //         } catch (err) {
// //           // User might not have rated yet
// //           console.log("No rating found for this kuppi");
// //         }
// //       }
// //     } catch (err) {
// //       console.error("Failed to check enrollment status:", err);
// //     }
// //   };

// //   const handlePurchaseSuccess = () => {
// //     setIsPurchased(true);
// //   };

// //   const handleRatingSubmit = (newRating) => {
// //     setUserRating(newRating);
// //     // Recalculate average rating
// //     if (kuppi.ratingCount !== undefined) {
// //       const newAverage =
// //         (averageRating * kuppi.ratingCount + newRating) /
// //         (kuppi.ratingCount + 1);
// //       setAverageRating(newAverage);
// //       setKuppi((prev) => ({
// //         ...prev,
// //         ratingCount: prev.ratingCount + 1,
// //       }));
// //     }
// //   };

// //   if (loading) return <LoadingSpinner />;
// //   if (error)
// //     return <div className="text-red-600 text-center py-10">{error}</div>;
// //   if (!kuppi) return <div className="text-center py-10">Kuppi not found</div>;

// //   return (
// //     <div className="container mx-auto px-4 py-8">
// //       <div className="mb-6">
// //         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
// //           ← Back to Dashboard
// //         </Link>
// //       </div>

// //       <div className="bg-white shadow-lg rounded-xl overflow-hidden">
// //         {/* Cover Image */}
// //         {kuppi.imageUrl && (
// //           <div className="w-full h-64 bg-gray-200">
// //             <img
// //               src={kuppi.imageUrl}
// //               alt={kuppi.title}
// //               className="w-full h-full object-cover"
// //             />
// //           </div>
// //         )}

// //         <div className="p-6">
// //           <h1 className="text-3xl font-bold text-gray-800 mb-4">
// //             {kuppi.title}
// //           </h1>

// //           {/* Rating Display */}
// //           <div className="flex items-center mb-4">
// //             <div className="flex space-x-1 mr-2">
// //               {[1, 2, 3, 4, 5].map((star) => (
// //                 <span
// //                   key={star}
// //                   className={
// //                     star <= averageRating
// //                       ? "text-yellow-400 text-xl"
// //                       : "text-gray-300 text-xl"
// //                   }
// //                 >
// //                   ★
// //                 </span>
// //               ))}
// //             </div>
// //             <span className="text-sm text-gray-600">
// //               {averageRating.toFixed(1)} ({kuppi.ratingCount || 0} ratings)
// //             </span>
// //           </div>

// //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// //             <div>
// //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// //                 Kuppi Information
// //               </h2>
// //               <div className="space-y-2">
// //                 <p className="text-gray-600">
// //                   <span className="font-medium">University:</span>{" "}
// //                   {kuppi.universityName}
// //                 </p>
// //                 <p className="text-gray-600">
// //                   <span className="font-medium">Department:</span>{" "}
// //                   {kuppi.departmentName}
// //                 </p>
// //                 <p className="text-gray-600">
// //                   <span className="font-medium">Degree:</span>{" "}
// //                   {kuppi.degreeName}
// //                 </p>
// //                 <p className="text-gray-600">
// //                   <span className="font-medium">Subject:</span>{" "}
// //                   {kuppi.subjectName}
// //                 </p>
// //                 <p className="text-gray-600">
// //                   <span className="font-medium">Academic Year:</span>{" "}
// //                   {kuppi.academicYear}
// //                 </p>
// //                 <p className="text-gray-600">
// //                   <span className="font-medium">Tutor:</span>{" "}
// //                   {kuppi.tutorFullName}
// //                 </p>
// //               </div>
// //             </div>
// //             <div>
// //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// //                 Purchase Information
// //               </h2>
// //               <div className="bg-blue-50 p-4 rounded-lg">
// //                 <p className="text-2xl font-bold text-blue-600 mb-4">
// //                   LKR {kuppi.price}
// //                 </p>
// //                 {isPurchased ? (
// //                   <div className="bg-green-100 text-green-800 p-3 rounded-md text-center">
// //                     <p className="font-semibold">✓ Purchased</p>
// //                     <p className="text-sm">You have access to this kuppi</p>
// //                   </div>
// //                 ) : (
// //                   <button
// //                     className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
// //                     onClick={() => setIsPaymentModalOpen(true)}
// //                   >
// //                     Purchase Kuppi
// //                   </button>
// //                 )}
// //               </div>
// //             </div>
// //           </div>

// //           <div>
// //             <h2 className="text-lg font-semibold text-gray-700 mb-3">
// //               Description
// //             </h2>
// //             <p className="text-gray-600">{kuppi.description}</p>
// //           </div>

// //           {/* Rating Component - Only show if purchased */}
// //           {isPurchased && (
// //             <div className="mt-6 p-4 bg-gray-50 rounded-lg">
// //               <RatingComponent
// //                 kuppiId={parseInt(id)}
// //                 userRating={userRating}
// //                 userComment={userComment}
// //                 onRatingSubmit={handleRatingSubmit}
// //               />
// //             </div>
// //           )}

// //           {kuppi.contents && kuppi.contents.length > 0 && (
// //             <div className="mt-6">
// //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// //                 Kuppi Contents
// //               </h2>
// //               <div className="space-y-4">
// //                 {kuppi.contents.map((content, index) => (
// //                   <div
// //                     key={index}
// //                     className="border border-gray-200 rounded-lg p-4"
// //                   >
// //                     <h3 className="font-medium text-gray-800 mb-2">
// //                       {content.title}
// //                     </h3>
// //                     <p className="text-sm text-gray-600 mb-2">
// //                       Type: {content.type}
// //                     </p>
// //                     {content.type === "VIDEO" && content.url && (
// //                       <div className="aspect-w-16 aspect-h-9">
// //                         <iframe
// //                           src={content.url.replace("watch?v=", "embed/")}
// //                           title={content.title}
// //                           className="w-full h-64 rounded-md"
// //                           frameBorder="0"
// //                           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// //                           allowFullScreen
// //                         ></iframe>
// //                       </div>
// //                     )}
// //                     {content.type === "DOCUMENT" && content.textDescription && (
// //                       <p className="text-gray-700">{content.textDescription}</p>
// //                     )}
// //                   </div>
// //                 ))}
// //               </div>
// //             </div>
// //           )}

// //           {isPurchased && (
// //             <div className="mt-6">
// //               <Link
// //                 to={`/student/purchased-kuppi/${id}/questions`}
// //                 className="inline-block bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
// //               >
// //                 Ask a Question About This Kuppi
// //               </Link>
// //             </div>
// //           )}
// //         </div>
// //       </div>

// //       <PaymentModal
// //         isOpen={isPaymentModalOpen}
// //         onClose={() => setIsPaymentModalOpen(false)}
// //         kuppiId={parseInt(id)}
// //         onPaymentSuccess={handlePurchaseSuccess}
// //       />
// //     </div>
// //   );
// // };

// // export default KuppiDetail;

// // // src/pages/KuppiDetail.jsx
// // import React, { useState, useEffect } from "react";
// // import { useParams, Link } from "react-router-dom";
// // import studentService from "../services/studentService";
// // import LoadingSpinner from "../components/LoadingSpinner";
// // import PaymentModal from "../components/PaymentModal";
// // import RatingComponent from "../components/RatingComponent";

// // const KuppiDetail = () => {
// //   const { id } = useParams();
// //   const [kuppi, setKuppi] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
// //   const [isPurchased, setIsPurchased] = useState(false);
// //   const [userRating, setUserRating] = useState(0);
// //   const [userComment, setUserComment] = useState("");
// //   const [averageRating, setAverageRating] = useState(0);

// //   useEffect(() => {
// //     fetchKuppiDetail();
// //     checkIfPurchased();
// //   }, [id]);

// //   const fetchKuppiDetail = async () => {
// //     try {
// //       const data = await studentService.getKuppiById(id);
// //       console.log("Kuppi data received:", data); // Debug log to check if imageUrl is present
// //       setKuppi(data);
// //       setAverageRating(data.averageRating || 0);
// //     } catch (err) {
// //       setError("Failed to fetch kuppi details. Please try again.");
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const checkIfPurchased = async () => {
// //     try {
// //       const isEnrolled = await studentService.checkEnrollment(id);
// //       setIsPurchased(isEnrolled);
// //       // If purchased, get user's rating
// //       if (isEnrolled) {
// //         try {
// //           const ratingData = await studentService.getUserRating(id);
// //           if (ratingData) {
// //             setUserRating(ratingData.rating || 0);
// //             setUserComment(ratingData.comment || "");
// //           }
// //         } catch (err) {
// //           // User might not have rated yet
// //           console.log("No rating found for this kuppi");
// //         }
// //       }
// //     } catch (err) {
// //       console.error("Failed to check enrollment status:", err);
// //     }
// //   };

// //   const handlePurchaseSuccess = () => {
// //     setIsPurchased(true);
// //   };

// //   const handleRatingSubmit = (newRating) => {
// //     setUserRating(newRating);
// //     // Recalculate average rating
// //     if (kuppi.ratingCount !== undefined) {
// //       const newAverage =
// //         (averageRating * kuppi.ratingCount + newRating) /
// //         (kuppi.ratingCount + 1);
// //       setAverageRating(newAverage);
// //       setKuppi((prev) => ({
// //         ...prev,
// //         ratingCount: prev.ratingCount + 1,
// //       }));
// //     }
// //   };

// //   if (loading) return <LoadingSpinner />;
// //   if (error)
// //     return <div className="text-red-600 text-center py-10">{error}</div>;
// //   if (!kuppi) return <div className="text-center py-10">Kuppi not found</div>;

// //   return (
// //     <div className="container mx-auto px-4 py-8">
// //       <div className="mb-6">
// //         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
// //           ← Back to Dashboard
// //         </Link>
// //       </div>

// //       <div className="bg-white shadow-lg rounded-xl overflow-hidden">
// //         {/* Cover Image */}
// //         {kuppi.imageUrl && (
// //           <div className="w-full h-64 bg-gray-200">
// //             <img
// //               src={kuppi.imageUrl}
// //               alt={kuppi.title}
// //               className="w-full h-full object-cover"
// //             />
// //           </div>
// //         )}

// //         <div className="p-6">
// //           <h1 className="text-3xl font-bold text-gray-800 mb-4">
// //             {kuppi.title}
// //           </h1>

// //           {/* Rating Display */}
// //           <div className="flex items-center mb-4">
// //             <div className="flex space-x-1 mr-2">
// //               {[1, 2, 3, 4, 5].map((star) => (
// //                 <span
// //                   key={star}
// //                   className={
// //                     star <= averageRating
// //                       ? "text-yellow-400 text-xl"
// //                       : "text-gray-300 text-xl"
// //                   }
// //                 >
// //                   ★
// //                 </span>
// //               ))}
// //             </div>
// //             <span className="text-sm text-gray-600">
// //               {averageRating.toFixed(1)} ({kuppi.ratingCount || 0} ratings)
// //             </span>
// //           </div>

// //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// //             <div>
// //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// //                 Kuppi Information
// //               </h2>
// //               <div className="space-y-2">
// //                 <p className="text-gray-600">
// //                   <span className="font-medium">University:</span>{" "}
// //                   {kuppi.universityName}
// //                 </p>
// //                 <p className="text-gray-600">
// //                   <span className="font-medium">Department:</span>{" "}
// //                   {kuppi.departmentName}
// //                 </p>
// //                 <p className="text-gray-600">
// //                   <span className="font-medium">Degree:</span>{" "}
// //                   {kuppi.degreeName}
// //                 </p>
// //                 <p className="text-gray-600">
// //                   <span className="font-medium">Subject:</span>{" "}
// //                   {kuppi.subjectName}
// //                 </p>
// //                 <p className="text-gray-600">
// //                   <span className="font-medium">Academic Year:</span>{" "}
// //                   {kuppi.academicYear}
// //                 </p>
// //                 <p className="text-gray-600">
// //                   <span className="font-medium">Tutor:</span>{" "}
// //                   {kuppi.tutorFullName}
// //                 </p>
// //               </div>
// //             </div>
// //             <div>
// //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// //                 Purchase Information
// //               </h2>
// //               <div className="bg-blue-50 p-4 rounded-lg">
// //                 <p className="text-2xl font-bold text-blue-600 mb-4">
// //                   LKR {kuppi.price}
// //                 </p>
// //                 {isPurchased ? (
// //                   <div className="bg-green-100 text-green-800 p-3 rounded-md text-center">
// //                     <p className="font-semibold">✓ Purchased</p>
// //                     <p className="text-sm">You have access to this kuppi</p>
// //                   </div>
// //                 ) : (
// //                   <button
// //                     className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
// //                     onClick={() => setIsPaymentModalOpen(true)}
// //                   >
// //                     Purchase Kuppi
// //                   </button>
// //                 )}
// //               </div>
// //             </div>
// //           </div>

// //           <div>
// //             <h2 className="text-lg font-semibold text-gray-700 mb-3">
// //               Description
// //             </h2>
// //             <p className="text-gray-600">{kuppi.description}</p>
// //           </div>

// //           {/* Rating Component - Only show if purchased */}
// //           {isPurchased && (
// //             <div className="mt-6 p-4 bg-gray-50 rounded-lg">
// //               <RatingComponent
// //                 kuppiId={parseInt(id)}
// //                 userRating={userRating}
// //                 userComment={userComment}
// //                 onRatingSubmit={handleRatingSubmit}
// //               />
// //             </div>
// //           )}

// //           {kuppi.contents && kuppi.contents.length > 0 && (
// //             <div className="mt-6">
// //               <h2 className="text-lg font-semibold text-gray-700 mb-3">
// //                 Kuppi Contents
// //               </h2>
// //               <div className="space-y-4">
// //                 {kuppi.contents.map((content, index) => (
// //                   <div
// //                     key={index}
// //                     className="border border-gray-200 rounded-lg p-4"
// //                   >
// //                     <h3 className="font-medium text-gray-800 mb-2">
// //                       {content.title}
// //                     </h3>
// //                     <p className="text-sm text-gray-600 mb-2">
// //                       Type: {content.type}
// //                     </p>
// //                     {content.type === "VIDEO" && content.url && (
// //                       <div className="aspect-w-16 aspect-h-9">
// //                         <iframe
// //                           src={content.url.replace("watch?v=", "embed/")}
// //                           title={content.title}
// //                           className="w-full h-64 rounded-md"
// //                           frameBorder="0"
// //                           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// //                           allowFullScreen
// //                         ></iframe>
// //                       </div>
// //                     )}
// //                     {content.type === "DOCUMENT" && content.textDescription && (
// //                       <p className="text-gray-700">{content.textDescription}</p>
// //                     )}
// //                   </div>
// //                 ))}
// //               </div>
// //             </div>
// //           )}

// //           {isPurchased && (
// //             <div className="mt-6">
// //               <Link
// //                 to={`/student/purchased-kuppi/${id}/questions`}
// //                 className="inline-block bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
// //               >
// //                 Ask a Question About This Kuppi
// //               </Link>
// //             </div>
// //           )}
// //         </div>
// //       </div>

// //       <PaymentModal
// //         isOpen={isPaymentModalOpen}
// //         onClose={() => setIsPaymentModalOpen(false)}
// //         kuppiId={parseInt(id)}
// //         onPaymentSuccess={handlePurchaseSuccess}
// //       />
// //     </div>
// //   );
// // };

// // export default KuppiDetail;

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
//   const [userComment, setUserComment] = useState("");
//   const [averageRating, setAverageRating] = useState(0);

//   useEffect(() => {
//     fetchKuppiDetail();
//     checkIfPurchased();
//   }, [id]);

//   const fetchKuppiDetail = async () => {
//     try {
//       const data = await studentService.getKuppiById(id);
//       console.log("Kuppi data received:", data); // Debug log to check if imageUrl is present
//       setKuppi(data);
//       setAverageRating(data.averageRating || 0);
//     } catch (err) {
//       setError("Failed to fetch kuppi details. Please try again.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const checkIfPurchased = async () => {
//     try {
//       const isEnrolled = await studentService.checkEnrollment(id);
//       setIsPurchased(isEnrolled);
//       // If purchased, get user's rating
//       if (isEnrolled) {
//         try {
//           const ratingData = await studentService.getUserRating(id);
//           if (ratingData) {
//             setUserRating(ratingData.rating || 0);
//             setUserComment(ratingData.comment || "");
//           }
//         } catch (err) {
//           // User might not have rated yet
//           console.log("No rating found for this kuppi");
//         }
//       }
//     } catch (err) {
//       console.error("Failed to check enrollment status:", err);
//     }
//   };

//   const handlePurchaseSuccess = () => {
//     setIsPurchased(true);
//   };

//   const handleRatingSubmit = (newRating) => {
//     setUserRating(newRating);
//     // Recalculate average rating
//     if (kuppi.ratingCount !== undefined) {
//       const newAverage =
//         (averageRating * kuppi.ratingCount + newRating) /
//         (kuppi.ratingCount + 1);
//       setAverageRating(newAverage);
//       setKuppi((prev) => ({
//         ...prev,
//         ratingCount: prev.ratingCount + 1,
//       }));
//     }
//   };

//   if (loading) return <LoadingSpinner />;
//   if (error)
//     return <div className="text-red-600 text-center py-10">{error}</div>;
//   if (!kuppi) return <div className="text-center py-10">Kuppi not found</div>;

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="mb-6">
//         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
//           ← Back to Dashboard
//         </Link>
//       </div>

//       <div className="bg-white shadow-lg rounded-xl overflow-hidden">
//         {/* Cover Image */}
//         {kuppi.imageUrl && (
//           <div className="w-full h-64 bg-gray-200">
//             <img
//               src={kuppi.imageUrl}
//               alt={kuppi.title}
//               className="w-full h-full object-cover"
//             />
//           </div>
//         )}

//         <div className="p-6">
//           <h1 className="text-3xl font-bold text-gray-800 mb-4">
//             {kuppi.title}
//           </h1>

//           {/* Rating Display */}
//           <div className="flex items-center mb-4">
//             <div className="flex space-x-1 mr-2">
//               {[1, 2, 3, 4, 5].map((star) => (
//                 <span
//                   key={star}
//                   className={
//                     star <= averageRating
//                       ? "text-yellow-400 text-xl"
//                       : "text-gray-300 text-xl"
//                   }
//                 >
//                   ★
//                 </span>
//               ))}
//             </div>
//             <span className="text-sm text-gray-600">
//               {averageRating.toFixed(1)} ({kuppi.ratingCount || 0} ratings)
//             </span>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//             <div>
//               <h2 className="text-lg font-semibold text-gray-700 mb-3">
//                 Kuppi Information
//               </h2>
//               <div className="space-y-2">
//                 <p className="text-gray-600">
//                   <span className="font-medium">University:</span>{" "}
//                   {kuppi.universityName}
//                 </p>
//                 <p className="text-gray-600">
//                   <span className="font-medium">Department:</span>{" "}
//                   {kuppi.departmentName}
//                 </p>
//                 <p className="text-gray-600">
//                   <span className="font-medium">Degree:</span>{" "}
//                   {kuppi.degreeName}
//                 </p>
//                 <p className="text-gray-600">
//                   <span className="font-medium">Subject:</span>{" "}
//                   {kuppi.subjectName}
//                 </p>
//                 <p className="text-gray-600">
//                   <span className="font-medium">Academic Year:</span>{" "}
//                   {kuppi.academicYear}
//                 </p>
//                 <p className="text-gray-600">
//                   <span className="font-medium">Tutor:</span>{" "}
//                   {kuppi.tutorFullName}
//                 </p>
//               </div>
//             </div>
//             <div>
//               <h2 className="text-lg font-semibold text-gray-700 mb-3">
//                 Purchase Information
//               </h2>
//               <div className="bg-blue-50 p-4 rounded-lg">
//                 <p className="text-2xl font-bold text-blue-600 mb-4">
//                   LKR {kuppi.price}
//                 </p>
//                 {isPurchased ? (
//                   <div className="bg-green-100 text-green-800 p-3 rounded-md text-center">
//                     <p className="font-semibold">✓ Purchased</p>
//                     <p className="text-sm">
//                       You have full access to this kuppi
//                     </p>
//                   </div>
//                 ) : (
//                   <button
//                     className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
//                     onClick={() => setIsPaymentModalOpen(true)}
//                   >
//                     Purchase Kuppi
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>

//           <div>
//             <h2 className="text-lg font-semibold text-gray-700 mb-3">
//               Description
//             </h2>
//             <p className="text-gray-600">{kuppi.description}</p>
//           </div>

//           {/* Rating Component - Only show if purchased */}
//           {isPurchased && (
//             <div className="mt-6 p-4 bg-gray-50 rounded-lg">
//               <RatingComponent
//                 kuppiId={parseInt(id)}
//                 userRating={userRating}
//                 userComment={userComment}
//                 onRatingSubmit={handleRatingSubmit}
//               />
//             </div>
//           )}

//           {/* =========================================================== */}
//           {/* === GATED CONTENT: ONLY VISIBLE AFTER PURCHASE === */}
//           {/* =========================================================== */}
//           {isPurchased && kuppi.contents && kuppi.contents.length > 0 && (
//             <div className="mt-6">
//               <h2 className="text-lg font-semibold text-gray-700 mb-3">
//                 Kuppi Contents
//               </h2>
//               <div className="space-y-4">
//                 {kuppi.contents.map((content, index) => (
//                   <div
//                     key={index}
//                     className="border border-gray-200 rounded-lg p-4"
//                   >
//                     <h3 className="font-medium text-gray-800 mb-2">
//                       {content.title}
//                     </h3>
//                     <p className="text-sm text-gray-600 mb-2">
//                       Type: {content.type}
//                     </p>
//                     {content.type === "VIDEO" && content.url && (
//                       <div className="aspect-w-16 aspect-h-9">
//                         <iframe
//                           src={content.url.replace("watch?v=", "embed/")}
//                           title={content.title}
//                           className="w-full h-64 rounded-md"
//                           frameBorder="0"
//                           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                           allowFullScreen
//                         ></iframe>
//                       </div>
//                     )}
//                     {content.type === "DOCUMENT" && content.textDescription && (
//                       <p className="text-gray-700">{content.textDescription}</p>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* =========================================================== */}
//           {/* === GATED ACTION: ONLY VISIBLE AFTER PURCHASE === */}
//           {/* =========================================================== */}
//           {isPurchased && (
//             <div className="mt-6">
//               <Link
//                 to={`/student/purchased-kuppi/${id}/questions`}
//                 className="inline-block bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
//               >
//                 Ask a Question About This Kuppi
//               </Link>
//             </div>
//           )}
//           {/* =========================================================== */}
//         </div>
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
    fetchKuppiDetail(); // Refresh details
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="mb-8">
          <Link
            to="/student/dashboard"
            className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium text-lg"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Main Content */}
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-gray-200/50 dark:border-gray-700/50">
          {/* Hero Image */}
          {kuppi.imageUrl && (
            <div className="w-full h-96 overflow-hidden">
              <img
                src={kuppi.imageUrl}
                alt={kuppi.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>
          )}

          <div className="p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
              {/* Left Column */}
              <div className="flex-1">
                <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
                  {kuppi.title}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className={`text-4xl ${star <= averageRating ? "text-yellow-400 drop-shadow-md" : "text-gray-300 dark:text-gray-600"}`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {averageRating.toFixed(1)}
                    <span className="text-lg font-normal text-gray-600 dark:text-gray-400 ml-2">
                      ({kuppi.ratingCount || 0} ratings)
                    </span>
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Kuppi Details
                    </h2>
                    <div className="space-y-3 text-gray-700 dark:text-gray-300">
                      <p>
                        <span className="font-semibold">University:</span>{" "}
                        {kuppi.universityName}
                      </p>
                      <p>
                        <span className="font-semibold">Department:</span>{" "}
                        {kuppi.departmentName}
                      </p>
                      <p>
                        <span className="font-semibold">Degree:</span>{" "}
                        {kuppi.degreeName}
                      </p>
                      <p>
                        <span className="font-semibold">Subject:</span>{" "}
                        {kuppi.subjectName}
                      </p>
                      <p>
                        <span className="font-semibold">Academic Year:</span>{" "}
                        {kuppi.academicYear}
                      </p>
                      <p>
                        <span className="font-semibold">Tutor:</span>{" "}
                        {kuppi.tutorFullName}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Purchase
                    </h2>
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 p-6 rounded-2xl">
                      <p className="text-4xl font-extrabold text-indigo-700 dark:text-indigo-400 mb-6">
                        LKR {kuppi.price?.toLocaleString()}
                      </p>

                      {isPurchased ? (
                        <div className="bg-green-100 dark:bg-green-900/30 p-5 rounded-2xl text-center">
                          <p className="text-xl font-bold text-green-700 dark:text-green-300">
                            ✓ Purchased – Full Access Granted!
                          </p>
                        </div>
                      ) : (
                        <button
                          onClick={() => setIsPaymentModalOpen(true)}
                          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                                   text-white font-bold py-5 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 text-xl"
                        >
                          Purchase Now →
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-10">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Description
                  </h2>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    {kuppi.description}
                  </p>
                </div>

                {/* Rating Component */}
                {isPurchased && (
                  <div className="mb-10">
                    <RatingComponent
                      kuppiId={parseInt(id)}
                      userRating={userRating}
                      onRatingSubmit={handleRatingSubmit}
                    />
                  </div>
                )}

                {/* Ask Question Button */}
                {isPurchased && (
                  <Link
                    to={`/student/purchased-kuppi/${id}/questions`}
                    className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 
                             text-white font-bold py-4 px-10 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 text-lg"
                  >
                    Ask a Question →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Gated Content */}
        {isPurchased && kuppi.contents?.length > 0 && (
          <div className="mt-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-10 text-center">
              Kuppi Contents
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {kuppi.contents.map((content, index) => (
                <div
                  key={index}
                  className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50"
                >
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {content.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Type: <span className="font-semibold">{content.type}</span>
                  </p>

                  {content.type === "VIDEO" && content.url && (
                    <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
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

                  {content.type === "DOCUMENT" && content.textDescription && (
                    <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                      {content.textDescription}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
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
