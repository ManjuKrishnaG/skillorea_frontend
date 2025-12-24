import { useEffect } from "react";
import { toastMalpractice } from "../../utils/toastUtils";

let violationCount = 0;
let warningShown = false;
let lastViolationTime = 0;
const VIOLATION_COOLDOWN = 2000; // 2 seconds cooldown between violations

const preventAllKeyShortcuts = (e) => {
  // Block Ctrl, Alt, Meta combinations
  if (e.ctrlKey || e.metaKey || e.altKey) {
    e.preventDefault();
    e.stopPropagation();
  }

  // Specifically block Ctrl+Shift+C
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "c") {
    e.preventDefault();
    e.stopPropagation();
  }

  // Attempt to block PrintScreen key
  if (e.key === "PrintScreen") {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(" ").catch(() => {});
  }
};


const disableRightClick = (e) => {
  e.preventDefault();
};

const useKioskRestrictions = ({ restrictions, completed, handleSubmitTest }) => {
  useEffect(() => {
    if (!restrictions || completed) return;

    const requestFullscreen = () => {
      const el = document.documentElement;
      if (el.requestFullscreen) el.requestFullscreen();
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
      else if (el.msRequestFullscreen) el.msRequestFullscreen();
    };

    const handleViolation = () => {
      const now = Date.now();
      if (now - lastViolationTime < VIOLATION_COOLDOWN) return;
      lastViolationTime = now;

      violationCount++;

      if (!warningShown) {
        toastMalpractice("Don't switch screen or minimize! Continuous activity will auto-submit your test.");
        warningShown = true;
      }

      if (violationCount > 3) {
        toastMalpractice("You violated too many times. Submitting test...");
        handleSubmitTest({ timeout: false , malpractice : true });
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) handleViolation();
    };

    const handleResize = () => {
      if (
        window.innerWidth < window.screen.width / 2 ||
        window.innerHeight < window.screen.height / 2
      ) {
        handleViolation();
      }
    };

    const handleBlur = () => {
      handleViolation();
    };

    const keepFullscreen = () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    };

    requestFullscreen();

    // Apply listeners
    window.addEventListener("keydown", preventAllKeyShortcuts, true);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("fullscreenchange", keepFullscreen);
    document.addEventListener("contextmenu", disableRightClick); // Disable right-click

    return () => {
      window.removeEventListener("keydown", preventAllKeyShortcuts, true);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("fullscreenchange", keepFullscreen);
      document.removeEventListener("contextmenu", disableRightClick);
    };
  }, [restrictions, completed]);
};

export default useKioskRestrictions;
