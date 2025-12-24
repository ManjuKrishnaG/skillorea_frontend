import React, { useEffect, useState, useRef } from "react";
import "../styles/dashboard.css";
import "../styles/script.jsx";
import {
  get_number_of_attempts,
  LogoutApi,
} from "../api_services/apiService.js";
import Bell_Icon from "../assets/images/icons/alarm-bell.png";
import { useDispatch, useSelector } from "react-redux";
import { useTrigger } from "../hooks/triggerHook.jsx";
import { Link, useLocation } from "react-router-dom";
import { changeLanguageAsync } from "../redux/student/languageSlice.js";
import { useAuth } from "../hooks/AuthContext.jsx";
import { toastError, toastSuccess } from "../utils/toastUtils.js";
import { getNotifications } from "../redux/student/bookingSlice.js";
import { Button, Modal } from "react-bootstrap";
import StudentProfileUpdateModal from "../hooks/studentProfileUpdateModel.jsx";
import { useUserActivityContext } from "../hooks/userActivityContext.jsx";
import CoinJar from "./jar-coin.jsx";
import { get_student_reward } from "../redux/student/testSlice.js";
import { useTranslation } from "react-i18next";
import { sweetSuccess } from "../utils/sweetAlert.js";
import Swal from "sweetalert2";
import { CiMenuFries } from "react-icons/ci";
import TotalUserBadge from "./total_users.jsx";
const Rea_Navbar = ({ toggleSidebar }) => {
  const { i18n } = useTranslation();
  const isContentReady = useSelector(
    (state) => state.student_dashboard.isContentReady
  );
  const isSkillDone = useSelector((state) => state.skills.isListDone);
  const { user, fetchUser } = useAuth();

  const [language, setLanguage] = useState("");
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  const { showActivityModal, countdown, closeActivityModal } =
    useUserActivityContext();

  const location = useLocation();
  const dispatch = useDispatch();
  const [searchText, setSearchText] = useState("");
  const [userinfo, setUserInfo] = useState(null);
  const { isTranslationDone } = useSelector((state) => state.language);
  const [notifications, setNotifications] = useState(null);
  const [rewardPoint, setRewardPoint] = useState("000");
  const handleLanguageChange = async (event) => {
    const elements = document.querySelectorAll("[data-translate]");
    const arr = Array.from(elements).map((el) => ({
      original: el.getAttribute("data-original") || el.textContent.trim(),
      translated: el.getAttribute("data-original") || el.textContent.trim(),
    }));

    const langCode = event.target.getAttribute("data-value");
    const langName = event.target.innerText;
    if (langCode) {
      await dispatch(
        changeLanguageAsync({ langCode, langName, translationArray: arr })
      );
      console.log(langCode);
      i18n.changeLanguage(langCode);
      fetchUser();
    }
  };
  useEffect(() => {
    // Profile image sync
    if (user?.student_profile_img) {
      const profileUrl = user.student_profile_img;
      const storedProfileUrl = localStorage.getItem("profile_url");

      if (profileUrl !== storedProfileUrl) {
        localStorage.setItem("profile_url", profileUrl);
      }
    }

    if (user?.name) {
      const userName = user.name;
      const storedName = localStorage.getItem("username");

      if (userName !== storedName) {
        localStorage.setItem("username", userName);
      }
    }

    // Reward points sync (skip if rewardPoint is 0 or falsy)
  }, [user, rewardPoint]);

  useEffect(() => {
    const userId = user?._id;

    handleNotification(userId);
  }, [user]);

  const handleNotification = async (userId) => {
    try {
      const formData = new FormData();
      formData.append("receiverId", userId);
      const response = await dispatch(getNotifications(formData));
      console.log("response", response);
      setNotifications(response?.payload?.data || []);
      setUnreadNotifications(response?.payload?.unreadCount || 0);
    } catch (error) {
      // console.error("Notification fetch failed:", error);
      setNotifications([]);
      setUnreadNotifications(0);
    }
  };

  useEffect(() => {
    if (!user?.langCode || !user?.langName) {
      return;
    }
    if (location.pathname === "/toppers-list" && !isContentReady) return;
    if (location.pathname === "/skills/self_learn" && !isSkillDone) return;
    const handleTranslation = async () => {
      const elements = document.querySelectorAll("[data-translate]");
      const arr = Array.from(elements).map((el) => ({
        original: el.getAttribute("data-original") || el.textContent.trim(),
        translated: el.getAttribute("data-original") || el.textContent.trim(),
      }));

      if (arr.length > 0) {
        try {
          await dispatch(
            changeLanguageAsync({
              langCode: user.langCode,
              langName: user.langName,
              translationArray: arr,
            })
          ).unwrap();
          i18n.changeLanguage(user.langCode);
        } catch (error) {
          console.error("Translation failed:", error);
        }
      }
    };

    const timer = setTimeout(handleTranslation, 100);
    return () => clearTimeout(timer);
  }, [dispatch, isContentReady, location.pathname, isSkillDone, user]);

  const [studentName, setStudentName] = useState("--");
  const [highestScore, setHighestScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState({
    days: 90,
    hours: 0,
    minutes: 0,
  });
  const [loading, setLoading] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const handleLogout = async () => {
    setIsClicked(true);

    try {
      // Call the logout API
      await LogoutApi();
      Swal.close();
      // Show success toast notification and redirect only after it closes
      sweetSuccess("Logout Success", "Student Logged out successfully!");

      // Use setTimeout to delay the redirect
      setTimeout(() => {
        window.location.href = "/login";
        setIsClicked(false);
      }, 2000); // 2 seconds delay
      // Optionally, handle any post-logout actions, such as redirecting the user
    } catch (error) {
      setIsClicked(false);

      console.error("Logout failed:", error);
      // Optionally, show an error message or handle failure
    }
  };

  const { triggerFunction } = useTrigger();
  // get student reward point

  const formatPoints = (points) => {
    if (points >= 1000) {
      return (points / 1000).toFixed(1).replace(/\.0$/, "") + "k";
    }
    return points.toString();
  };
  useEffect(() => {
    const get_student_reward_point_list = async () => {
      setLoading(true);
      try {
        const response = await dispatch(get_student_reward());

        if (response?.payload?.statusCode === 201) {
          const rewardPoints = response.payload.rewardPoints;

          const storedPoints = localStorage.getItem("total_reward_point");

          // Compare new value with local storage and update only if changed
          if (
            storedPoints === null ||
            parseInt(storedPoints) !== rewardPoints
          ) {
            setRewardPoint(rewardPoints);
            localStorage.setItem("total_reward_point", rewardPoints);
          } else {
            // If value hasn't changed, still set state from localStorage
            setRewardPoint(parseInt(storedPoints));
          }
        } else {
          console.error("Failed to fetch test details:", response);
        }
      } catch (error) {
        console.error("Error fetching test details:", error);
      }
      setLoading(false);
    };

    get_student_reward_point_list();
  }, [dispatch, triggerFunction]);

  useEffect(() => {
    const savedHighestScore = localStorage.getItem("highestScore");
    setHighestScore(savedHighestScore ? parseInt(savedHighestScore) : 0);
  }, []);

  useEffect(() => {
    document.querySelectorAll("[data-translate]").forEach((el) => {
      if (!el.hasAttribute("data-original")) {
        el.setAttribute("data-original", el.textContent.trim());
      }
    });
  }, []);

  //   // Retrieve student name from local storage
  //   const name = user.name
  //   if (name) {
  //     setStudentName(name);
  //   }

  //   // Retrieve or set the target date
  //   const savedTargetDate = localStorage.getItem("subscriptionTargetDate");
  //   let targetDate;

  //   if (savedTargetDate) {
  //     // Use the stored target date
  //     targetDate = new Date(savedTargetDate);
  //   } else {
  //     // Calculate a new target date and store it
  //     targetDate = new Date();
  //     targetDate.setDate(targetDate.getDate() + 90); // 7 days from now
  //     localStorage.setItem("subscriptionTargetDate", targetDate.toISOString());
  //   }

  //   const updateTimeLeft = () => {
  //     const now = new Date();
  //     const difference = targetDate - now;

  //     if (difference <= 0) {
  //       clearInterval(interval);
  //       setTimeLeft({ days: 0, hours: 0, minutes: 0 });
  //       return;
  //     }

  //     const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  //     const hours = Math.floor(
  //       (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  //     );
  //     const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

  //     setTimeLeft({ days, hours, minutes });
  //   };

  //   const interval = setInterval(updateTimeLeft, 1000); // Update every second

  //   updateTimeLeft(); // Initial call to set the time immediately

  //   return () => clearInterval(interval); // Cleanup on component unmount
  // }, []);

  const [showModal, setShowModal] = useState(false);

  const handleOpen = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  const renderNotifications = () => {
    if (!Array.isArray(notifications) || notifications.length === 0) {
      return (
        <div className="activity">
          <div>
            <p className="mb-0 small text-muted">No notifications found</p>
          </div>
        </div>
      );
    }

    return notifications
      .slice(0, 2)
      .map((item, index) => {
        if (!item) return null;

        return (
          <div
            className="activity"
            key={`notification-${index}-${item.id || index}`}
          >
            <img
              src={
                item.type === "Reward"
                  ? "https://t3.ftcdn.net/jpg/06/53/00/84/360_F_653008408_QbpRQ4XMfECfM1tdiu0GT9BaEdURfQwR.jpg"
                  : "https://t3.ftcdn.net/jpg/07/29/93/00/360_F_729930053_IJD90HX9BLTipEtYCp5MRbqWRMvcfGHF.jpg"
              }
              alt="Notification"
              className="img-fluid"
              onError={(e) => {
                e.target.src =
                  "https://cdn-icons-png.flaticon.com/512/5610/5610944.png";
              }}
            />
            <div>
              <p className="mb-0 small">
                <span data-translate>{item.title || "Notification"}</span> 💰
              </p>
            </div>
            <span className={item.isRead ? "success" : "failed"}>
              <span data-translate>{item.isRead ? "Read" : "New"}</span>
            </span>
          </div>
        );
      })
      .filter(Boolean); // Remove null entries
  };
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1000);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1000);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <>
      {user && user.isProfileCompleted === false && (
        <StudentProfileUpdateModal />
      )}

      <nav className="navbar navbar-expand-lg  p-0">
        <div className="container-fluid p-0">
          <div className="navbar-header fixed-brand img-bg">
            <div className="navbar-header fixed-brand">
              <a className="navbar-brand p-0" href="#">
                <img
                  src={
                    isMobile
                      ? "/images/logo/new_logo_white.svg"
                      : "/images/logo/new_logo.png"
                  }
                  alt="Logo"
                  className="img-fluid logo-res"
                />
              </a>
            </div>
            <ul className="navbar-nav mx-xl-5 mx-lg-1 mb-2 mb-lg-0 d-block d-lg-none d-flex justify-content-between w-100 res-navbar">
              <span className="navbar-text d-flex justify-content-end align-items-center py-0">
                {/* <input type="search" name="" id="" className='search-input' /> */}

                {/* <span className="reward-points bg-light px-3 py-2 ms-2 rounded-2 button-gradient">
                             <span className="small">
                               <span data-translate>Free Trial</span>{" "}
                               <span className="fs-6 fw-semibold mx-1">
                                 {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m
                               </span>{" "}
                               <span data-translate>Left</span>
                             </span>
                           </span> */}
                {/* <span className="reward-point ms-3 px-3 py-2 rounded-2">
                             <i
                               className="fa-solid fa-coins fs-6 me-1 text-warning"
                               style={{ backgroundColor: "transparent" }}
                             ></i>
                             <span className="small fw-semibold">
                               <span data-translate>Reward Points</span>: 0000
                             </span>
                           </span> */}
                <button
                  className="d-flex align-items-center dropdown-css"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <div
                    style={{
                      position: "relative",
                      display: "inline-block",
                    }}
                  >
                    <img
                      src={Bell_Icon}
                      alt="Notifications"
                      className="img-fluid"
                      style={{
                        width: "30px",
                        cursor: "pointer",
                        backgroundColor: "#fff",
                        borderRadius: "50%",
                        padding: "5px",
                      }}
                    />
                    <span
                      className={`position-absolute top-0 start-100 translate-middle badge rounded-pill 
                     ${unreadNotifications > 0 ? "bg-warning" : "bg-secondary"}
                   `}
                      style={{ fontSize: "0.65rem" }}
                    >
                      {unreadNotifications}
                    </span>
                  </div>
                </button>

                {/* <span className="icon-nav">
                               <i className=""></i>{" "}
                             </span> */}
                {/* <div class="dropdown">
                               <a
                                 data-mdb-dropdown-init
                                 class="dropdown-toggle"
                                 href="#"
                                 id="Dropdown"
                                 role="button"
                                 data-mdb-toggle="dropdown"
                                 aria-expanded="false"
                               >
                                 {user?.langName}
                               </a>
                               <ul
                                 class="dropdown-menu language-menu scrollable-section"
                                 aria-labelledby="Dropdown"
                                 onClick={handleLanguageChange}
                               >
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="En"
                                 >
                                   English{" "}
                                   {user?.langCode === "en" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Ta"
                                 >
                                   தமிழ் (Tamil){" "}
                                   {user?.langCode === "ta" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Hi"
                                 >
                                   हिंदी (Hindi){" "}
                                   {user?.langCode === "hi" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Sa"
                                 >
                                   संस्कृत (Sanskrit){" "}
                                   {user?.langCode === "sa" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="As"
                                 >
                                   অসমীয়া (Assamese){" "}
                                   {user?.langCode === "as" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Ba"
                                 >
                                   বাংলা (Bangla){" "}
                                   {user?.langCode === "bn" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                \
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Do"
                                 >
                                   डोगरी (Dogri){" "}
                                   {user?.langCode === "doi" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Gu"
                                 >
                                   ગુજરાતી (Gujarati){" "}
                                   {user?.langCode === "gu" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Kan"
                                 >
                                   ಕನ್ನಡ (Kannada){" "}
                                   {user?.langCode === "kn" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Ko"
                                 >
                                   कोंकणी (Konkani){" "}
                                   {user?.langCode === "kok" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Mai"
                                 >
                                   मैथिली (Maithili){" "}
                                   {user?.langCode === "mai" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Mal"
                                 >
                                   മലയാളം (Malayalam){" "}
                                   {user?.langCode === "ml" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                               
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Mar"
                                 >
                                   मराठी (Marathi){" "}
                                   {user?.langCode === "mr" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Ne"
                                 >
                                   नेपाली (Nepali){" "}
                                   {user?.langCode === "ne" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Or"
                                 >
                                   ଓଡ଼ିଆ (Oriya){" "}
                                   {user?.langCode === "or" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Pu"
                                 >
                                   ਪੰਜਾਬੀ (Punjabi){" "}
                                   {user?.langCode === "pa" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Te"
                                 >
                                   తెలుగు (Telugu){" "}
                                   {user?.langCode === "te" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Sa"
                                 >
                                   संताली (Santali){" "}
                                   {user?.langCode === "sat" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Si"
                                 >
                                   सिन्धी (Sindhi){" "}
                                   {user?.langCode === "sd" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                                 <li
                                   class="dropdown-item px-2 py-2"
                                   style={{ fontSize: "13px" }}
                                   data-value="Ur"
                                 >
                                   اردو (Urdu){" "}
                                   {user?.langCode === "ur" && (
                                     <span className="badge bg-primary">Default</span>
                                   )}
                                 </li>
                               </ul>
                             </div> */}
                <div class="dropdown">
                  <a
                    data-mdb-dropdown-init
                    class="dropdown-toggle"
                    href="#"
                    id="Dropdown"
                    role="button"
                    data-mdb-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <img
                      // src="https://plus.unsplash.com/premium_photo-1682089899960-9bfd7d4f05b2?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                      src={
                        localStorage.getItem("profile_pic_url") ||
                        "https://www.shutterstock.com/image-photo/head-shot-portrait-smiling-pretty-600nw-2188811619.jpg"
                      }
                      alt="Profile"
                      className="img-fluid profile-logo me-2"
                      style={{ border: "5px solid #fff" }}
                      onError={(e) => {
                        e.target.src = "/images/logos/new_logo.png";
                      }}
                    />
                  </a>
                  <ul
                    class="dropdown-menu language-menu  py-0 px-2"
                    style={{ zIndex: "100000000" }}
                    aria-labelledby="Dropdown"
                  >
                    <li>
                      <a
                        className="dropdown-item py-2 fs-6 text-start small"
                        href="/student/profile"
                      >
                        <span data-translate>My Profile</span>
                      </a>
                    </li>
                    <li>
                      <a
                        className="dropdown-item py-2 fs-6 text-start"
                        href="/login-activity"
                      >
                        <span data-translate>Login Activity</span>
                      </a>
                    </li>
                    <li>
                      <a
                        className="dropdown-item py-2 fs-6 text-start"
                        href="/reward-points"
                      >
                        <span data-translate>Reward Points</span>
                      </a>
                    </li>
                    {/* <li>
                                   <a
                                     className="dropdown-item py-2 fs-6 text-start"
                                     href="/my-subscription"
                                   >
                                     <span data-translate>My Subscription</span>
                                   </a>
                                 </li> */}
                    <li>
                      <a
                        className="dropdown-item py-2 fs-6 text-start"
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#logoutModal"
                        style={{ cursor: "pointer" }}
                      >
                        <span data-translate>Logout</span>
                      </a>
                    </li>
                  </ul>
                </div>
                {/* <div className="me-4 over-border d-block d-lg-none"> */}
                <div className="me-4 d-block d-lg-none">
                  <button
                    type="button"
                    style={{ border: "none" }}
                    className="navbar-toggle collapsed d-block d-lg-none"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#offcanvasNavbar"
                    aria-controls="offcanvasNavbar"
                  >
                    <CiMenuFries style={{ fontSize: "25px", color: "#fff" }} />
                  </button>
                </div>
              </span>
            </ul>
          </div>

          {/* <span className="ms-3 fw-semibold small"> */}
          {/* <span data-translate>Hello!</span>{" "}
            {localStorage.getItem("username")}
            <span
              className="fw-semibold fs-5"
              style={{ color: "#170645;" }}
            ></span> */}
          {/* <img src={Wave_Hand} alt="" className="ms-1 mb-2" style={{width:'25px'}}/> */}
          {/* <i
              className="fa-solid fa-hand ms-1 text-warning fs-5"
              style={{ backgroundColor: "transparent" }}
            ></i> */}
          {/* </span> */}

          <div
            className="collapse navbar-collapse d-flex justify-content-end  d-none d-lg-block res-coinbar"
            id="navbarText"
          >
            <ul className="navbar-nav mx-xl-5 mx-lg-1 mb-2 mb-lg-0">
              <span className="navbar-text d-flex align-items-center py-0">
                {/* <input type="search" name="" id="" className='search-input' /> */}
                {/* 
                                <span className="reward-points bg-light px-xl-3 px-lg-1 py-xl-2 py-lg-1 ms-2 rounded-2 button-gradient">
                                    <span className="small">
                                        Free Trial{" "}
                                        <span className="fs-6 fw-semibold mx-1">
                                            {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m
                                        </span>{" "}
                                        Left
                                    </span>
                                </span> */}
                {/* <span className="reward-point ms-3 px-xl-3 px-lg-1 py-xl-2 py-lg-1 rounded-2">
                                    <i className="fa-solid fa-coins fs-6 me-1 text-warning" style={{ backgroundColor: 'transparent' }}></i>
                                    <span className='small fw-semibold'>Reward Points: 0000</span>
                                </span> */}
                {/* <Link to="/reward-points" style={{ textDecoration: "none" }} className="px-0">
                  <span className="reward-point  px-xl-3 px-lg-1 py-xl-2 py-lg-1 rounded-2">
                    <i
                      className="fa-solid fa-coins fs-6 me-1 text-warning"
                      style={{ backgroundColor: "transparent" }}
                    ></i>

                    <span className="fw-semibold">
                     <span data-translate> Reward Points:{" "}</span>
                      <span className="fw-medium">
                        {" "}
                        {rewardPoint?.toString().padStart(3, "0")}
                      </span>
                    </span>
                  </span>
                </Link> */}
                {/* <Link
                  to="/reward-points"
                  style={{ textDecoration: "none" }}
                  className="px-0"
                >
                  
                  <span
                    onClick={() => setShowModal(true)}
                    className="reward-point  px-xl-3 px-lg-1 py-xl-2 py-lg-1 rounded-2"
                  >
                      <i
                        className="fa-solid fa-coins fs-6 me-1 text-warning"
                        style={{ backgroundColor: "transparent" }}
                    ></i>

                    <span className="fw-semibold">
                      <span data-translate> Reward Points: </span>
                      <span className="fw-medium">
                        {" "}
                        {rewardPoint?.toString().padStart(3, "0")}
                      </span>
                    </span>
                  </span>
                </Link>{" "} */}
                {/* <Link
                  to="/reward-points"
                  style={{ textDecoration: "none" }}
                  className="px-0 py-0"
                >
                  <span
                    onClick={() => setShowModal(true)}
                    className="reward-point px-xl-3 px-lg-1 py-xl-2 py-lg-1 rounded-2 d-inline-flex align-items-center gap-2"
                  >
                    <div
                      style={{
                        width: "60px",
                        height: "60px",
                      }}
                    >
                      <div>
                        <NaturalCoinJar />
                      </div>
                    </div>

                    <span className="fw-semibold">
                      <span data-translate>Reward Points:</span>
                      <span className="fw-medium">
                        {" "}
                        {rewardPoint?.toString().padStart(3, "0")}
                      </span>
                    </span>
                  </span>
                </Link> */}
                <TotalUserBadge />
                <CoinJar coinCount={500} />{" "}
                <Link
                  to="/reward-points"
                  style={{ textDecoration: "none" }}
                  className="px-0"
                >
                  <span
                    // onClick={() => setShowModal(true)}
                    className="reward-point px-xl-3 px-lg-1 py-xl-1 py-lg-1 mb-0 rounded-end-2 d-inline-flex align-items-center gap-2"
                  >
                    <span className="fw-semibold text-dark  ">
                      {/* <span data-translate>Reward Points:</span> */}
                      <span className="fw-bold">
                        {formatPoints(
                          parseInt(
                            localStorage.getItem("total_reward_point") || "0",
                            10
                          )
                        )}
                      </span>
                    </span>
                  </span>
                </Link>
                <Modal
                  show={showModal}
                  onHide={() => setShowModal(false)}
                  centered
                  size="lg"
                >
                  <Modal.Body className="px-4 py-4">
                    <div className="text-center mb-3">
                      <img
                        src="/images/logo/new_logo.png"
                        alt="Skillorea Logo"
                        height="40"
                      />
                    </div>
                    <h5 className="text-center fw-bold mb-2">
                      REWARD POINT CALCULATIONS
                    </h5>
                    <p className="text-center text-muted small">
                      Here's how you earn points with Skillorea. These points
                      reward your learning and effort.
                    </p>

                    <div className="pt-3">
                      {[
                        {
                          title: "Test Performance",
                          desc: "Scoring on tests earns 2 reward points per mark.",
                        },
                        {
                          title: "Wellness & Sports",
                          desc: "Wellness and sports activities grant 20 points as free credit.",
                        },
                        {
                          title: "Yoga",
                          desc: "A yoga video competition earns 20 points, and answering 5 questions correctly gives 25 points.",
                        },
                        {
                          title: "On-Time Logins",
                          desc: "Logging in daily between 5:30–5:40 pm earns 20 points each time and a free 1-day pass; the 60th login in a month provides a 500-point bonus.",
                        },
                        {
                          title: "Skill Development",
                          desc: "Completing a skill development course earns 1000 points.",
                        },
                        {
                          title: "Referral",
                          desc: "The first share of content earns 25 points, and the first successful registration earns 5000 points.",
                        },
                        {
                          title: "Revision Bonus",
                          desc: "Points are added for revision based on marks across 3 attempts; the highest score's points count.",
                        },
                      ].map((item, idx) => (
                        <div className="row" key={idx}>
                          <div className="d-flex align-items-start mb-3">
                            <img
                              src="/images/coin-gif.gif"
                              alt=""
                              className="me-2"
                              style={{ width: "30px" }}
                            />
                            <h6
                              className="col-3 fw-semibold mb-1"
                              style={{ color: "#161663" }}
                            >
                              {item.title}
                            </h6>
                            <p className="col-8 mb-0 text-secondary small">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Close button at bottom right */}
                    <div className="d-flex justify-content-end mt-4">
                      <button
                        className="btn btn-primary"
                        onClick={() => setShowModal(false)}
                        style={{
                          backgroundColor: "#161663",
                          borderColor: "#161663",
                          padding: "8px 24px",
                          borderRadius: "8px",
                        }}
                      >
                        Close
                      </button>
                    </div>
                  </Modal.Body>
                </Modal>
                <div className="dropdown">
                  <div className="dropdown">
                    <button
                      className="d-flex align-items-center dropdown-css"
                      type="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <div
                        style={{
                          position: "relative",
                          display: "inline-block",
                        }}
                      >
                        <img
                          src={Bell_Icon}
                          alt="Notifications"
                          className="img-fluid"
                          style={{ width: "25px", cursor: "pointer" }}
                        />
                        <span
                          className={`position-absolute top-0 start-100 translate-middle badge rounded-pill 
        ${unreadNotifications > 0 ? "bg-warning" : "bg-secondary"}
      `}
                          style={{ fontSize: "0.65rem" }}
                        >
                          {unreadNotifications}
                        </span>
                      </div>
                    </button>

                    <ul className="dropdown-menu border-0 px-2 shadow">
                      <div className="activity-container">
                        {renderNotifications()}
                      </div>

                      <p className="show-all text-center">
                        <Link
                          to="/notification-detail"
                          className="fw-semibold w-100 small"
                        >
                          <span data-translate>View All</span>
                        </Link>
                      </p>
                    </ul>
                  </div>
                </div>
                {/* <span className='icon-nav'></span>
                                <span className='icon-nav'><i className=""></i> </span> */}
                <div class="dropdown notranslate">
                  <a
                    data-mdb-dropdown-init
                    class="dropdown-toggle"
                    href="#"
                    id="Dropdown"
                    role="button"
                    data-mdb-toggle="dropdown"
                    aria-expanded="false"
                  >
                    {user?.langName || "English"}
                  </a>

                  <ul
                    class="dropdown-menu language-menu scrollable-section border-0 shadow"
                    aria-labelledby="Dropdown"
                    onClick={handleLanguageChange}
                  >
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="en"
                    >
                      English{" "}
                      {user?.langCode === "en" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="ta"
                    >
                      தமிழ் (Tamil){" "}
                      {user?.langCode === "ta" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="hi"
                    >
                      हिंदी (Hindi){" "}
                      {user?.langCode === "hi" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="sa"
                    >
                      संस्कृत (Sanskrit){" "}
                      {user?.langCode === "sa" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="as"
                    >
                      অসমীয়া (Assamese){" "}
                      {user?.langCode === "as" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="bn"
                    >
                      বাংলা (Bangla){" "}
                      {user?.langCode === "bn" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    {/* <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="brx"
                    >
                      बोडो (Bodo) {langCode === "brx" && <span className="badge bg-primary">Default</span>}
                    </li> */}
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="doi"
                    >
                      डोगरी (Dogri){" "}
                      {user?.langCode === "doi" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="gu"
                    >
                      ગુજરાતી (Gujarati){" "}
                      {user?.langCode === "gu" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    {/* <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="ks"
                    >
                      کشميري (Kashmiri) {langCode === "ks" && <span className="badge bg-primary">Default</span>}
                    </li> */}
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="kn"
                    >
                      ಕನ್ನಡ (Kannada){" "}
                      {user?.langCode === "kn" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="kok"
                    >
                      कोंकणी (Konkani){" "}
                      {user?.langCode === "kok" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="mai"
                    >
                      मैथिली (Maithili){" "}
                      {user?.langCode === "mai" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="ml"
                    >
                      മലയാളം (Malayalam){" "}
                      {user?.langCode === "ml" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    {/* <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="mni"
                    >
                      মণিপুরী (Manipuri) {langCode === "mni" && <span className="badge bg-primary">Default</span>}
                    </li> */}
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="mr"
                    >
                      मराठी (Marathi){" "}
                      {user?.langCode === "mr" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="ne"
                    >
                      नेपाली (Nepali){" "}
                      {user?.langCode === "ne" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="or"
                    >
                      ଓଡ଼ିଆ (Oriya){" "}
                      {user?.langCode === "or" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="pa"
                    >
                      ਪੰਜਾਬੀ (Punjabi){" "}
                      {user?.langCode === "pa" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="te"
                    >
                      తెలుగు (Telugu){" "}
                      {user?.langCode === "te" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="sat"
                    >
                      संताली (Santali){" "}
                      {user?.langCode === "sat" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="sd"
                    >
                      सिन्धी (Sindhi){" "}
                      {user?.langCode === "sd" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                    <li
                      class="dropdown-item px-2 py-2"
                      style={{ fontSize: "13px" }}
                      data-value="ur"
                    >
                      اردو (Urdu){" "}
                      {user?.langCode === "ur" && (
                        <span className="badge bg-primary">Default</span>
                      )}
                    </li>
                  </ul>
                </div>
                <span className="dropdown">
                  <button
                    className="d-flex align-items-center dropdown-css"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <img
                      // src="https://plus.unsplash.com/premium_photo-1682089899960-9bfd7d4f05b2?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                      src={localStorage.getItem("profile_url") || ""}
                      alt="Profile"
                      className="img-fluid profile-logo me-2"
                      onError={(e) => {
                        e.target.src = "/images/logo/new_logo.png";
                      }}
                    />
                  </button>

                  <ul className="dropdown-menu border-0 px-2 shadow">
                    {/* <li className="p-1">
                                            <div class="profile-dropdown-item">
                                                <img src="https://www.w3schools.com/w3images/avatar2.png" alt="Profile" class="rounded-circle" />
                                                <div class="profile-text">
                                                    <span><strong>Preethi Zinta</strong></span>
                                                    <span>johndoe@example.com</span>
                                                </div>
                                            </div>
                                        </li>
                                        <hr className="m-0" /> */}
                    <li>
                      <Link
                        className="dropdown-item py-2 fs-6 text-start"
                        to="/student/profile"
                      >
                        <span data-translate>My Profile</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item py-2 fs-6 text-start"
                        to="/login-activity"
                        // href="#"
                      >
                        <span data-translate>Login Activity</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item py-2 fs-6 text-start"
                        to="/reward-points"
                      >
                        <span data-translate>Reward Points</span>
                      </Link>
                    </li>
                    {/* <li>
                      <Link
                        className="dropdown-item py-2 fs-6 text-start"
                        to="/my-subscription"
                      >
                        <span data-translate>My Subscription</span>
                      </Link>
                    </li> */}
                    <li>
                      <a
                        className="dropdown-item py-2 fs-6 text-start"
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#logoutModal"
                        style={{ cursor: "pointer" }}
                      >
                        <span data-translate>Logout</span>
                      </a>
                    </li>
                  </ul>
                </span>
              </span>
            </ul>
          </div>
        </div>
      </nav>

      {/* Logout Modal */}
      <div
        className="modal fade"
        id="logoutModal"
        tabIndex="-1"
        aria-labelledby="logoutModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="border-0 px-4 pt-4">
              <div className="text-center mb-1">
                {/* <i className="fa-solid fa-power-off text-danger fs-3" style={{backgroundColor:'transparent'}}></i> */}
                <img src="/images/logout_design/logout_modal.png" alt="" />
              </div>
              <div>
                {/* <h5
                  className="modal-title text-center w-100"
                  id="logoutModalLabel"
                >
                  <span data-translate>
                    Confirm Logout
                  </span>
                </h5> */}
              </div>
              {/* <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button> */}
            </div>
            <div className="modal-body text-center small">
              <p>
                <span data-translate>You are leaving! Are you sure?</span>
              </p>
              <p className="mb-2">
                <span data-translate>
                  Click “<span style={{ color: "#170645" }}>Confirm </span>” to
                  Sign out
                </span>
              </p>
            </div>
            <div className="modal-footer border-0 d-flec justify-content-around">
              <button
                type="button"
                className="btn btn-light border-0 px-5"
                data-bs-dismiss="modal"
              >
                <span data-translate>Cancel</span>
              </button>
              {/* Button for logout */}
              <button
                className="btn"
                style={{ backgroundColor: "#170645", color: "#fff" }}
                onClick={handleLogout}
                disabled={isClicked} // Disable the button after the first click
              >
                <span data-translate>
                  {isClicked ? "Logging Out" : "Confirm, Logout!"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <style>
        {`
                
.activity-container {
    max-width: 300px !important;
    margin: auto;
}

.activity {
    display: flex;
    align-items: center;
    padding: 10px;
    border-bottom: 1px solid #ddd;
    width: 300px !important;   
}

.activity img {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    margin-right: 10px;
}

.success {
    color: green;
    font-size: 14px;
}

.failed {
    color: red;
    font-size: 14px;
}

.show-all {
    margin-top: 10px;
} 

.show-all a {
padding:0px !important;
    color: #170645;   
    text-align: center; 
    text-decoration: none;
}
/* Laptop + Tab + Mobile */
@media (max-width: 1000px) and (min-width: 300px) {
  .img-bg {
    background-color: #070759 !important;
  }
}

/* Desktop (greater than 1000px) */
@media (min-width: 1001px) {
  .img-bg {
    background-color: transparent !important;
  }
}

`}
      </style>

      <Modal
        show={showActivityModal}
        onHide={closeActivityModal}
        backdrop="static"
        centered
      >
        <Modal.Header>
          <Modal.Title>Inactive Warning</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          No actions detected. You will be logged out in{" "}
          <strong>{countdown} seconds</strong>.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={closeActivityModal}>
            Stay Logged In
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Rea_Navbar;
