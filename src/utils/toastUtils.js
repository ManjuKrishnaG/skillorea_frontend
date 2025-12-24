import { toast } from 'react-toastify';

// Reusable toast success function
export const toastSuccess = (message) => {
  toast.success(message, {
    position: "top-center", // ✅ Use string directly
    autoClose: 2000,
  });
};

// Reusable toast error function
export const toastError = (message) => {
  toast.error(message, {
    position: "top-center", // ✅ Use string directly
    autoClose: 2000,
  });
};

export const toastWarning = (message) => {
  toast.warn(message, {
    position: "top-center", // ✅ Use string directly
    autoClose: 2000,
  });
};

export const toastMalpractice = (message) => {
  toast.warn(message, {
    position: "top-center", // ✅ Use string directly
    autoClose: 5000,
  });
};