import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../styles/dashboard.css";
import "../../styles/script.jsx";
// Api Call
import { LogoutApi } from "../../api_services/apiService.js";
import Bell_Icon from "../../assets/images/icons/alarm-bell.png";
import { superAdminlogout } from "../../api_services/super_admin/apiService.js";
import { toast } from "react-toastify";
import { toastError, toastSuccess } from "../../utils/toastUtils.js";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { t } from "i18next";
import { Button, Modal } from "react-bootstrap";
import { CiMenuFries } from "react-icons/ci";
import TotalUserBadge from "../total_users.jsx";

const SuperAdminNavBar = ({ toggleSidebar }) => {
  const [studentName, setStudentName] = useState("--");
  const [rewardPoints, setRewardPoints] = useState(0);
  const [isClicked, setIsClicked] = useState(false);
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState({
    days: 90,
    hours: 0,
    minutes: 0,
  });

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("testAttempts"));
    if (savedData && savedData.highestScore) {
      setRewardPoints(savedData.highestScore);
    } else {
      setRewardPoints(0);
    }
  }, []);

  useEffect(() => {
    const name = localStorage.getItem("student_name");
    if (name) {
      setStudentName(name);
    }

    const savedTargetDate = localStorage.getItem("subscriptionTargetDate");
    let targetDate;

    if (savedTargetDate) {
      targetDate = new Date(savedTargetDate);
    } else {
      targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + 90);
      localStorage.setItem("subscriptionTargetDate", targetDate.toISOString());
    }

    const updateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

      setTimeLeft({ days, hours, minutes });
    };

    const interval = setInterval(updateTimeLeft, 1000);
    updateTimeLeft();

    return () => clearInterval(interval);
  }, []);

  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await superAdminlogout();
      toastSuccess("Logout Successfully");
      setTimeout(() => {
        window.location.href = "/login";
      }, 2000);
      setIsClicked(true);
    } catch (error) {
      setIsClicked(false);
    }
  };

  return (
    <>
      <nav
        className="navbar navbar-expand-lg p-0 fixed-top"
        // style={{ backgroundColor: "#170645", zIndex: 1050 }}
      >
        <div className="container-fluid p-0">
          <div className="navbar-header fixed-brand img-bg">
            <a className="navbar-brand" href="#">
              <img
                src="\images\logo\new_logo_white.svg"
                alt="Anime 1"
                className="img-fluid logo-res"
              />
            </a>
            

            
            <ul className="navbar-nav mx-xl-5 mx-lg-1 mb-2 mb-lg-0 d-block d-lg-none d-flex justify-content-between w-100 res-navbar">
              <span className="navbar-text d-flex justify-content-end align-items-center py-0">
                <button
                  className="d-flex align-items-center dropdown-css"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <div style={{ position: "relative", display: "inline-block" }}>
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
                  </div>
                </button>
                
                      

                <div className="dropdown">
                  <a
                    data-mdb-dropdown-init
                    className="dropdown-toggle"
                    href="#"
                    id="Dropdown"
                    role="button"
                    data-mdb-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <img
                      src={
                        user?.profile_image ||
                        "/assets/images/logos/new_logo.png"
                      }
                      alt="Profile"
                      className="img-fluid profile-logo me-2"
                      style={{ border: "5px solid #fff" }}
                      onError={(e) => {
                        e.target.src = "/assets/images/logos/new_logo.png";
                      }}
                    />
                  </a>

                  <ul
                    className="dropdown-menu language-menu  py-0 px-2"
                    style={{ zIndex: "100000000" }}
                    aria-labelledby="Dropdown"
                  >
                    <li>
                      <Link
                        to="/superadmin-profile/settings"
                        className="dropdown-item py-2 fs-6 text-start"
                      >
                        My Profile
                      </Link>
                    </li>
                    <li>
                      <a
                        className="dropdown-item py-2 fs-6 text-start"
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#logoutModal"
                        style={{ cursor: "pointer" }}
                      >
                        Logout
                      </a>
                    </li>
                  </ul>
                </div>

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

          <div
            className="collapse navbar-collapse d-flex justify-content-end  d-none d-lg-block res-coinbar"
            id="navbarText"
          >
            <ul className="navbar-nav mx-xl-5 mx-lg-1 mb-2 mb-lg-0">
              <span className="navbar-text d-flex align-items-center py-0">
                <TotalUserBadge />
                <div className="dropdown">
                  
                  <button
                    className="d-flex align-items-center dropdown-css"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <div style={{ position: "relative", display: "inline-block" }}>
                      <img
                        src={Bell_Icon}
                        alt="Notifications"
                        className="img-fluid"
                        style={{ width: "25px", cursor: "pointer" }}
                      />
                    </div>
                  </button>
                  <ul className="dropdown-menu border-0 px-2 shadow">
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

                <span className="dropdown">
                  <button
                    className="d-flex align-items-center dropdown-css"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <img
                      src={
                        user?.profile_image ||
                        "/assets/images/logos/new_logo.png"
                      }
                      alt="Profile"
                      className="img-fluid profile-logo me-2"
                      onError={(e) => {
                        e.target.src = "/assets/images/logos/new_logo.png";
                      }}
                    />
                  </button>

                  <ul
                    className="dropdown-menu language-menu  py-0 px-2"
                    style={{ zIndex: "100000000", position: "relative", top: "55px" }}
                    aria-labelledby="Dropdown"
                  >
                    <li>
                      <Link
                        to="/superadmin-profile/settings"
                        className="dropdown-item py-2 fs-6 text-start"
                      >
                        My Profile
                      </Link>
                    </li>
                    <li>
                      <a
                        className="dropdown-item py-2 fs-6 text-start"
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#logoutModal"
                        style={{ cursor: "pointer" }}
                      >
                        Logout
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
                <img src="/images/logout_design/logout_modal.png" alt="" />
              </div>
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
            <div className="modal-footer border-0 d-flex justify-content-around">
              <button
                type="button"
                className="btn btn-light border-0 px-5"
                data-bs-dismiss="modal"
              >
                <span>{t("logout.cancel")}</span>
              </button>
              <button
                className="btn"
                style={{ backgroundColor: "#170645", color: "#fff" }}
                onClick={handleLogout}
                disabled={isClicked}
              >
                <span data-translate>
                  {isClicked
                    ? t("logout.loggingOut")
                    : t("logout.confirmLogout")}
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
    padding: 0px !important;
    color: #170645;   
    text-align: center; 
    text-decoration: none;
}
`}
      </style>
    </>
  );
};

export default SuperAdminNavBar;
