// // // src/services/tutorService.js
// // import API from "./api";

// // const tutorService = {
// //   // Dashboard
// //   getDashboardData: async () => {
// //     const response = await API.get("/tutor/dashboard");
// //     return response.data;
// //   },

// //   // Kuppi Management
// //   getKuppis: async () => {
// //     const response = await API.get("/kuppis/tutor/me");
// //     return response.data;
// //   },

// //   getKuppiById: async (id) => {
// //     const response = await API.get(`/kuppis/${id}`);
// //     return response.data;
// //   },

// //   /**
// //    * Create a new Kuppi
// //    * Fixed: sends 'contents' as ONE single JSON array part instead of multiple parts
// //    */
// //   createKuppi: async (kuppiData) => {
// //     const formData = new FormData();

// //     // 1. Main Kuppi data as JSON blob
// //     formData.append(
// //       "kuppi",
// //       new Blob([JSON.stringify(kuppiData)], { type: "application/json" })
// //     );

// //     // 2. All contents as ONE single JSON array (this fixes the 403 deserialization error)
// //     if (
// //       kuppiData.contents &&
// //       Array.isArray(kuppiData.contents) &&
// //       kuppiData.contents.length > 0
// //     ) {
// //       formData.append(
// //         "contents",
// //         new Blob([JSON.stringify(kuppiData.contents)], {
// //           type: "application/json",
// //         }),
// //         "contents.json" // optional filename - helps Spring recognize it as JSON
// //       );
// //     }

// //     // Debug log (you can remove later)
// //     console.log("Creating Kuppi - Sending payload:", {
// //       title: kuppiData.title,
// //       subjectId: kuppiData.subjectId,
// //       contentsCount: kuppiData.contents?.length || 0,
// //       contentsSample: kuppiData.contents?.[0] || null,
// //     });

// //     try {
// //       const response = await API.post("/kuppis", formData, {
// //         headers: {
// //           "Content-Type": "multipart/form-data",
// //         },
// //       });
// //       console.log("Kuppi created successfully:", response.data);
// //       return response.data;
// //     } catch (err) {
// //       console.error("Create Kuppi failed:", {
// //         status: err.response?.status,
// //         data: err.response?.data,
// //         message: err.message,
// //       });
// //       throw err;
// //     }
// //   },

// //   /**
// //    * Update existing Kuppi
// //    * Same fix applied as createKuppi
// //    */
// //   updateKuppi: async (id, kuppiData) => {
// //     const formData = new FormData();

// //     // 1. Main Kuppi data
// //     formData.append(
// //       "kuppi",
// //       new Blob([JSON.stringify(kuppiData)], { type: "application/json" })
// //     );

// //     // 2. Contents as single JSON array
// //     if (
// //       kuppiData.contents &&
// //       Array.isArray(kuppiData.contents) &&
// //       kuppiData.contents.length > 0
// //     ) {
// //       formData.append(
// //         "contents",
// //         new Blob([JSON.stringify(kuppiData.contents)], {
// //           type: "application/json",
// //         }),
// //         "contents.json"
// //       );
// //     }

// //     // Debug log
// //     console.log("Updating Kuppi - Sending payload:", {
// //       id,
// //       title: kuppiData.title,
// //       contentsCount: kuppiData.contents?.length || 0,
// //     });

// //     try {
// //       const response = await API.put(`/kuppis/${id}`, formData, {
// //         headers: {
// //           "Content-Type": "multipart/form-data",
// //         },
// //       });
// //       console.log("Kuppi updated successfully:", response.data);
// //       return response.data;
// //     } catch (err) {
// //       console.error("Update Kuppi failed:", {
// //         status: err.response?.status,
// //         data: err.response?.data,
// //         message: err.message,
// //       });
// //       throw err;
// //     }
// //   },

// //   deleteKuppi: async (id) => {
// //     await API.delete(`/kuppis/${id}`);
// //   },

// //   getKuppiContents: async (id) => {
// //     const response = await API.get(`/kuppis/${id}/contents`);
// //     return response.data;
// //   },

// //   // Subjects for tutor
// //   getSubjectsForTutor: async () => {
// //     const response = await API.get("/subjects/tutor/subjects");
// //     return response.data;
// //   },

// //   // Questions
// //   getUnansweredQuestions: async (kuppiId) => {
// //     const response = await API.get(`/questions/kuppi/${kuppiId}/unanswered`);
// //     return response.data;
// //   },

// //   answerQuestion: async (id, answer) => {
// //     const response = await API.put(`/questions/${id}/answer`, { answer });
// //     return response.data;
// //   },

// //   // Withdrawals
// //   getWithdrawalRequests: async () => {
// //     const response = await API.get("/withdrawals/tutor");
// //     return response.data;
// //   },

// //   createWithdrawalRequest: async (withdrawalData) => {
// //     const response = await API.post("/withdrawals", withdrawalData);
// //     return response.data;
// //   },

// //   // src/services/tutorService.js

// //   getKuppiById: async (id) => {
// //     // Use the /view endpoint that returns KuppiViewDto
// //     const response = await API.get(`/kuppis/${id}/view`);
// //     return response.data;
// //   },
// // };

// // export default tutorService;

// // src/services/tutorService.js
// import API from "./api";

// const tutorService = {
//   // Dashboard
//   getDashboardData: async () => {
//     const response = await API.get("/tutor/dashboard");
//     return response.data;
//   },

//   // Kuppi Management
//   getKuppis: async () => {
//     const response = await API.get("/kuppis/tutor/me");
//     return response.data;
//   },
//   getKuppiById: async (id) => {
//     // Use the /view endpoint that returns KuppiViewDto
//     const response = await API.get(`/kuppis/${id}/view`);
//     return response.data;
//   },
//   /**
//    * Create a new Kuppi
//    * Fixed: sends 'contents' as ONE single JSON array part instead of multiple parts
//    */
//   createKuppi: async (kuppiData, imageFile) => {
//     const formData = new FormData();

//     // 1. Main Kuppi data as JSON blob
//     formData.append(
//       "kuppi",
//       new Blob([JSON.stringify(kuppiData)], {
//         type: "application/json",
//       }),
//     );

//     // 2. All contents as ONE single JSON array (this fixes the 403 deserialization error)
//     if (
//       kuppiData.contents &&
//       Array.isArray(kuppiData.contents) &&
//       kuppiData.contents.length > 0
//     ) {
//       formData.append(
//         "contents",
//         new Blob([JSON.stringify(kuppiData.contents)], {
//           type: "application/json",
//         }),
//         "contents.json", // optional filename - helps Spring recognize it as JSON
//       );
//     }

//     // 3. Image file if provided
//     if (imageFile) {
//       formData.append("image", imageFile);
//     }

//     // Debug log (you can remove later)
//     console.log("Creating Kuppi - Sending payload:", {
//       title: kuppiData.title,
//       subjectId: kuppiData.subjectId,
//       contentsCount: kuppiData.contents?.length || 0,
//       hasImage: !!imageFile,
//     });

//     try {
//       const response = await API.post("/kuppis", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });
//       console.log("Kuppi created successfully:", response.data);
//       return response.data;
//     } catch (err) {
//       console.error("Create Kuppi failed:", {
//         status: err.response?.status,
//         data: err.response?.data,
//         message: err.message,
//       });
//       throw err;
//     }
//   },
//   /**
//    * Update existing Kuppi
//    * Same fix applied as createKuppi
//    */
//   updateKuppi: async (id, kuppiData, imageFile) => {
//     const formData = new FormData();

//     // 1. Main Kuppi data
//     formData.append(
//       "kuppi",
//       new Blob([JSON.stringify(kuppiData)], {
//         type: "application/json",
//       }),
//     );

//     // 2. Contents as single JSON array
//     if (
//       kuppiData.contents &&
//       Array.isArray(kuppiData.contents) &&
//       kuppiData.contents.length > 0
//     ) {
//       formData.append(
//         "contents",
//         new Blob([JSON.stringify(kuppiData.contents)], {
//           type: "application/json",
//         }),
//         "contents.json",
//       );
//     }

//     // 3. Image file if provided
//     if (imageFile) {
//       formData.append("image", imageFile);
//     }

//     // Debug log
//     console.log("Updating Kuppi - Sending payload:", {
//       id,
//       title: kuppiData.title,
//       contentsCount: kuppiData.contents?.length || 0,
//       hasImage: !!imageFile,
//     });

//     try {
//       const response = await API.put(`/kuppis/${id}`, formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });
//       console.log("Kuppi updated successfully:", response.data);
//       return response.data;
//     } catch (err) {
//       console.error("Update Kuppi failed:", {
//         status: err.response?.status,
//         data: err.response?.data,
//         message: err.message,
//       });
//       throw err;
//     }
//   },
//   deleteKuppi: async (id) => {
//     await API.delete(`/kuppis/${id}`);
//   },
//   getKuppiContents: async (id) => {
//     const response = await API.get(`/kuppis/${id}/contents`);
//     return response.data;
//   },

//   // Subjects for tutor
//   getSubjectsForTutor: async () => {
//     const response = await API.get("/subjects/tutor/subjects");
//     return response.data;
//   },

//   // Questions
//   getUnansweredQuestions: async (kuppiId) => {
//     const response = await API.get(`/questions/kuppi/${kuppiId}/unanswered`);
//     return response.data;
//   },
//   answerQuestion: async (id, answer) => {
//     const response = await API.put(`/questions/${id}/answer`, { answer });
//     return response.data;
//   },

//   // Withdrawals
//   getWithdrawalRequests: async () => {
//     const response = await API.get("/withdrawals/tutor");
//     return response.data;
//   },
//   createWithdrawalRequest: async (withdrawalData) => {
//     const response = await API.post("/withdrawals", withdrawalData);
//     return response.data;
//   },
// };

// export default tutorService;

// src/services/tutorService.js
import API from "./api";

const tutorService = {
  // Dashboard
  getDashboardData: async () => {
    const response = await API.get("/tutor/dashboard");
    return response.data;
  },

  // Kuppi Management
  getKuppis: async () => {
    const response = await API.get("/kuppis/tutor/me");
    return response.data;
  },

  getKuppiById: async (id) => {
    // Use the /view endpoint that returns KuppiViewDto
    const response = await API.get(`/kuppis/${id}/view`);
    return response.data;
  },

  /**
   * Create a new Kuppi
   * Fixed: sends 'contents' as ONE single JSON array part instead of multiple parts
   */
  createKuppi: async (kuppiData, imageFile) => {
    const formData = new FormData();

    // 1. Main Kuppi data as JSON blob
    formData.append(
      "kuppi",
      new Blob([JSON.stringify(kuppiData)], {
        type: "application/json",
      }),
    );

    // 2. All contents as ONE single JSON array (this fixes the 403 deserialization error)
    if (
      kuppiData.contents &&
      Array.isArray(kuppiData.contents) &&
      kuppiData.contents.length > 0
    ) {
      formData.append(
        "contents",
        new Blob([JSON.stringify(kuppiData.contents)], {
          type: "application/json",
        }),
        "contents.json", // optional filename - helps Spring recognize it as JSON
      );
    }

    // 3. Image file if provided
    if (imageFile) {
      formData.append("image", imageFile);
    }

    // Debug log (you can remove later)
    console.log("Creating Kuppi - Sending payload:", {
      title: kuppiData.title,
      subjectId: kuppiData.subjectId,
      contentsCount: kuppiData.contents?.length || 0,
      hasImage: !!imageFile,
    });

    try {
      const response = await API.post("/kuppis", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("Kuppi created successfully:", response.data);
      return response.data;
    } catch (err) {
      console.error("Create Kuppi failed:", {
        status: err.response?.status,
        data: err.response?.data,
        message: err.message,
      });
      throw err;
    }
  },

  /**
   * Update existing Kuppi
   * Same fix applied as createKuppi
   */
  updateKuppi: async (id, kuppiData, imageFile) => {
    const formData = new FormData();

    // 1. Main Kuppi data
    formData.append(
      "kuppi",
      new Blob([JSON.stringify(kuppiData)], {
        type: "application/json",
      }),
    );

    // 2. Contents as single JSON array
    if (
      kuppiData.contents &&
      Array.isArray(kuppiData.contents) &&
      kuppi.contents.length > 0
    ) {
      formData.append(
        "contents",
        new Blob([JSON.stringify(kuppiData.contents)], {
          type: "application/json",
        }),
        "contents.json",
      );
    }

    // 3. Image file if provided
    if (imageFile) {
      formData.append("image", imageFile);
    }

    // Debug log
    console.log("Updating Kuppi - Sending payload:", {
      id,
      title: kuppiData.title,
      contentsCount: kuppiData.contents?.length || 0,
      hasImage: !!imageFile,
    });

    try {
      const response = await API.put(`/kuppis/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("Kuppi updated successfully:", response.data);
      return response.data;
    } catch (err) {
      console.error("Update Kuppi failed:", {
        status: err.response?.status,
        data: err.response?.data,
        message: err.message,
      });
      throw err;
    }
  },

  deleteKuppi: async (id) => {
    await API.delete(`/kuppis/${id}`);
  },

  getKuppiContents: async (id) => {
    const response = await API.get(`/kuppis/${id}/contents`);
    return response.data;
  },

  // Subjects for tutor
  getSubjectsForTutor: async () => {
    const response = await API.get("/subjects/tutor/subjects");
    return response.data;
  },

  // Questions
  getUnansweredQuestions: async (kuppiId) => {
    const response = await API.get(`/questions/kuppi/${kuppiId}/unanswered`);
    return response.data;
  },
  answerQuestion: async (id, answer) => {
    const response = await API.put(`/questions/${id}/answer`, { answer });
    return response.data;
  },

  // Withdrawals
  getWithdrawalRequests: async () => {
    const response = await API.get("/withdrawals/tutor");
    return response.data;
  },
  createWithdrawalRequest: async (withdrawalData) => {
    const response = await API.post("/withdrawals", withdrawalData);
    return response.data;
  },
};

export default tutorService;
