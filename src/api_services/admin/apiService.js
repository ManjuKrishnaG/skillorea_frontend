import axios from "axios";
import { ADMIN_ENDPOINTS } from "./apiConfig";
// Toaster 
import { toastSuccess, toastError } from "../../utils/toastUtils";

// Fetch the API base URL from the .env file
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

const isAuthRequest = (url) => {
  return url.includes("/login") || url.includes("/register")
};


const handleApiCall = async (method, url, data = null, headers = {}) => {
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



export const admin_list = async (page, limit,search ) => {
  const { method, url } = ADMIN_ENDPOINTS.READ_ADMIN;
  return await handleApiCall(method, `${url}?page=${page}&limit=${limit}&search=${search}`);
};

export const get_admin_data_api = async () => {
  
  const { method, url } = ADMIN_ENDPOINTS.READ_SINGLE_ADMIN;
  return await handleApiCall(method, url); // Pass token as payload if required
};

// export const registerAdminApi = async (adminData) => {
//   const authToken = localStorage.getItem('authToken');
//   if (!authToken) {
//     // toastError('Authentication token is missing.');
//     setTimeout(() => (window.location.href = '/login'), 2000);
//     return;
//   }
//   const headers = {
//     Authorization: `Bearer ${authToken}`,
//     'Content-Type': 'application/json',
//   };
//   const { method, url } = ADMIN_ENDPOINTS.REGISTER_ADMIN;
//   return await handleApiCall(method, url,adminData,{ token: authToken }, headers);
// };

export const registerAdminApi = async (adminData) => {
  const { method, url } = ADMIN_ENDPOINTS.REGISTER_ADMIN;
 
  try {
    const response = await handleApiCall(method, url, adminData); // Pass data (not formData) as payload
    
    if (response.data.statusCode === 201 ){
      toastSuccess(response?.data?.message ?? "  registration successfullS");
      setTimeout(() => (window.location.href = "/superadmin/admin-management"), 2000);

    }else if(response.data.statusCode === 401) {
      toastError(response.data.message || "Error in registration")
    } else {
      toastError("Registration failed.");
    }
  } catch (error) {
    toastError("Something went wrong. Please try again.");
  }
};

export const admin_delete = async (id) => {
  
  const { method, url } = ADMIN_ENDPOINTS.REMOVE_ADMIN;
  // Replace ':id' in the URL with the actual id value
  const finalUrl = url.replace(":id", id);
  return await handleApiCall(method, finalUrl);
};


export const updateAdminApi = async (adminData) => {
  const { method, url } = ADMIN_ENDPOINTS.UPDATE_ADMIN;
 
  try {
    const response = await handleApiCall(method, url, adminData);
         return response
  } catch (error) {
    toastError("Something went wrong. Please try again.");
  }
};



export const updateAdminStatusApi = async (adminData) => {
  const { method, url } = ADMIN_ENDPOINTS.UPDATE_ADMIN_STATUS;
 

  try {
    const response = await handleApiCall(method, url, adminData);
    return response
   
  } catch (error) {
    toastError("Something went wrong. Please try again.");
  }
};
