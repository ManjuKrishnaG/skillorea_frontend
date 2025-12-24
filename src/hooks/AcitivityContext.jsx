import React, { createContext, useContext, useEffect, useRef } from "react";
import { useAuth } from "./AuthContext"
import axios from "axios";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
import { API_ENDPOINTS } from "../api_services/apiConfig";
import { user_activity_add_api } from "../api_services/apiService";

const ActivityContext = createContext();

export const ActivityProvider = ({ children }) => {
  const auth = useAuth();
  const user = auth?.user;
  const intervalRef = useRef(null);
  const delayTimeoutRef = useRef(null);

  useEffect(() => {
    if (!user || !user._id) return;

    delayTimeoutRef.current = setTimeout(() => {
      sendActivity(); 

      intervalRef.current = setInterval(() => {
        sendActivity();
      }, 1 * 60 * 30000)
    }, 1 * 60 * 1000); 

    const handleUnload = () => {
      sendActivity();  
      clearInterval(intervalRef.current);
      clearTimeout(delayTimeoutRef.current);
    };

    window.addEventListener("beforeunload", handleUnload);

    return () => {
      clearInterval(intervalRef.current);
      clearTimeout(delayTimeoutRef.current);
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, [user]);

const sendActivity = async () => {
  try {
    await user_activity_add_api({userId:user?._id})
  } catch (err) {
    console.error("Activity signal failed:", err);
  }
};


  return (
    <ActivityContext.Provider value={{}}>
      {children}
    </ActivityContext.Provider>
  );
};

export const useActivity = () => useContext(ActivityContext);
