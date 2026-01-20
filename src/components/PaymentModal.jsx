// // // src/components/PaymentModal.jsx
// // import React, { useState } from "react";
// // import paymentService from "../services/paymentService";

// // const PaymentModal = ({ isOpen, onClose, kuppiId, onPaymentSuccess }) => {
// //   const [formData, setFormData] = useState({
// //     cardNumber: "",
// //     expiryDate: "",
// //     cvv: "",
// //     cardholderName: "",
// //   });
// //   const [isProcessing, setIsProcessing] = useState(false);
// //   const [error, setError] = useState("");

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({
// //       ...prev,
// //       [name]: value,
// //     }));
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     setIsProcessing(true);

// //     try {
// //       const paymentData = {
// //         kuppiId,
// //         ...formData,
// //       };

// //       const response = await paymentService.processPayment(paymentData);

// //       if (response.success) {
// //         onPaymentSuccess();
// //         onClose();
// //       } else {
// //         setError(response.message);
// //       }
// //     } catch (err) {
// //       setError("Payment failed. Please try again.");
// //     } finally {
// //       setIsProcessing(false);
// //     }
// //   };

// //   if (!isOpen) return null;

// //   return (
// //     <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
// //       <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
// //         <h3 className="text-lg font-bold text-gray-900 mb-4">
// //           Complete Your Purchase
// //         </h3>

// //         {error && (
// //           <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
// //             {error}
// //           </div>
// //         )}

// //         <form onSubmit={handleSubmit}>
// //           <div className="mb-4">
// //             <label
// //               className="block text-gray-700 text-sm font-bold mb-2"
// //               htmlFor="cardNumber"
// //             >
// //               Card Number
// //             </label>
// //             <input
// //               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //               id="cardNumber"
// //               name="cardNumber"
// //               type="text"
// //               placeholder="1234 5678 9012 3456"
// //               value={formData.cardNumber}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           <div className="mb-4">
// //             <label
// //               className="block text-gray-700 text-sm font-bold mb-2"
// //               htmlFor="expiryDate"
// //             >
// //               Expiry Date
// //             </label>
// //             <input
// //               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //               id="expiryDate"
// //               name="expiryDate"
// //               type="text"
// //               placeholder="MM/YY"
// //               value={formData.expiryDate}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           <div className="mb-4">
// //             <label
// //               className="block text-gray-700 text-sm font-bold mb-2"
// //               htmlFor="cvv"
// //             >
// //               CVV
// //             </label>
// //             <input
// //               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //               id="cvv"
// //               name="cvv"
// //               type="text"
// //               placeholder="123"
// //               value={formData.cvv}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           <div className="mb-4">
// //             <label
// //               className="block text-gray-700 text-sm font-bold mb-2"
// //               htmlFor="cardholderName"
// //             >
// //               Cardholder Name
// //             </label>
// //             <input
// //               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //               id="cardholderName"
// //               name="cardholderName"
// //               type="text"
// //               placeholder="John Doe"
// //               value={formData.cardholderName}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           <div className="flex justify-end">
// //             <button
// //               type="button"
// //               className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
// //               onClick={onClose}
// //             >
// //               Cancel
// //             </button>
// //             <button
// //               type="submit"
// //               className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
// //               disabled={isProcessing}
// //             >
// //               {isProcessing ? "Processing..." : "Pay Now"}
// //             </button>
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default PaymentModal;

// // src/components/PaymentModal.jsx
// import React, { useState } from "react";
// import paymentService from "../services/paymentService";

// const PaymentModal = ({ isOpen, onClose, kuppiId, onPaymentSuccess }) => {
//   const [formData, setFormData] = useState({
//     cardNumber: "",
//     expiryDate: "",
//     cvv: "",
//     cardholderName: "",
//   });
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setIsProcessing(true);

//     try {
//       const paymentData = {
//         kuppiId,
//         ...formData,
//       };

//       const response = await paymentService.processPayment(paymentData);

//       if (response.success) {
//         onPaymentSuccess();
//         onClose();
//       } else {
//         setError(response.message);
//       }
//     } catch (err) {
//       setError("Payment failed. Please try again.");
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
//       <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
//         <h3 className="text-lg font-bold text-gray-900 mb-4">
//           Complete Your Purchase
//         </h3>

//         {error && (
//           <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <div className="mb-4">
//             <label
//               className="block text-gray-700 text-sm font-bold mb-2"
//               htmlFor="cardNumber"
//             >
//               Card Number
//             </label>
//             <input
//               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//               id="cardNumber"
//               name="cardNumber"
//               type="text"
//               placeholder="1234 5678 9012 3456"
//               value={formData.cardNumber}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="mb-4">
//             <label
//               className="block text-gray-700 text-sm font-bold mb-2"
//               htmlFor="expiryDate"
//             >
//               Expiry Date
//             </label>
//             <input
//               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//               id="expiryDate"
//               name="expiryDate"
//               type="text"
//               placeholder="MM/YY"
//               value={formData.expiryDate}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="mb-4">
//             <label
//               className="block text-gray-700 text-sm font-bold mb-2"
//               htmlFor="cvv"
//             >
//               CVV
//             </label>
//             <input
//               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//               id="cvv"
//               name="cvv"
//               type="text"
//               placeholder="123"
//               value={formData.cvv}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="mb-4">
//             <label
//               className="block text-gray-700 text-sm font-bold mb-2"
//               htmlFor="cardholderName"
//             >
//               Cardholder Name
//             </label>
//             <input
//               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//               id="cardholderName"
//               name="cardholderName"
//               type="text"
//               placeholder="John Doe"
//               value={formData.cardholderName}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="flex justify-end">
//             <button
//               type="button"
//               className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
//               onClick={onClose}
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
//               disabled={isProcessing}
//             >
//               {isProcessing ? "Processing..." : "Pay Now"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default PaymentModal;

// src/components/PaymentModal.jsx
import React, { useState } from "react";
import paymentService from "../services/paymentService";

const PaymentModal = ({ isOpen, onClose, kuppiId, onPaymentSuccess }) => {
  const [formData, setFormData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsProcessing(true);

    try {
      const paymentData = { kuppiId, ...formData };
      const response = await paymentService.processPayment(paymentData);

      if (response.success) {
        onPaymentSuccess();
        onClose();
      } else {
        setError(response.message || "Payment failed.");
      }
    } catch (err) {
      setError("Payment failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-md w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
        >
          ✕
        </button>

        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          Complete Your Purchase
        </h3>

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 text-red-700 dark:text-red-300 rounded-2xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              className="block text-gray-700 dark:text-gray-300 font-medium mb-2"
              htmlFor="cardNumber"
            >
              Card Number
            </label>
            <input
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-2xl 
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                       focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              id="cardNumber"
              name="cardNumber"
              type="text"
              placeholder="1234 5678 9012 3456"
              value={formData.cardNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className="block text-gray-700 dark:text-gray-300 font-medium mb-2"
                htmlFor="expiryDate"
              >
                Expiry Date
              </label>
              <input
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-2xl 
                         bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                         focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                id="expiryDate"
                name="expiryDate"
                type="text"
                placeholder="MM/YY"
                value={formData.expiryDate}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label
                className="block text-gray-700 dark:text-gray-300 font-medium mb-2"
                htmlFor="cvv"
              >
                CVV
              </label>
              <input
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-2xl 
                         bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                         focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                id="cvv"
                name="cvv"
                type="text"
                placeholder="123"
                value={formData.cvv}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div>
            <label
              className="block text-gray-700 dark:text-gray-300 font-medium mb-2"
              htmlFor="cardholderName"
            >
              Cardholder Name
            </label>
            <input
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-2xl 
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                       focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              id="cardholderName"
              name="cardholderName"
              type="text"
              placeholder="John Doe"
              value={formData.cardholderName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="flex justify-end gap-4 mt-8">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 
                       text-gray-800 dark:text-gray-200 rounded-2xl font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isProcessing}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                       text-white rounded-2xl font-bold shadow-lg disabled:opacity-50 transition-all"
            >
              {isProcessing ? "Processing..." : "Pay Now"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentModal;
