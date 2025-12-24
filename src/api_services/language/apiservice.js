import axios from 'axios';
import { LANGUAGE_ENDPOINTS } from './apiconfig';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});





const handleApiCall = async ({ method, url, data ,headers}) => {
   
    try {
      const response = await api({ method, url, data });
      return response;
    } catch (error) {
      if (error.response) {
        // You can add specific error handling for HTTP errors here
        console.error("API error response:", error.response.data);
        return error.response;
      } else if (error.request) {
        console.error("No response received:", error.request);
        return { status: "error", message: "No response from server" };
      } else {
        console.error("Error during API call:", error.message);
        return { status: "error", message: error.message };
      }
    }
  };
export const changeLanguageApi = async (languageData) => {
    
    const { method, url } = LANGUAGE_ENDPOINTS.CHANGE_LANGUAGE;
    try {
      const response = await handleApiCall({ method, url, data: languageData });
      return response?.data;
      
    } catch (error) {
      console.error("Error in changeLanguageApi:", error);
      toastError("Something went wrong. Please try again.");
      throw error;
    }
  };