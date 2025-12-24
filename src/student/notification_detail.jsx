
import React, { useEffect, useState,useRef  } from "react";
import Navbar from "../layouts/navbar.jsx";
import Sidebar from "../layouts/sidebar.jsx";
import { useAuth } from "../hooks/AuthContext.jsx";
import "../styles/dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import {getNotifications,vendor_mark_as_read, vendor_mark_single_as_read} from "../redux/student/bookingSlice.js"
import { changeLanguageAsync } from "../redux/student/languageSlice.js";
import { toastSuccess, toastError, toastWarning } from '../utils/toastUtils';
import { FaSpinner } from "react-icons/fa";


const Notification_Detail = () => {
  const [isToggled, setIsToggled] = React.useState(false);
  const [notifications, setNotifications] = useState(null);
  const [markAsRead, setMarkAsRead] = useState(false);
  const { user } = useAuth();
  const dispatch = useDispatch();
  const [trigger, setTrigger] = useState(false);
  
  // Use ref to track if we've already fetched notifications
  const hasFetchedRef = useRef(false);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  // Reset ref when trigger changes to allow refetch
  useEffect(() => {
    hasFetchedRef.current = false;
  }, [trigger]);



   useEffect(() => {
    const userId = user?._id
    console.log(userId,"userId")

      handleNotification(userId);
    
  }, [user]);

 const handleNotification = async (userId) => {
  try {
    const formData = new FormData();
    formData.append("receiverId", userId);

    // get full action response without unwrap
    const response = await dispatch(getNotifications(formData));

    if (getNotifications.fulfilled.match(response)) {
      setNotifications(response.payload?.data || []);
      
      // Automatically mark all as read after fetching
      handleMarkAsRead(); // ✅ remove user?._id here, already using it inside
    } else {
      // toastError("Failed to fetch notifications");
    }

  } catch (error) {
    console.error("Notification fetch failed:", error);
  }
};


  const handleMarkAsRead = async () => {
    if (!user) return;
    try {
       const userId = user?._id
      const formData = new FormData();
      formData.append("receiverId", userId);
      const response = await dispatch(vendor_mark_as_read(formData));
      if (vendor_mark_as_read.fulfilled.match(response)) {
        setTrigger((state) => !state);
        // toastSuccess(response.payload?.message);
      } else if (vendor_mark_as_read.rejected.match(response)) {
        toastError(response.payload?.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if(!notifications && notifications?.length <= 0) return

    const isRead = notifications?.some((read) => read.isRead === false)
    setMarkAsRead(isRead)
    console.log(isRead)
  }, [notifications])

  const handleSingleRead = async (id) => {
    if (!id) return;
    try {
      const formData = new FormData();
      formData.append("notification_id", id);
      const response = await dispatch(vendor_mark_single_as_read(formData));
      if (vendor_mark_single_as_read.fulfilled.match(response)) {
        setTrigger((state) => !state);
        // toastSuccess(response.payload?.message);
      } else if (vendor_mark_single_as_read.rejected.match(response)) {
        toastError(response.payload?.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} triggerNotification={trigger}/>

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
            <div className="d-flex justify-content-between">
              <h5 className=""><span data-translate>Notification </span></h5>
              <span>
                {/* <button 
                  className={`${markAsRead ? "fw-semibold text-primary" : "fw-semibold text-secondary"}`} 
                  style={{ backgroundColor: "white" }} 
                  disabled={!markAsRead} 
                  onClick={handleMarkAsRead}
                >
                  {markAsRead}
                  Mark all read
                </button> */}
              </span>
            </div>

            <div className="mt-2">
              <div className="card border border-0 p-3 shadow-sm">
                {notifications && notifications.length >= 0 ? (
                  notifications.map((item, index) => (
                    <div key={index}>
                      <div className="list-group-item d-flex justify-content-between align-items-start">
                        <div>
                          <span className={`badge ${item.type === "Reward" ? "bg-warning text-dark" : "bg-success"}`}>
                            {item.type === "Reward" ? "💰 Reward Redeemed!" : "📢 Notification"}
                          </span>
                          <p className={`${item.isRead ? "text-muted mt-2" : "fw-bold mt-2"}`}>
                            {item.title} 🎉
                          </p>
                          <p className="text-muted">
                            {item.message} 🚀
                          </p>
                          <span
                            // onClick={() => {
                            //   if (item.isRead) return;
                            //   handleSingleRead(item.notification_id);
                            // }}
                            className={`${item.isRead ? "badge rounded-pill text-bg-secondary px-3" : "badge rounded-pill text-bg-primary px-3"}`}
                          
                          >
                            Mark as read
                          </span>
                        </div>
                        <div className="text-muted small text-end">
                          <i className="bi bi-clock"></i>{" "}
                          {new Date(item.createdAt).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}{" "}
                          at{" "}
                          {new Date(item.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </div>
                      {index !== notifications.length - 1 && <hr />}
                    </div>
                  ))
                ) : (
                  <div>

                                                                                    <FaSpinner className="animate-spin me-2" size={16} />

                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>
        {`.badge.bg-purple {
    background-color: purple;
    color: white;
}`}
      </style>
    </div>
  );
};

// const Notification_Detail = () => {
//     const dispatch = useDispatch();
//     const [translate, setTranslate] = useState(false);
//     const [notifications, setNotifications] = useState(null);
//     const { user } = useAuth();
//     const { langCode, langName, translations } = useSelector(
//         (state) => state.language
//     );

//     useEffect(() => {
//         document.querySelectorAll('[data-translate]').forEach(el => {
//             if (!el.hasAttribute("data-original")) {
//                 el.setAttribute("data-original", el.textContent.trim());
//             }
//         });
//     }, []);

//     const textArray = Array.from(document.querySelectorAll("[data-translate]")).map(el => ({
//         original: el.getAttribute("data-original"),
//         translated: el.getAttribute("data-original")
//     }));
//     const [isToggled, setIsToggled] = React.useState(false);

//     const toggleSidebar = () => {
//         setIsToggled((prev) => !prev);
//     };


//     useEffect(() => {
//     const userId = user?._id

//       handleNotification(userId);
    
//   }, [user]);

//   const handleNotification = async (userId) => {
//     try {
//         const formData = new FormData()
//         formData.append("receiverId", userId)
//         const response = await dispatch(getNotifications(formData)).unwrap();
//         setNotifications(response?.data || []);

//     } catch (error) {
//       console.error("Notification fetch failed:", error);
//     }
//   };

//     useEffect(() => {
//         if (translations) {
//             // Delay execution slightly to let React finish rendering
//             setTimeout(() => {
//                 document.querySelectorAll("[data-translate]").forEach((element) => {
//                     const originalText = element.getAttribute("data-original") || element.innerText.trim();
//                     const translationsArray = Array.isArray(translations)
//                         ? translations
//                         : Object.values(translations || {});
//                     const translationEntry = translationsArray.find(
//                         (t) => t.original.trim().toLowerCase() === originalText.toLowerCase()
//                     );
//                     if (translationEntry) {
//                         element.innerText = translationEntry.translated;
//                     }
//                 });
//             }, 50);
//         }
//     }, [translations]);


//     // useEffect(() => {
//     //     if (textArray && textArray.length > 0) {
//     //         dispatch(changeLanguageAsync({
//     //             langCode: localStorage.getItem("langCode"),
//     //             langName: localStorage.getItem("langName"),
//     //             translationArray: textArray
//     //         }));
//     //     }
//     //     return () => clearTimeout(timer);
//     // }, [dispatch]);

//     return (
//         <div className="dashboard">
//             <Navbar toggleSidebar={toggleSidebar} />

//         <div id="wrapper" className={isToggled ? "toggled" : ""}>
//   <Sidebar isToggled={isToggled} />
//   <div id="page-content-wrapper">
//     <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
//       <h5 className="my-3">
//         <span data-translate>Notification</span>
//       </h5>

//       <div className="mt-2">
//         <div className="card border-0 p-3 shadow-sm">
//           <div className="list-group-item p-0">
//             <div className="card border-0 p-3">
//               {notifications && notifications.length > 0 ? (
//                 notifications.map((notification, index) => (
//                   <div key={index}>
//                     <div className="list-group-item d-flex flex-column flex-md-row justify-content-between align-items-start">
//                       <div>
//                         <span className={`badge ${notification.badgeColor || 'bg-success'} mb-2`}>
//                           📢 <span data-translate>{notification.badgeText || 'Notification'}</span>
//                         </span>
//                         <p className="fw-bold mt-1 mb-1">
//                           <span data-translate>{notification.title}</span> 💰
//                         </p>
//                         <p className="text-muted mb-2">
//                           <span data-translate>{notification.message}</span> 🚀
//                         </p>
//                       </div>
//                       <div className="text-muted small text-md-end">
//                         <i className="bi bi-clock"></i>{" "}
//                         {notification.date || '06'}{" "}
//                         <span data-translate>{notification.month || 'Feb'}</span>{" "}
//                         {notification.year || '2025'} at {notification.time || '10:30 AM'}
//                       </div>
//                     </div>
//                     <hr />
//                   </div>
//                 ))
//               ) : (
//                 <div
//                   className="d-flex justify-content-center align-items-center"
//                 //   style={{ minHeight: "200px" }}
//                 >
//                   <p className="text-center text-muted m-0" data-translate>
//                     No notifications found.
//                   </p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   </div>
// </div>

//             <style>
//                 {`.badge.bg-purple {
//     background-color: purple;
//     color: white;
// }
// `}
//             </style>
//         </div>
//     );

// };
export default Notification_Detail;	