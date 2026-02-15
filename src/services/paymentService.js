// src/services/paymentService.js
import API from "./api";

const paymentService = {
  processPayment: async (paymentData) => {
    const response = await API.post("/payment/process", paymentData);
    return response.data;
  },
};

export default paymentService;
