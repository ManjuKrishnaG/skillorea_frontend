import { useEffect } from "react";

const LogoutHandler = ({ logoutFunction }) => {
  useEffect(() => {
    // Generate a unique tab ID if one doesn't exist
    if (!sessionStorage.getItem('tabId')) {
      sessionStorage.setItem('tabId', Math.random().toString(36).substring(2, 12));
    }
    
    const tabId = sessionStorage.getItem('tabId');
    
    // Set up periodic ping to indicate this tab is alive
    const updateTabTimestamp = () => {
      // Store the timestamp in localStorage (shared across tabs)
      localStorage.setItem(`tab_${tabId}_timestamp`, Date.now().toString());
    };
    
    // Check for tab alive status on page load
    const checkTabAlive = () => {
      const lastTabIds = Object.keys(localStorage)
        .filter(key => key.startsWith('tab_') && key.endsWith('_timestamp'));
      
      // If this is a new session (we don't find our tab ID in localStorage)
      // but we are logged in, it means the tab was closed and reopened
      const isLoggedIn = localStorage.getItem('token') || sessionStorage.getItem('token');
      const wasTabClosed = !localStorage.getItem(`tab_${tabId}_timestamp`) && isLoggedIn;
      
      if (wasTabClosed) {
        // The tab was closed and reopened, not just reloaded
        logoutFunction();
      }
    };
    
    // Register this tab as active
    updateTabTimestamp();
    
    // Check on first load
    checkTabAlive();
    
    // Set up regular pings to keep the tab marked as active
    const pingInterval = setInterval(updateTabTimestamp, 1000);
    
    // Handle tab/browser closure - when tab closes, sessionStorage is cleared
    window.addEventListener('beforeunload', () => {
      // Remove this tab's timestamp when the tab is closed
      localStorage.removeItem(`tab_${tabId}_timestamp`);
    });
    
    // Clean up on unmount
    return () => {
      clearInterval(pingInterval);
      localStorage.removeItem(`tab_${tabId}_timestamp`);
    };
  }, [logoutFunction]);
  
  // This component doesn't render anything
  return null;
};

export default LogoutHandler;