// src/api/api.js
import axios from 'axios';
import { API_ENDPOINTS } from './apiConfig';
import { toastSuccess, toastError } from '../../utils/toastUtils';
import { Modal } from 'bootstrap';

// Fetch the API base URL from the .env file
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Include credentials in requests
  headers: {
    'Cache-Control': 'no-cache',
  },
});

const isAuthRequest = (url) => {
  return url.includes("/login") || url.includes("/register")
};



// Centralized function for handling API calls
const handleApiCall = async (method, url, data = null, headers = {}) => {
  try {
    const config = { method, url, headers };
    if (method === "POST" || method === "PUT") {
      config.data = data;
    }
    if (method === "DELETE") {
      config.data = null;
    }

    const apiInstance = isAuthRequest(url) ? loginApi : api;
    const response = await apiInstance(config);
    return response.data;
  } catch (error) {
    console.log("error obj", error)
    // Create an error object
    const errorObj = {
      status: 'error',
      data: error.response?.data || null,
      error: error.response?.data?.error,
      message: error.response?.data?.message || error.message,
      statusCode: error.response?.status || 500
    };
    const currentPath = window.location.pathname;

    const safePaths = new Set([
      "/",
      "/login",
      "/register",
      "/forgot-password",
      "/login-with-otp",
      "/login-with-otp/otp",
      "/terms-condition",
      "/confirm-account",
      "/login/customer_support",
    ]);

    const isSafePath = (path) => {
      return safePaths.has(path) || path.startsWith("/upload/");
    };

    const path = window.location.pathname;

    if (error.response?.data?.forceLogout && !isSafePath(path)) {
      window.location.href = "/login";
    }


    if (error.response?.data?.networkError) {
      return {
        status: 'error',
        message: 'Network is too slow',
        statusCode: 503
      }
    }


    throw errorObj;
  }
};

const handleUpdateApiCall = async (method, url, data = null, headers = {}) => {
  try {
    const response = await api({ method, url, data, headers });
    return response; // Return response for further handling
  } catch (error) {
    if (error.response) {

      return error.response; // Return error response for handling in updateAdminApi
    } else if (error.request) {
      return { status: "error", message: "No response from the server" };
    } else {
      return { status: "error", message: error.message };
    }
  }
};

// SUPERADMIN REGISTER API
export const registerSuperadminApi = async (superadminData) => {
  const { method, url } = API_ENDPOINTS.SUPERADMIN_REGISTER;
  return await handleApiCall(method, url, superadminData);
};

// SUPERADMIN REGISTER API
export const superAdminlogout = async (superadminData) => {
  const { method, url } = API_ENDPOINTS.SUPER_ADMIN_LOGOUT;
  return await handleApiCall(method, url, superadminData);
};



// SUPERADMIN VIEW GRADE API
export const grade_list = async () => {
  const { method, url } = API_ENDPOINTS.VIEW_GRADE;
  return await handleApiCall(method, url);
};

// SUPERADMIN ADD GRADE API
export const grade_add = async (data) => {
  const { method, url } = API_ENDPOINTS.CREATE_GRADE;
  return await handleApiCall(method, url, data);
};

// SUPERADMIN UPDATE GRADE API
export const grade_update = async (id, updatedData) => {
  const { method, url } = API_ENDPOINTS.UPDATE_GRADE;
  return await handleApiCall(method, `${url}/${id}`, updatedData);
};

// SUPERADMIN DELETE GRADE API
export const grade_delete = async (id) => {
  const { method, url } = API_ENDPOINTS.DELETE_GRADE;
  return await handleApiCall(method, `${url}/${id}/`);
};

// Subject & Syllabus API
export const create_subject = async (data) => {
  const { method, url } = API_ENDPOINTS.ADD_SUBJECT;
  return await handleApiCall(method, url, data)
};

export const create_chapter = async (data) => {
  const { method, url } = API_ENDPOINTS.ADD_CHAPTER;
 return await handleApiCall(method, url, data)
}

export const create_question = async (data) => {
  const { method, url } = API_ENDPOINTS.CREATE_QUESTION;
  return await handleApiCall(method, url, data);
}

export const has_question_collection = async (data) => {
  const { method, url } = API_ENDPOINTS.CHECK_HAS_QUESTION_COLLECTIONS;
  return await handleApiCall(method, url, data);
}

export const clone_question_collection = async (data) => {
  const { method, url } = API_ENDPOINTS.CLONE_QUESTION_COLLECTION;
  return await handleApiCall(method, url, data);
}






export const chapter_question_answer_list = async (page, limit, search) => {
  const { method, url } = API_ENDPOINTS.CHAPTER_QUESTION_ANSWER_LIST;
  return await handleApiCall(method, `${url}?page=${page}&limit=${limit}&search=${search}`);
}

export const chapter_question_update = async (data) => {
  const { method, url } = API_ENDPOINTS.CHAPTER_QUESTION_UPDATE;
  return await handleApiCall(method, url, data);
}

export const chapter_question_delete = async (data) => {
  const { method, url } = API_ENDPOINTS.CHAPTER_QUESTION_DELETE;
  return await handleApiCall(method, url, data);
}




export const chapter_question_answer_details = async (id, page, limit, search) => {
  const { method, url } = API_ENDPOINTS.CHAPTER_QUESTION_ANSWER_DETAILS;
  return await handleApiCall(method, `${url}/${id}?page=${page}&limit=${limit}&search=${search}`);
}

export const delete_chapter_question_ans_data = async (id) => {
  const { method, url } = API_ENDPOINTS.CHAPTER_QUESTION_ANSWER_DELETE;
  return await handleApiCall(method, `${url}/${id}`);
};


// syllabus
export const getSyllabus = async (data) => {
  const { method, url } = API_ENDPOINTS.VIEW_SYLLABUS;
  return await handleApiCall(method, url, data)
}

export const get_filter_subject = async (data) => {
  const { method, url } = API_ENDPOINTS.FILTER_SYLLABUS;
  return await handleApiCall(method, url, data)
}

export const update_subject = async (data) => {
  const { method, url } = API_ENDPOINTS.UPDATE_SYLLABUS;
  return await handleApiCall(method, url, data)
}



export const get_filter_subject_superadmin = async (data) => {
  const { method, url } = API_ENDPOINTS.VIEW_SYLLABUS;
  return await handleApiCall(method, url, data)
}

export const deleteSyllabus = async (subjectId) => {
  const { method, url } = API_ENDPOINTS.DELETE_SYLLABUS;

  return await handleApiCall(method, url, subjectId);
};

// Student API list

export const getallstudent = async (page, limit, search) => {
  const { method, url } = API_ENDPOINTS.STUDENT_LIST;
  return await handleApiCall(method, `${url}?page=${page}&limit=${limit}&search=${search}`);
}


export const student_status = async (studentId) => {
  const { method, url } = API_ENDPOINTS.STUDENT_STATUS;
  return await handleApiCall(method, url);
}

export const deleteStudent = async (studentId) => {
  const { method, url } = API_ENDPOINTS.STUDENT_DELETE;
  return await handleApiCall(method, url);
}


export const update_student_profile_image = async (data) => {
  const { method, url } = API_ENDPOINTS.STUDENT_PROFILE_IMAGE_UPDATE;
  return await handleApiCall(method, url, data);
}


export const superadmin_deleteStudent = async (studentId) => {
  const { method, url } = API_ENDPOINTS.SUPERADMIN_STUDENT_DELETE;
  return await handleApiCall(method, url, studentId);
}
// Login Student API
export const loginApi = async (loginData) => {
  const { method, url } = API_ENDPOINTS.SUPER_LOGIN;
  return await handleApiCall(method, url, loginData);
};

export const get_superadmin_profile_data_api = async (data) => {

  const { method, url } = API_ENDPOINTS.SUPER_ADMIN_PROFILE;

  return await handleApiCall(method, url, data); // Pass token as payload if required

}

//  Teacher

export const teacher_list = async (page, limit, search) => {
  const { method, url } = API_ENDPOINTS.TEACHER_LIST;
  // Make the API call
  return await handleApiCall(method, `${url}?page=${page}&limit=${limit}&search=${search}`);
};

export const updateTeacherApi = async (teacherData) => {
  const { method, url } = API_ENDPOINTS.TEACHER_UPDATE;
  const authToken = localStorage.getItem("authToken");

  const headers = {
    Authorization: `Bearer ${authToken}`,
    "Content-Type": "application/json", // Send as JSON
  };

  try {
    const response = await handleUpdateApiCall(method, url, teacherData, headers);

    return response
  } catch (error) {

    toastError("Something went wrong. Please try again.");
  }
};

export const teacher_delete = async (id) => {
  const authToken = localStorage.getItem("authToken");

  if (!authToken) {
    toastError("Authentication token is missing.");
    setTimeout(() => (window.location.href = "/login"), 2000);
    return;
  }
  const { method, url } = API_ENDPOINTS.REMOVE_TEACHER
  // Replace ':id' in the URL with the actual id value
  const finalUrl = url.replace(":id", id);
  return await handleApiCall(method, finalUrl, { token: authToken });
};




export const registerTeacherApi = async (formData) => {
  const { method, url } = API_ENDPOINTS.CREATE_TEACHER;
  // const authToken = localStorage.getItem("authToken");

  // if (!authToken) {
  //   toastError("Authentication token is missing.");
  //   // setTimeout(() => (window.location.href = "/login"), 2000);
  //   return;
  // }

  // // Prepare the data to send as a JSON object

  // const headers = {
  //   Authorization: `Bearer ${authToken}`,
  //   "Content-Type": "application/json", // Send as JSON
  // };

  try {
    const response = await handleApiCall(method, url, formData); // Pass data (not formData) as payload

    if (response.data.statusCode === 201) {
      toastSuccess(response?.data?.message ?? "  registration successfullS");
      setTimeout(() => (window.location.href = "/superadmin/teacher"), 2000);

    } else if (response.data.statusCode === 401) {
      toastError(response.data.message || "Error in registration")
    } else {
      toastError("Registration failed.");
    }
  } catch (error) {
    toastError("Something went wrong. Please try again.");
  }
};

export const fetch_arts_videoapi = async () => {
  const { method, url } = API_ENDPOINTS.FETCH_ARTS_VIDEO;
  return await handleUpdateApiCall(method, url);
}
export const skills_list = async (sendData) => {
  const { method, url } = API_ENDPOINTS.GET_ALL_SKILLS;
  return await handleApiCall(method, `${url}`, sendData);
};

export const skills_detailed_list = async (id) => {
  const { method, url } = API_ENDPOINTS.GET_SKILL_DETAIL;
  return await handleApiCall(method, `${url}/${id}`);
};

export const get_pdf_list = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_PDF_LIST;
  return await handleApiCall(method, `${url}`, data);
};

export const mark_read_pdf = async (data) => {
  const { method, url } = API_ENDPOINTS.MARK_READ_PDF;
  return await handleApiCall(method, `${url}`, data);
};

export const gk_list = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_GK;

  return await handleApiCall(method, url,data);
};

export const governmentExam_list = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_GOVERNMANT_EXAM;

  return await handleApiCall(method, url,data);
};

export const create_new_gk = async (data) => {
  const { method, url } = API_ENDPOINTS.CREATE_GK; 
  return await handleApiCall(method, `${url}`,data);
};

export const create_new_government_exam = async (data) => {
  const { method, url } = API_ENDPOINTS.CREATE_GROVERNMENT_EXAM; 
  return await handleApiCall(method, `${url}`,data);
};

export const update_gk = async (data) => {
  const { method, url } = API_ENDPOINTS.UPDATE_GK; 
  return await handleApiCall(method, `${url}`,data);
};

export const update_government_exam = async (data) => {
  const { method, url } = API_ENDPOINTS.UPDATE_GOVERNMENT_EXAM;
  return await handleApiCall(method, `${url}`,data);
};
export const delete_old_gk = async (data) => {
  const { method, url } = API_ENDPOINTS.DELETE_GK; 
  return await handleApiCall(method, `${url}`,data);
};

export const delete_old_government_exam = async (data) => {
  const { method, url } = API_ENDPOINTS.DELETE_GROVERNMENT_EXAM; 
  return await handleApiCall(method, `${url}`,data);
};

export const get_audio_list = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_AUDIO;
  return await handleApiCall(method, `${url}`, data);
};

export const mark_read_audio = async (data) => {
  const { method, url } = API_ENDPOINTS.MARK_READ_AUDIO;
  return await handleApiCall(method, `${url}`, data);
};


// WELLNESS AND SPORTS

export const get_games_by_location = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_GAMES_BY_LOCATION;
  return await handleApiCall(method, url, data);
}

export const wellness_get_area = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_AREA;
  return await handleApiCall(method, url, data);
}

export const wellness_get_near_by_area = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_NEAR_BY_AREA;
  return await handleApiCall(method, url, data);
}

export const wellness_get_slot = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_SLOTS_DATA;
  return await handleApiCall(method, url, data);
}

export const available_slots = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_AVAILABLE_SLOTS;
  return await handleApiCall(method, url, data);
}

export const get_categories = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_MAIN_CATEGORY;
  return await handleApiCall(method, url, data);
}

export const get_main_categories = async (data) => {
  const { method, url } = API_ENDPOINTS.MAIN_CATEGORY;
  return await handleApiCall(method, url, data);
}

export const create_sub_categories = async (data) => {
  const { method, url } = API_ENDPOINTS.CREATE_SUBCATEGORY;
  return await handleApiCall(method, url, data);
}

export const get_sub_categories = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_SUBCATEGORY;
  return await handleApiCall(method, url, data);
}

export const book_current_slot = async (data) => {
  const { method, url } = API_ENDPOINTS.BOOK_SLOT;
  return await handleApiCall(method, url, data)
}

export const view_slots_for_user = async (id) => {
  const { method, url } = API_ENDPOINTS.VIEW_SLOT_FOR_USER;
  return await handleApiCall(method, `${url}/${id}`);
};

// DOCTOR ON CALL

export const get_doctor_speciality = async () => {
  const { method, url } = API_ENDPOINTS.GET_SPECIALITY
  return await handleApiCall(method, url)
}
// SUPER ADMIN VENDOR LIST API

export const vendor_list = async (data) => {
  const { method, url } = API_ENDPOINTS.LIST_VENDORS;
  return await handleApiCall(method, url, data);
};

export const approved_vendor_in_list = async (data) => {
  const { method, url } = API_ENDPOINTS.APPROVED_VENDORS;
  return await handleApiCall(method, url, data);
};


export const vendor_delete = async (data) => {
  const { method, url } = API_ENDPOINTS.DELETE_VENDOR;
  return await handleApiCall(method, url, data);
};

export const vendor_dashboard_count = async () => {
  const { method, url } = API_ENDPOINTS.VENDOR_DASHBOARD;
  return await handleApiCall(method, url);
};

export const vendor_dashboard_vendorlist = async () => {
  const { method, url } = API_ENDPOINTS.VENDOR_DASHBOARD_LIST;
  return await handleApiCall(method, url);
};



export const fetch_roles = async () => {
  const { method, url } = API_ENDPOINTS.FETCH_ROLE;
  return await handleApiCall(method, url);
};

export const create_menus = async (data) => {
  const formDataContents = {};
  for (let [key, value] of data.entries()) {
    formDataContents[key] = value instanceof File
      ? `FILE: ${value.name} (${value.size} bytes)`
      : value;
  }

  const { method, url } = API_ENDPOINTS.CREATE_MENUS;
  return await handleApiCall(method, url, data);
}

export const sidebar_for_user = async (data) => {
  const { method, url } = API_ENDPOINTS.MENUBAR_FOR_USER;
  return await handleApiCall(method, url, data); // Pass the roleName here
};

export const get_menu_functionalities = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_FUNCTIONALITIES_FOR_MENU;
  return await handleApiCall(method, url, data); // Pass the roleName here
};



export const get_Menus = async () => {
  const { method, url } = API_ENDPOINTS.GET_ALL_MENUS;
  return await handleApiCall(method, url);
};

export const update_Menus = async (data) => {
  const { method, url } = API_ENDPOINTS.UPDATE_MENUS;
  return await handleApiCall(method, url, data);
}

export const delete_Menus = async (data) => {
  const { method, url } = API_ENDPOINTS.DELETE_MENUS;
  return await handleApiCall(method, url, data);
}

export const general_knowlwdge_pdf = async (data) => {
  const { method, url } = API_ENDPOINTS.GENERAL_KNOWLEDGE_PDF;
  return await handleApiCall(method, url,data);
}

export const get_decline_api=async()=>{
  const { method, url } = API_ENDPOINTS.LIST_DECLINE;
  return await handleApiCall(method, url);
}
 
export const bookings_list=async(data)=>{
  const { method, url } = API_ENDPOINTS.VENDORS_BOOKING_HISTORY;
  return await handleApiCall(method, url,data);
}

export const bookings_count=async(data)=>{
  const { method, url } = API_ENDPOINTS.VENDOR_COUNT;
  return await handleApiCall(method, url,data);
}

export const confirm_doctor_booking = async (id) => {
  const formattedID = encodeURIComponent(id);
  const { method, url } = API_ENDPOINTS.DOCTOR_BOOKING_CONFIRMATION;
  const finalUrl = `${url}/${formattedID}`;
  return await handleApiCall(method, finalUrl);
};


export const upload_yoga_video = async (data) => {
  const { method, url } = API_ENDPOINTS.UPLOAD_YOGA;
  return await handleApiCall(method, url, data);
}


export const get_list_yoga = async (data) => {
  const { method, url } = API_ENDPOINTS.CAREEER_GROWTH_YOGA_LIST;
  return await handleApiCall(method, url, data);
}

export const update_yoga_data = async (id, data) => {
  const { method, url } = API_ENDPOINTS.UPDATE_YOGA_DATA;
  const updateUrl = `${url}/${id}`;
  return await handleApiCall(method, updateUrl, data);
};


export const updateVendorMouCategoryDetail = async (id, data) => {
  const { method, url } = API_ENDPOINTS.UPDATE_VENDOR_MOU_CATEGORY_DETAIL;
  const updateUrl = `${url}/${id}`;
  return await handleApiCall(method, updateUrl, data);
};

export const fetchAllCareerGrowthYoga = async (data) => {
  const { method, url } = API_ENDPOINTS.YOGA_GET_ALL_TEST_RESULT_DETAILS;
  return await handleApiCall(method, url, data);
}

export const yogaGetAllTestResultDetails = async (data) => {
  const { method, url } = API_ENDPOINTS.YOGA_GET_ALL_TEST_RESULT_DETAILS;
  return await handleApiCall(method, url, data);
}


export const getAllStudentCustomerReports = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_ALL_STUDENT_CUSTOMER_REPORTS;
  return await handleApiCall(method, url, data);
}


export const getOneStudentCustomerReports = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_ONE_STUDENT_CUSTOMER_REPORTS;
  return await handleApiCall(method, url, data);
}


export const updateStudentCustomerReport = async (data) => {
  const { method, url } = API_ENDPOINTS.UPDATE_STUDENT_CUSTOMER_REPORTS;
  return await handleApiCall(method, url, data);
}

export const getAllVendorMouCategoryDetails = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_ALL_VENDOR_MOU_CATEGORY_LIST_DETAILS;
  return await handleApiCall(method, url, data);
}
export const deleteYogaVideo = async (data) => {
  const { method, url } = API_ENDPOINTS.DELETE_YOGA;
  return await handleApiCall(method, url, data);
}

export const deleteYogaTestResultDetails = async (data) => {
  const { method, url } = API_ENDPOINTS.DELETE_YOGA_TEST_RESULT_DETAILS;
  return await handleApiCall(method, url, data);
}

export const get_yoga_test_details_count=async(data)=>{
  const { method, url } = API_ENDPOINTS.GET_YOGA_TEST_DETAILS_COUNT;
  return await handleApiCall(method, url,data);
}

export const deleteVendorMouCategoryDetail = async (data) => {
  const { method, url } = API_ENDPOINTS.DELETE_VENDOR_MOU_CATEGORY_DETAIL;
  return await handleApiCall(method, url, data);
}

export const list_role = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_ALL_ROLES;
  return await handleApiCall(method, url, data);
}

export const list_menu_for_role = async (data) => {
  const { method, url } = API_ENDPOINTS.LIST_MENU_BY_ROLE;
  return await handleApiCall(method, url, data)
}

export const add_functionalities_menu = async (data) => {
  const { method, url } = API_ENDPOINTS.ADD_FUNCTIONALITIES_TO_MENU;
  return await handleApiCall(method, url, data)
}

export const add_functionalities_user = async (data) => {
  const { method, url } = API_ENDPOINTS.ADD_FUNCTIONALITIES_TO_USER;
  return await handleApiCall(method, url, data)
}



export const get_users = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_USERS_BY_ROLE;
  return await handleApiCall(method, url, data);
}


export const add_menu_users = async (data) => {
  const { method, url } = API_ENDPOINTS.ADD_MENU_FOR_USER;
  return await handleApiCall(method, url, data);
}

export const update_student = async (data) => {
  const { method, url } = API_ENDPOINTS.STUDENT_UPDATE;
  return await handleApiCall(method, url, data);
}


export const super_admin_widget = async () => {
  const { method, url } = API_ENDPOINTS.SUPERADMIN_DASHBOARD_WIDGET;
  return await handleApiCall(method, url);
}

export const mou_list = async (data) => {
  const { method, url } = API_ENDPOINTS.MOU_LIST;
  return await handleApiCall(method, url, data);
}


export const mou_graph = async (data) => {
  const { method, url } = API_ENDPOINTS.MOU_GRAPH;
  return await handleApiCall(method, url, data);
}

export const add_mou_form = async (data) => {
  const { method, url } = API_ENDPOINTS.ADD_MOU;
  return await handleApiCall(method, url, data);
}

export const view_pdf_form = async (data) => {
  const { method, url } = API_ENDPOINTS.VIEW_PDF_MOU;
  return await handleApiCall(method, url, data);
}

export const dashboard_vendor_counts = async (data) => {
  const { method, url } = API_ENDPOINTS.VENDOR_COUNT_DASHBOARD;
  return await handleApiCall(method, url, data);
}

export const reg_academic_coordinator = async (data) => {
  console.log("data", data)
  const { method, url } = API_ENDPOINTS.REG_ACADEMIC_COORDINATOR;
  return await handleApiCall(method, url, data)
}


export const get_all_ac = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_ALL_AC;
  const { search, page } = data
  const formattedUrl = `${url}?search=${search}&page=${page}`
  return await handleApiCall(method, formattedUrl)
}


export const get_student_graph = async (data) => {
 const { method, url } = API_ENDPOINTS.STUDENT_LIST_GRAPH;
  return await handleApiCall(method, url, data)
}


export const get_users_count_graph = async (data) => {
 const { method, url } = API_ENDPOINTS.USER_COUNT_GRAPH;
  return await handleApiCall(method, url, data)
}



export const get_vendor_count_graph = async (data) => {
 const { method, url } = API_ENDPOINTS.VENDOR_COUNT_GRAPH;
  return await handleApiCall(method, url, data)
}











export default api;
