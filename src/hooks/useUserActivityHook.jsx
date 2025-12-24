import { useState, useEffect, useRef } from "react";
import { LogoutApi } from "../api_services/apiService";

const useUserActivity = (inactivityTimeout = 2 * 60 * 60 * 1000, logoutTimeout = 60 * 1000) => {
  const [isActive, setIsActive] = useState(true);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const inactivityTimer = useRef(null);
  const logoutTimer = useRef(null);

  const resetTimer = () => {
    setIsActive(true);
    setShowActivityModal(false);
    setCountdown(60);

    if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
    if (logoutTimer.current) clearInterval(logoutTimer.current); // Fix: Clear interval properly

    inactivityTimer.current = setTimeout(() => {
      setIsActive(false);
      setShowActivityModal(true);
      startLogoutTimer();
    }, inactivityTimeout);
  };

  const startLogoutTimer = () => {
    let timeLeft = 60;
    setCountdown(timeLeft);

    logoutTimer.current = setInterval(() => {
      setCountdown((prevTime) => {
        if (prevTime === 1) {
          clearInterval(logoutTimer.current);
          (async () => {
            await LogoutApi();
            window.location.reload();
          })();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    const activityEvents = ["mousemove", "keydown", "mousedown", "scroll"];
    activityEvents.forEach((event) => window.addEventListener(event, resetTimer));

    resetTimer();

    return () => {
      activityEvents.forEach((event) => window.removeEventListener(event, resetTimer));
      if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
      if (logoutTimer.current) clearInterval(logoutTimer.current); // Fix: Ensure cleanup
    };
  }, []);

  return { isActive, showActivityModal, countdown, closeActivityModal: resetTimer };
};

export default useUserActivity;
