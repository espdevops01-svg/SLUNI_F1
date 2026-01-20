// import API from "./api";

// export const adminService = {
//   // University Management
//   getAllUniversities: async () => {
//     const response = await API.get("/admin/universities");
//     return response.data;
//   },
//   getUniversityById: async (id) => {
//     const response = await API.get(`/admin/universities/${id}`);
//     return response.data;
//   },
//   createUniversity: async (universityData) => {
//     const response = await API.post("/admin/universities", universityData);
//     return response.data;
//   },
//   updateUniversity: async (id, universityData) => {
//     const response = await API.put(`/admin/universities/${id}`, universityData);
//     return response.data;
//   },
//   deleteUniversity: async (id) => {
//     await API.delete(`/admin/universities/${id}`);
//   },

//   // Department Management
//   getAllDepartments: async () => {
//     const response = await API.get("/admin/departments");
//     return response.data;
//   },
//   getDepartmentsByUniversityId: async (universityId) => {
//     const response = await API.get(
//       `/admin/departments/university/${universityId}`
//     );
//     return response.data;
//   },
//   createDepartment: async (departmentData) => {
//     const response = await API.post("/admin/departments", departmentData);
//     return response.data;
//   },
//   updateDepartment: async (id, departmentData) => {
//     const response = await API.put(`/admin/departments/${id}`, departmentData);
//     return response.data;
//   },
//   deleteDepartment: async (id) => {
//     await API.delete(`/admin/departments/${id}`);
//   },

//   // Degree Management
//   getAllDegrees: async () => {
//     const response = await API.get("/admin/degrees");
//     return response.data;
//   },
//   getDegreesByDepartmentId: async (departmentId) => {
//     const response = await API.get(`/admin/degrees/department/${departmentId}`);
//     return response.data;
//   },
//   createDegree: async (degreeData) => {
//     const response = await API.post("/admin/degrees", degreeData);
//     return response.data;
//   },
//   updateDegree: async (id, degreeData) => {
//     const response = await API.put(`/admin/degrees/${id}`, degreeData);
//     return response.data;
//   },
//   deleteDegree: async (id) => {
//     await API.delete(`/admin/degrees/${id}`);
//   },

//   // Academic Year Management
//   getAllAcademicYears: async () => {
//     const response = await API.get("/admin/academic-years");
//     return response.data;
//   },
//   getAcademicYearsByDegreeId: async (degreeId) => {
//     const response = await API.get(`/admin/academic-years/degree/${degreeId}`);
//     return response.data;
//   },
//   createAcademicYear: async (academicYearData) => {
//     const response = await API.post("/admin/academic-years", academicYearData);
//     return response.data;
//   },
//   updateAcademicYear: async (id, academicYearData) => {
//     const response = await API.put(
//       `/admin/academic-years/${id}`,
//       academicYearData
//     );
//     return response.data;
//   },
//   deleteAcademicYear: async (id) => {
//     await API.delete(`/admin/academic-years/${id}`);
//   },

//   // Subject Management
//   getAllSubjects: async () => {
//     const response = await API.get("/admin/subjects");
//     return response.data;
//   },
//   getSubjectsByDegreeAndYear: async (degreeId, academicYear) => {
//     const response = await API.get(
//       `/admin/subjects/degree/${degreeId}/year/${academicYear}`
//     );
//     return response.data;
//   },
//   createSubject: async (subjectData) => {
//     const response = await API.post("/admin/subjects", subjectData);
//     return response.data;
//   },
//   updateSubject: async (id, subjectData) => {
//     const response = await API.put(`/admin/subjects/${id}`, subjectData);
//     return response.data;
//   },
//   deleteSubject: async (id) => {
//     await API.delete(`/admin/subjects/${id}`);
//   },

//   // Tutor Management
//   getPendingTutors: async () => {
//     const response = await API.get("/admin/tutors/pending");
//     return response.data;
//   },
//   verifyTutor: async (id) => {
//     await API.post(`/admin/tutors/${id}/verify`);
//   },
//   rejectTutor: async (id) => {
//     await API.post(`/admin/tutors/${id}/reject`);
//   },

//   // Kuppi Management
//   getPendingKuppis: async () => {
//     const response = await API.get("/admin/kuppis/pending");
//     return response.data;
//   },
//   approveKuppi: async (id) => {
//     await API.post(`/admin/kuppis/${id}/approve`);
//   },
//   rejectKuppi: async (id, rejectionReason) => {
//     await API.post(`/admin/kuppis/${id}/reject`, null, {
//       params: { rejectionReason },
//     });
//   },

//   // Withdrawal Management
//   getPendingWithdrawals: async () => {
//     const response = await API.get("/admin/withdrawals/pending");
//     return response.data;
//   },
//   approveWithdrawal: async (id) => {
//     await API.post(`/admin/withdrawals/${id}/approve`);
//   },
//   rejectWithdrawal: async (id, rejectionReason) => {
//     await API.post(`/admin/withdrawals/${id}/reject`, null, {
//       params: { rejectionReason },
//     });
//   },
// };

// export default adminService;

// src/services/adminService.js
import API from "./api";

export const adminService = {
  // University Management
  getAllUniversities: async () => {
    const response = await API.get("/admin/universities");
    return response.data;
  },
  getUniversityById: async (id) => {
    const response = await API.get(`/admin/universities/${id}`);
    return response.data;
  },
  createUniversity: async (universityData, imageFile) => {
    const formData = new FormData();

    // Add university data as JSON
    formData.append(
      "university",
      new Blob([JSON.stringify(universityData)], {
        type: "application/json",
      }),
    );

    // Add image file if provided
    if (imageFile) {
      formData.append("image", imageFile);
    }

    const response = await API.post("/admin/universities", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },
  updateUniversity: async (id, universityData, imageFile) => {
    const formData = new FormData();

    // Add university data as JSON
    formData.append(
      "university",
      new Blob([JSON.stringify(universityData)], {
        type: "application/json",
      }),
    );

    // Add image file if provided
    if (imageFile) {
      formData.append("image", imageFile);
    }

    const response = await API.put(`/admin/universities/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },
  deleteUniversity: async (id) => {
    await API.delete(`/admin/universities/${id}`);
  },

  // Department Management
  getAllDepartments: async () => {
    const response = await API.get("/admin/departments");
    return response.data;
  },
  getDepartmentsByUniversityId: async (universityId) => {
    const response = await API.get(
      `/admin/departments/university/${universityId}`,
    );
    return response.data;
  },
  createDepartment: async (departmentData) => {
    const response = await API.post("/admin/departments", departmentData);
    return response.data;
  },
  updateDepartment: async (id, departmentData) => {
    const response = await API.put(`/admin/departments/${id}`, departmentData);
    return response.data;
  },
  deleteDepartment: async (id) => {
    await API.delete(`/admin/departments/${id}`);
  },

  // Degree Management
  getAllDegrees: async () => {
    const response = await API.get("/admin/degrees");
    return response.data;
  },
  getDegreesByDepartmentId: async (departmentId) => {
    const response = await API.get(`/admin/degrees/department/${departmentId}`);
    return response.data;
  },
  createDegree: async (degreeData) => {
    const response = await API.post("/admin/degrees", degreeData);
    return response.data;
  },
  updateDegree: async (id, degreeData) => {
    const response = await API.put(`/admin/degrees/${id}`, degreeData);
    return response.data;
  },
  deleteDegree: async (id) => {
    await API.delete(`/admin/degrees/${id}`);
  },

  // Academic Year Management
  getAllAcademicYears: async () => {
    const response = await API.get("/admin/academic-years");
    return response.data;
  },
  getAcademicYearsByDegreeId: async (degreeId) => {
    const response = await API.get(`/admin/academic-years/degree/${degreeId}`);
    return response.data;
  },
  createAcademicYear: async (academicYearData) => {
    const response = await API.post("/admin/academic-years", academicYearData);
    return response.data;
  },
  updateAcademicYear: async (id, academicYearData) => {
    const response = await API.put(
      `/admin/academic-years/${id}`,
      academicYearData,
    );
    return response.data;
  },
  deleteAcademicYear: async (id) => {
    await API.delete(`/admin/academic-years/${id}`);
  },

  // Subject Management
  getAllSubjects: async () => {
    const response = await API.get("/admin/subjects");
    return response.data;
  },
  getSubjectsByDegreeAndYear: async (degreeId, academicYear) => {
    const response = await API.get(
      `/admin/subjects/degree/${degreeId}/year/${academicYear}`,
    );
    return response.data;
  },
  createSubject: async (subjectData) => {
    const response = await API.post("/admin/subjects", subjectData);
    return response.data;
  },
  updateSubject: async (id, subjectData) => {
    const response = await API.put(`/admin/subjects/${id}`, subjectData);
    return response.data;
  },
  deleteSubject: async (id) => {
    await API.delete(`/admin/subjects/${id}`);
  },

  // Tutor Management
  getPendingTutors: async () => {
    const response = await API.get("/admin/tutors/pending");
    return response.data;
  },
  verifyTutor: async (id) => {
    await API.post(`/admin/tutors/${id}/verify`);
  },
  rejectTutor: async (id) => {
    await API.post(`/admin/tutors/${id}/reject`);
  },

  // Kuppi Management
  getPendingKuppis: async () => {
    const response = await API.get("/admin/kuppis/pending");
    return response.data;
  },
  approveKuppi: async (id) => {
    await API.post(`/admin/kuppis/${id}/approve`);
  },
  rejectKuppi: async (id, rejectionReason) => {
    await API.post(`/admin/kuppis/${id}/reject`, null, {
      params: { rejectionReason },
    });
  },

  // Withdrawal Management
  getPendingWithdrawals: async () => {
    const response = await API.get("/admin/withdrawals/pending");
    return response.data;
  },
  approveWithdrawal: async (id) => {
    await API.post(`/admin/withdrawals/${id}/approve`);
  },
  rejectWithdrawal: async (id, rejectionReason) => {
    await API.post(`/admin/withdrawals/${id}/reject`, null, {
      params: { rejectionReason },
    });
  },
};

export default adminService;
