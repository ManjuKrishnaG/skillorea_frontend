// src/api/api.js
import axios from 'axios';
import { Modal } from 'bootstrap';
import { API_ENDPOINTS } from './apiConfig';
// Toaster 
import { toastSuccess, toastError, toastWarning } from '../utils/toastUtils';
// import { useRef } from 'react';

// const subscribeRef = useRef(false)
// Fetch the API base URL from the .env file
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Cache-Control': 'no-cache'  // ✅ this is where it goes,
    
  }
});


const loginApi = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
   headers: {
    'Cache-Control': 'no-cache'  // ✅ this is where it goes
  }
});

const isAuthRequest = (url) => {
  return url.includes("/login") || url.includes("/register")
};

// const refreshToken = async () => {
//   try {
//     const response = await axios.post(`${API_BASE_URL}/refreshToken`, {}, { withCredentials: true });
//     return response.data.tokens.accessToken;
//   } catch (error) {
//     throw error;
//   }
// };
// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;
//     if (error.response?.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;
//       try {
//         const newToken = await refreshToken();
//         return api(originalRequest);
//       } catch (err) {
//         return Promise.reject(err);
//       }
//     }
//     return Promise.reject(error);
//   }
// );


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
    console.log("errorfd obj", error)
    // Create an error object
    const errorObj = {
      status: 'error',
      data : error.response?.data || null,
      error: error.response?.data?.error,
      message: error.response?.data?.message || error.message,
      statusCode: error.response?.statusCode || 500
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
  return safePaths.has(path) || path.startsWith("/upload/") || path.startsWith("/booking/confirm/");
};

const path = window.location.pathname;

// if(!subscribeRef.current && error.response?.data?.forceNotSubscribed && !subscribeRef.current){
//   subscribeRef.current = true;
//   return {
//     status : "error",
//     message : "Subscription required",
//     statusCode : 403,
//   }
// }
if (!isSafePath(path) && (error?.response?.data?.forceNotSubscribed || error?.responnse?.data?.forceLogout)) {
  window.location.href = "/login";
}


    if(error.response?.data?.networkError){
      // toastWarning('Network error, please try again later.');
      return {
        status: 'error',
        message: 'Network is too slow',
        statusCode: 503
      }
    }


    // Special case handling
    // if (error.response?.data?.statusCode === 400) {
    //   errorObj.message = error.response.data.message;
    //   errorObj.statusCode = 400;
    // } else if (error.response?.status === 401) {
    //   errorObj.message = error.response.data.message === "Invalid credentials - Incorrect password" ?
    //     "Invalid credentials - Incorrect password" : "Invalid credentials - User not found";
    //   errorObj.statusCode = 401;
    // }
    throw errorObj;
  }
};





// Login Student API
export const loginStudentApi = async (loginData) => {
  const { method, url } = API_ENDPOINTS.STUDENT_LOGIN;

  return await handleApiCall(method, url, loginData);
};

// check current user

export const check_current_user = async () => {
  const { method, url } = API_ENDPOINTS.CHECK_CURRENT_USER;
  return await handleApiCall(method, url);
}

export const login_with_mobile = async (data) => {
  const { method, url } = API_ENDPOINTS.LOGIN_WITH_OTP;
  return await handleApiCall(method, url, data);
}

export const login_with_mobile_verify = async (data) => {
  const { method, url } = API_ENDPOINTS.VERIFY_OTP_LOGIN;
  return await handleApiCall(method, url, data);
}

// Register Student API
export const registerStudentApi = async (studentData) => {
  const { method, url } = API_ENDPOINTS.STUDENT_REGISTER;
  return await handleApiCall(method, url, studentData);
};

// CONFIRM REGISTRATION

export const confirmRegistration = async (code) => {
  const { method, url } = API_ENDPOINTS.CONFIRM_REGISTER
  return await handleApiCall(method, url, code);
}

// RESEND CONFIRMATION CODE

export const resend_Confirmation_Code = async (data) => {
  const { method, url } = API_ENDPOINTS.RESEND_CONFIRMATION_CODE
  return await handleApiCall(method, url, data)
}

// Send OTP API
export const send_otp = async (otp_data) => {
  const { method, url } = API_ENDPOINTS.SEND_OTP;
  // Make the API call
  return await handleApiCall(method, url, otp_data);
};

// Verify OTP API
export const verify_otp = async (verify_otp_data) => {
  const { method, url } = API_ENDPOINTS.VERIFY_OTP_LOGIN;
  // Make the API call
  return await handleApiCall(method, url, verify_otp_data);
};

// Resend OTP API
export const resend_otp = async (mobile_number) => {

  const { method, url } = API_ENDPOINTS.RESEND_OTP_LOGIN;

  // Replace ':mobile_number' in the URL with the actual id value
  const finalUrl = url.replace(':mobile_number', mobile_number);
  // Make the API call
  return await handleApiCall(method, finalUrl, {});
};

// Get Student Grade API
export const getStudentGradeApi = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_GRADE_LIST;
  return await handleApiCall(method, url);
};

// Get Student Board API
export const getStudentBoardApi = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_BOARD_LIST;
  return await handleApiCall(method, url);
};

// forgot password API
export const forgotPasswordApi = async (email) => {
  const { method, url } = API_ENDPOINTS.FORGOT_PASSWORD;
  return await handleApiCall(method, url, email);
};

// confirm forgot password
export const confirmForgotPasswordApi = async (data) => {
  const { method, url } = API_ENDPOINTS.CONFIRM_FORGOT_PASSWORD;
  return await handleApiCall(method, url, data);
}

// reset password API
export const resetPasswordApi = async (id, resetpasswordData) => {
  const { method, url } = API_ENDPOINTS.RESET_PASSWORD;

  // Replace ':id' in the URL with the actual id value
  const finalUrl = url.replace(':id', id);

  return await handleApiCall(method, finalUrl, resetpasswordData);
};


// Get Student Profile Data API
export const get_student_profile_data_api = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_PROFILE_DATA;
  return await handleApiCall(method, url); // Pass token as payload if required
}

export const get_delete_api = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_DELETE;
  return await handleApiCall(method, url); // Pass token as payload if required
}

// export const update_student_profile_image_api_old = async (imageData) => {
//   const { method } = API_ENDPOINTS.STUDENT_PROFILE_IMAGE_UPDATE;
//   // Retrieve the auth token and authId from local storage
//   // const authToken = localStorage.getItem('authToken');
//   // if (!authToken) {
//   //   toastError('Authentication token is missing.');
//   //   setTimeout(() => (window.location.href = '/login'), 2000);
//   //   return;
//   // }
//   const authId = localStorage.getItem('authId');

//   // Construct the dynamic URL
//   const url = `/students/${authId}/profile-image`;

//   // Headers for the request
//   const headers = {
//     'Content-Type': 'application/json', // Ensure the API expects JSON
//     Authorization: `Bearer ${authToken}`,
//   };

//   // Prepare the payload
//   const payload = {
//     student_profile_img: imageData, // Ensure `imageData` is correctly formatted as required by the API
//   };

//   // Call the centralized API handler
//   return await handleApiCall(method, url, payload, headers);
// };

export const update_student_profile_image_api_old = async (formData) => {
  const url = `/students/${formData.get("authId")}/profile-image`;

  const imageFormData = new FormData();
  imageFormData.append("student_profile_img", formData.get("student_profile_img")); // Only the image

  try {
    return await handleApiCall("PUT", url, imageFormData);
  } catch (error) {
    console.error("Error in API call:", error);
    throw error;
  }
};

export const update_student_profile_image_api = async(data)=>{
   const { method, url } = API_ENDPOINTS.STUDENT_PROFILE_IMAGE_UPDATE;
   return await handleApiCall(method, url, data);
}



export const update_student_number = async (data) => {
  const { method, url } = API_ENDPOINTS.UPDATE_PHONE_NUMBER;
  return await handleApiCall(method, url, data)
}




// Student subject list
export const get_Student_subject_list_api = async (studentData) => {
  const { method, url } = API_ENDPOINTS.STUDENT_SUBJECT_LIST;
  return await handleApiCall(method, url, studentData);
};


export const get_Student_subject_syllabus_list_api = async (studentData) => {
  const { method, url } = API_ENDPOINTS.STUDENT_SUBJECT_SYLLABUS_LIST;
  return await handleApiCall(method, url, studentData);
};

export const get_stream = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_GET_STREAM
  return await handleApiCall(method, url)
}

export const get_group = async (data) => {
  const { method, url } = API_ENDPOINTS.STUDENT_GET_GROUPS
  return await handleApiCall(method, url, data)
}

export const studentLoginActivityApiFilter = async (date) => {
  const authId = localStorage.getItem("authId");
  const authToken = localStorage.getItem("authToken");

  // if (!authToken) {
  //   toastError("Authentication token is missing.");
  //   setTimeout(() => (window.location.href = "/login"), 2000);
  //   return;
  // }

  // ✅ Pass the date as a function parameter
  const formData = new FormData();
  formData.append("student_id", authId);
  formData.append("date", date); // ✅ Use passed date

  const { method, url } = API_ENDPOINTS.STUDENT_LOGIN_ACTIVITY_FILTER;
  const headers = {
    Authorization: `Bearer ${authToken}`,
  };

  return await handleApiCall(method, url, formData, headers);
};





export const studentLogoutApiold = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_LOGOUT;
  const authToken = localStorage.getItem('authToken');
  const authId = localStorage.getItem('authId');

  // if (!authToken) {
  //   toastError('Authentication token is missing.');
  //   setTimeout(() => (window.location.href = '/login'), 2000);
  //   return;
  // }
  // Create a FormData object and append the student_id
  const formData = new FormData();
  formData.append('student_id', authId);

  const headers = {
    Authorization: `Bearer ${authToken}`,
    'Content-Type': 'application/json',
  };
  try {
    const response = await handleApiCall(method, url, { token: authToken, formData }, headers); // Pass token as payload if required
    if (response.status === 201) {
      // Programmatically close the modal
      const logoutModal = document.getElementById('logoutModal');
      const modalInstance = Modal.getInstance(logoutModal);
      modalInstance?.hide();
      toastSuccess('Logout successful!');
      localStorage.removeItem('authToken');
      localStorage.removeItem('authId');
      localStorage.removeItem('subscriptionTargetDate');
      // setTimeout(() => (window.location.href = '/login'), 2000);
    } else {
      // Programmatically close the modal
      const logoutModal = document.getElementById('logoutModal');
      const modalInstance = Modal.getInstance(logoutModal);
      modalInstance?.hide();
      toastSuccess('Logout successful!');
      localStorage.removeItem('authToken');
      localStorage.removeItem('authId');
      localStorage.removeItem('subscriptionTargetDate');
      // setTimeout(() => (window.location.href = '/login'), 2000);
    }
  } catch (error) {
    console.error('Logout API error:', error);
    toastError('Something went wrong. Please try again.');
  }
};

export const country_list = async () => {
  const { method, url } = API_ENDPOINTS.COUNTRY_LIST;
  // Make the API call
  return await handleApiCall(method, url);
};

export const state_list = async (state_data) => {
  const { method, url } = API_ENDPOINTS.STATE_LIST;
  // Make the API call
  return await handleApiCall(method, url, state_data);
};

export const city_list = async (city_data) => {
  const { method, url } = API_ENDPOINTS.CITY_LIST;
  // Make the API call
  return await handleApiCall(method, url, city_data);
};


export const area_list = async (area_data) => {
  const { method, url } = API_ENDPOINTS.AREA_LIST;
  // Make the API call
  return await handleApiCall(method, url, area_data);
};

export const location = async (location_data) => {
  const { method, url } = API_ENDPOINTS.LOCATION;
  return await handleApiCall(method, url, location_data);
}

export const locality_list = async (locality_data) => {
  const { method, url } = API_ENDPOINTS.LOCALITY_LIST;
  return await handleApiCall(method, url, locality_data);
};

export const school_filter = async (filters) => {
  const { method, url } = API_ENDPOINTS.SCHOOL_FILTER;

  // Build the query string from the filters object
  const queryString = new URLSearchParams(filters).toString();

  // Final URL
  const finalUrl = `${url}?${queryString}`;

  // Make the API call
  return await handleApiCall(method, finalUrl);
};

// Get school list
export const school_list = async (data) => {

  const { method, url } = API_ENDPOINTS.SCHOOL_LIST;
  return await handleApiCall(method,url,data); // Pass token as payload if required
}

export const school_create = async (school_data) => {
  const { method, url } = API_ENDPOINTS.SCHOOL_CREATE;
  // Make the API call
  return await handleApiCall(method, url, school_data);
};

export const school_update = async (school_data) => {
  const { id } = school_data
  const { method, url } = API_ENDPOINTS.SCHOOL_UPDATE;
  const updateUrl = `${url}/${id}`;
  // Make the API call
  return await handleApiCall(method, updateUrl, school_data);
};

export const school_delete = async (schoolId) => {

  const { method, url } = API_ENDPOINTS.SCHOOL_DELETE;
  const deleteUrl = `${url}/${schoolId}`;

  return await handleApiCall(method, deleteUrl);
};
// reward point mail
export const reward_point_mail = async (mail_data) => {
  const { method, url } = API_ENDPOINTS.REWARD_POINT_MAIL;
  return await handleApiCall(method, url, mail_data);
};

export const get_rewardPoint_history = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_REWARD_HISTORY;
  return await handleApiCall(method, url, data)
}

export const updateSchoolStatusApi = async (adminData) => {
  const { method, url } = API_ENDPOINTS.UPDATE_SCHOOl_STATUS;
  const authToken = localStorage.getItem("authToken");

  const headers = {
    Authorization: `Bearer ${authToken}`,
    "Content-Type": "application/json", // Send as JSON
  };

  try {
    const response = await handleUpdateApiCall(method, url, adminData, headers);
    return response
  } catch (error) {
    console.error("Logout API error:", error);
    toastError("Something went wrong. Please try again.");
  }
};

export const LogoutApi = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_LOGOUT;

  return await handleApiCall(method, url);
};



export const superAdminLoginApi = async (loginData) => {
  const { method, url } = API_ENDPOINTS.SUPERADMIN_LOGIN;
  return await handleApiCall(method, url, loginData);
};



export const get_syllabus_superadmin = async (data) => {
  const { method, url } = API_ENDPOINTS.SUPERADMIN_SYLLABUS;
  return await handleApiCall(method, url, data);
}

// export const superAdminLogoutApi = async () => {
//   const { method, url } = API_ENDPOINTS.LOGOUT_SUPER
//   const authToken = localStorage.getItem('authToken');
//   const authId = localStorage.getItem('authId');


//   if (!authToken) {
//     toastError('Authentication token is missing.');
//     setTimeout(() => (window.location.href = '/login'), 2000);
//     return;
//   }

//   // const data = {
//   //   student_id: authId,
//   // };

//   const headers = {
//     Authorization: `Bearer ${authToken}`,
//     'Content-Type': 'application/json',  // Send as JSON
//   };

//   try {
//     const response = await handleApiCall(method, url, data, headers); // Pass data (not formData) as payload
//     if (response.data.statusCode === 201 || response.data.statusCode === 401) {
//       // Programmatically close the modal
//       const logoutModal = document.getElementById('logoutModal');
//       const modalInstance = Modal.getInstance(logoutModal);
//       modalInstance?.hide();
//       toastSuccess('Logout successful!');
//       localStorage.removeItem('authToken');
//       localStorage.removeItem('authId');
//       // Optionally redirect to login
//       setTimeout(() => (window.location.href = '/login'), 2000);
//     } 

//     else {
//       toastError('Logout failed.');
//     }
//   } catch (error) {
//     console.error('Logout API error:', error);
//     toastError('Something went wrong. Please try again.');
//   }
// };

export const superAdminLogin = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_LOGOUT;
  const authToken = localStorage.getItem('authToken');
  const authId = localStorage.getItem('authId');

  // if (!authToken) {
  //   toastError('Authentication token is missing.');
  //   setTimeout(() => (window.location.href = '/login'), 2000);
  //   return;
  // }

  // Prepare the data to send as a JSON object
  const data = {
    student_id: authId
  };

  const headers = {
    Authorization: `Bearer ${authToken}`,
    'Content-Type': 'application/json',  // Send as JSON
  };

  try {
    const response = await handleApiCall(method, url, data, headers); // Pass data (not formData) as payload
    if (response.data.statusCode === 201 || response.data.statusCode === 401) {
      // Programmatically close the modal
      const logoutModal = document.getElementById('logoutModal');
      const modalInstance = Modal.getInstance(logoutModal);
      modalInstance?.hide();
      toastSuccess('Logout successful!');
      localStorage.removeItem('authToken');
      localStorage.removeItem('authId');
      localStorage.removeItem('subscriptionTargetDate');
      // Optionally redirect to login
      setTimeout(() => (window.location.href = '/login'), 2000);
    }

    else {
      toastError('Logout failed.');
    }
  } catch (error) {
    console.error('Logout API error:', error);
    toastError('Something went wrong. Please try again.');
  }
};

// student test api
export const student_fetch_test_detail = async (data) => {

  const { method, url } = API_ENDPOINTS.STUDENT_FETCH_TEST_DETAILS;
  // Make the API call
  return await handleApiCall(method, url, data);
};

// student get question
export const student_get_question = async (data) => {

  const { method, url } = API_ENDPOINTS.STUDENT_GET_QUESTION;
  // Make the API call
  return await handleApiCall(method, url, data);
};

// get number of attempts

export const get_number_of_attempts = async (req, res) => {
  const { method, url } = API_ENDPOINTS.STUDENT_NUMBER_OF_ATTEMPTS
  return await handleApiCall(method, url)
}

// check valid test
export const check_valid_test = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_CHECK_VALID_TEST
  return await handleApiCall(method, url)
}
// save live response

export const save_live_response = async (data) => {
  const { method, url } = API_ENDPOINTS.STUDENT_SAVE_LIVE_TEST_RESPONSE;
  return await handleApiCall(method, url, data)
}

// check test response available
export const check_test_response_available = async (data) => {
  const { method, url } = API_ENDPOINTS.STUDENT_CHECK_TEST_AVAILABLE;
  return await handleApiCall(method, url, data)
}

// get student reward point
export const get_student_reward_point = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_STUDENT_REWARD_POINT;
  return await handleApiCall(method, url, data);
};

// get student performance history
export const get_student_test_performance_history = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_TEST_HISTORY;
  // Make the API call

  return await handleApiCall(method, url);
};

export const get_satudent_test_response = async (data) => {
  const { method, url } = API_ENDPOINTS.STUDENT_TEST_RESPONSE;
  return await handleApiCall(method, url, data);
}

// student test submit
export const student_test_submit = async (data) => {
  const { method, url } = API_ENDPOINTS.STUDENT_TEST_SUBMIT;
  // Make the API call
  return await handleApiCall(method, url, data);
};

export const get_student_progress_dashboard = async () => {
  const { method, url } = API_ENDPOINTS.PROGRESS_POINTS;
  return await handleApiCall(method, url)
}

export const get_student_status = async (data) => {
  const { method, url } = API_ENDPOINTS.STUDENT_STATUS;
  return await handleApiCall(method, url, data)
}

export const get_student_assesment_dashboard = async () => {
  const { method, url } = API_ENDPOINTS.ASSESMENT;
  return await handleApiCall(method, url)
}

export const get_student_time_spent_dashboard = async (data) => {
  const { method, url } = API_ENDPOINTS.TIME_SPENT;
  return await handleApiCall(method, url, data)
}
export const fetch_gov_exam_list = async () => {
  const { method, url } = API_ENDPOINTS.FETCH_GOV_EXAM_LIST;
  return await handleApiCall(method, url);
};

export const remove_government_exam = async (data) => {
  const { method, url } = API_ENDPOINTS.REMOVE_GOV_EXAM;
  return await handleApiCall(method, url,data);
};

export const create_gov_exam = async (data) => {
  const { method, url } = API_ENDPOINTS.CREATE_GOV_EXAM;
  return await handleApiCall(method, url,data);
};

export const fetch_yoga_videos = async (data) => {
  const { method, url } = API_ENDPOINTS.FETCH_YOGA_VIDOES;
  return await handleApiCall(method, url,data);
}

export const update_yoga_videos = async (data) => {
  const { method, url } = API_ENDPOINTS.UPDATE_YOGA_STATUS;
  return await handleApiCall(method, url,data);
}


export const get_questions_yoga = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_YOGA_QUESTION;
  return await handleApiCall(method, url,data);
}

export const evaluate_yoga_test = async (data) => {
  const { method, url } = API_ENDPOINTS.EVALUATE_YOGA;
  return await handleApiCall(method, url,data);
}

export const skillDevelopment_isValid = async (data) => {
  const { method, url } = API_ENDPOINTS.SKILL_DEVELOPMENT_ISVALID;
  return await handleApiCall(method, url, data)
}

export const fetch_all_question = async (data) => {
  const { method, url } = API_ENDPOINTS.SKILL_DEVELOPMENT_GETQUESTION;
  return await handleApiCall(method, url, data)
}

export const skill_development_test_evaluate = async (data) => {
  const { method, url } = API_ENDPOINTS.SKILL_DEVELOPMENT_SUBMIT_ANSWER;
  return await handleApiCall(method, url, data)
}

export const skill_development_test_response = async (data) => {
  const { method, url } = API_ENDPOINTS.SKILL_DEVELOPMEN_TEST_RESPONSE;

  return await handleApiCall(method, url, data)
}

export const skill_development_get_certificate = async (data) => {
  const { method, url } = API_ENDPOINTS.SKILL_DEVELOPMENT_VIEW_CERTIFICATE
  return await handleUpdateApiCall(method, url, data)
}

export const skill_development_update_video_progress = async (data) => {
  const { method, url } = API_ENDPOINTS.SKILL_DEVELOPMENT_UPDATE_VIDEO_PROGRESS
  return await handleUpdateApiCall(method, url, data)
}




export const fetchGraphData = async (selectedMonth, selectedYear, type = "month") => {


  const requestBody = { type, month: selectedMonth, year: selectedYear };
  const { method, url } = API_ENDPOINTS.STUDENT_DASHBOARD_GRAPH;

  try {
    const response = await handleApiCall(method, url, requestBody);
    return response;
  } catch (error) {
    console.error("Error fetching graph data:", error);
    return null;
  }
};


export const student_dashboard_progress = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_DASHBOARD_PROGRESS;

  try {
    const response = await handleApiCall(method, url, {});

    return response;
  } catch (error) {
    console.error("Error in student_dashbroad_progress:", error);
    return { success: false, data: { percentageObtained: 0 } };
  }
};

export const wellness_detail_list = async (data) => {
  const { method, url } = API_ENDPOINTS.WELLNESS_DETAIL_LIST;
  return await handleApiCall(method, url, data)
}

export const wellness_category_view = async (data) => {
  const { method, url } = API_ENDPOINTS.WELLNESS_CATEGORY_DETAIL
  return await handleApiCall(method, url, data)
}

export const fetch_history_wellness = async (data) => {
  const { method, url } = API_ENDPOINTS.HISTORY_WELLNESS;
  return await handleApiCall(method, url, data);
};


export const history_wellness_cancel_booking = async (data) => {
  const { method, url } = API_ENDPOINTS.HISTORY_WELLNESS_CANCEL_BOOKING;
  return await handleApiCall(method, url, data);
};

export const wellness_slots = async (data) => {
  const { method, url } = API_ENDPOINTS.WELLNESS_SLOT_LIST;
  return await handleApiCall(method, url, data)
}


export const student_top_ranking_list = async (data) => {
  const { method, url } = API_ENDPOINTS.TOP_STUDENT_RANKING_LIST;
  return await handleApiCall(method, url, data)
}

export const student_loginActivity_list = async (data) => {
  const { method, url } = API_ENDPOINTS.LOGIN_ACTIVITY;
  return await handleApiCall(method, url, data)
}
export const get_verify_mobile_number = async () => {
  const { method, url } = API_ENDPOINTS.GET_VERIFY_PHONE_NUMBER;
  // Make the API call
  return await handleApiCall(method, url);
};

export const verify_mobile_otp = async (data) => {
  const { method, url } = API_ENDPOINTS.VERIFY_MOBILE_NUMBER;
  return await handleApiCall(method, url, data)
}

export const get_verify_email_id = async () => {
  const { method, url } = API_ENDPOINTS.GET_VERIFY_EMAIL_ID;
  // Make the API call
  return await handleApiCall(method, url);
};

export const verify_email_otp = async (data) => {
  const { method, url } = API_ENDPOINTS.VERIFY_EMAIL_ID;
  return await handleApiCall(method, url, data)
}

// doctor on call

export const doc_list_all_doc = async (data) => {
  const { method, url } = API_ENDPOINTS.DOC_LIST;
  return await handleApiCall(method, url, data)
}

export const doctor_booking = async (data) => {
  const { method, url } = API_ENDPOINTS.BOOK_DOCTOR
  return await handleApiCall(method, url, data)
}

export const get_doctor_details = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_SINGLE_DOCTOR
  return await handleApiCall(method, url, data)
}

export const doc_get_history = async () => {
  const { method, url } = API_ENDPOINTS.GET_BOOKING_HISTORY_DOCTOR
  return await handleApiCall(method, url)
}

export const doc_get_slots_by_date = async (data) => {
  const { method, url } = API_ENDPOINTS.DOC_GET_SLOT_BY_DATE
  return await handleApiCall(method, url, data)
}

export const reject_slot = async (data) => {
  const { method, url } = API_ENDPOINTS.REJECT_SLOT_BY_STUDENT
  return await handleApiCall(method, url, data)
}

export const create_ticket_doc = async (data) => {
  const { method, url } = API_ENDPOINTS.CREATE_TICEKT
  return await handleApiCall(method, url, data)
}

export const doc_ticket_history = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_TICKET_DOC
  return await handleApiCall(method, url, data)
}
// DECLINE REASONS


export const get_decline_reasons = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_DECLINE_REASONS;
  return await handleApiCall(method, url, data)
}

// CREDIT POINT

export const show_credit_point = async () => {
  const { method, url } = API_ENDPOINTS.GET_CREDIT_POINT;
  return await handleApiCall(method, url);
}

export const get_issue_list = async () => {
  const { method, url } = API_ENDPOINTS.GET_ISSUE_LIST;
  return await handleApiCall(method, url);
}

export const create_customer_support = async (data) => {
  const { method, url } = API_ENDPOINTS.CUSTOMER_SUPPORT;
  return await handleApiCall(method, url, data);
}

export const get_customer_support = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_CUSTOMER_SUPPORT_STUDENT;
  return await handleApiCall(method, url, data);
}

export const customer_support_login = async ( data ) => {
  const { method, url } = API_ENDPOINTS.CUSTOMER_SUPPORT_LOGIN;
  return await handleApiCall(method, url, data)
}

export const get_reschedule_slot = async (data) => {
  const { method, url } = API_ENDPOINTS.RESCHEDULE_SLOT_DATA;
  return await handleApiCall(method, url, data);
}

export const get_notification_list = async (userId) => {
  const { method, url } = API_ENDPOINTS.NOTIFICATION_LIST;
  return await handleApiCall(method, url, userId);
}

export const markAsRead = async (data) => {
  const { method, url } = API_ENDPOINTS.MARK_AS_READ;
  return await handleApiCall(method, url, data)
}

export const markSingleAsRead = async (data) => {
  const { method, url } = API_ENDPOINTS.MARK_SINGLE_AS_READ;
  return await handleApiCall(method, url, data)
}

export const register_new_student = async (data) => {
  const { method, url } = API_ENDPOINTS.REGISTER_STUDENT;
  return await handleApiCall(method, url, data);
}

export const student_complete_profile = async (data) => {
  const { method, url } = API_ENDPOINTS.STUDENT_PROFILE_COMPLETE;
  return await handleApiCall(method, url, data);
}

export const user_activity_api = async (data)=>{
   const { method, url } = API_ENDPOINTS.STUDENT_USER_ACTIVITY;
  return await handleApiCall(method, url, data);
}

export const user_activity_add_api = async (data)=>{
   const { method, url } = API_ENDPOINTS.STUDENT_USER_ACTIVITY_HEARTBEAT;
  return await handleApiCall(method, url, data);
}

export const user_activity_graph_api = async (data)=>{
   const { method, url } = API_ENDPOINTS.STUDENT_USER_ACTIVITY_GRAPH;
  return await handleApiCall(method, url, data);
}

export const user_activity_month_api = async (data)=>{
   const { method, url } = API_ENDPOINTS.STUDENT_USER_ACTIVITY_MONTH;
  return await handleApiCall(method, url, data);
}

export const skillDevelopment_history = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_SKILLDEVELOPMENT_HISTORY;
  return await handleApiCall(method, url)
}


export const yoga_history = async (data) => {
  const { method, url } = API_ENDPOINTS.STUDENT_YOGA_HISTORY;
  return await handleApiCall(method, url,data)
}

export const check_yoga_test = async (data) => {
  const { method, url } = API_ENDPOINTS.STUDENT_YOGA_VALID_TEST;
  return await handleApiCall(method, url, data)
}

export const yoga_test_details = async (data) => {
  const { method, url } = API_ENDPOINTS.STUDENT_YOGA_TEST_DETAILS;
  return await handleApiCall(method, url, data)
}

export const skill_development_video_list = async (data) => {
  const { method, url } = API_ENDPOINTS.SKILL_DEVELOPMENT_VIDEO_LIST;
  return await handleApiCall(method, url,data)
}

export const skill_development_update_video_watch_status = async (data) => {
  const { method, url } = API_ENDPOINTS.SKILL_DEVELOPMENT_UPDATE_WATCH_STATUS;
  return await handleApiCall(method, url,data)
}

export const get_ai_subjects = async (data) => {
  const { method , url } = API_ENDPOINTS.AI_SUPPORT_GET_SUBJECTS;
  return await handleApiCall(method, url, data)
} 

export const transcript_text = async (data) => {
  const { method, url } = API_ENDPOINTS.TEXT_TRANSCRIPT;
  return await handleApiCall(method, url, data)
}

export const send_message = async(data) => {
  const { method, url } = API_ENDPOINTS.AI_SEND_MESSAGE;
  return await handleApiCall(method, url, data)
}


export const chat_history = async () => {
  const { method, url } = API_ENDPOINTS.AI_CHAT_HISTORY;
  return await handleApiCall(method, url )
}

export const specific_chat = async (data) => {
  const { method, url } = API_ENDPOINTS.AI_SPECIFIC_CHAT;
  return await handleApiCall(method, url, data)
}

export const specific_chat_delete = async (data) => {
  const { method, url } = API_ENDPOINTS.AI_DELETE_SPECIFIC_CHAT;
  return await handleApiCall(method, url, data)
}

export const all_chat_delete = async () => {
  const { method, url } = API_ENDPOINTS.AI_DELETE_ALL_CHAT;
  return await handleApiCall(method, url)
}

export const get_referral_share = async () => {
  const { method, url } = API_ENDPOINTS.REFERRAL_SHARE;
  return await handleApiCall(method, url)
}

export const verify_referral_code = async (data) => {
  const { method, url } = API_ENDPOINTS.REFERRAL_VERIFY;
  return await handleApiCall(method, url, data)
}

export const trail_period = async (data) => {
  const { method, url } = API_ENDPOINTS.TRAIL_PERIOD;
  return await handleApiCall(method, url, data)
}

export const test_instructions = async (data) => {
  const { method, url } = API_ENDPOINTS.TEST_INSTRUCTIONS;
  const formattedUrl = `${url}?instructionName=${data.instructionName}`
  return await handleApiCall(method, formattedUrl)
}

export const update_instructions = async (data) => {
  const { method, url } = API_ENDPOINTS.UPDATE_INSTRUCTIONS;
  return await handleApiCall(method, url, data)
}


// Live Class

export const get_meetings = async () => {
  const { method, url } = API_ENDPOINTS.GET_MEETINGS;
  return await handleApiCall(method, url)
}

export const join_meeting = async (data) => {
  const { method, url } = API_ENDPOINTS.JOIN_MEETING;
  const formattedUrl = `${url}?meetingId=${data.meetingId}`
  return await handleApiCall(method, formattedUrl)
}

export const meeting_history = async (query = {}) => {
  const { method, url } = API_ENDPOINTS.MEETING_HISTORY;
  // convert {currentPage: 1} -> ?currentPage=1
  const queryString = new URLSearchParams(query).toString();
  const finalUrl = queryString ? `${url}?${queryString}` : url;
  return await handleApiCall(method, finalUrl);
};


export const yoga_video_status = async (data) => {
  const { method, url } = API_ENDPOINTS.YOGA_VIDEO_STATUS;
  return await handleApiCall(method, url,data)
}

export const yoga_video_status_update = async (data) => {
  const { method, url } = API_ENDPOINTS.YOGA_VIDEO_STATUS_UPDATE;
  return await handleApiCall(method, url,data)
}


export const student_subscribers_list = async (data) => {
  const { method, url } = API_ENDPOINTS.STUDENT_SUBSCRIBERS_LIST
  return await handleApiCall(method, url,data)
}






export default api;