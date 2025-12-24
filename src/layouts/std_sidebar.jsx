import React from "react";
import "../styles/dashboard.css";
// import Blue_Logo from "../assets/images/logos/dashboard-logo-blue.png";

const Std_Sidebar = () => {
  const currentPath = window.location.pathname; // Get current URL path

  return (
    <>
      <div id="sidebar-wrapper">
        <ul className="sidebar-nav nav-pills nav-stacked mt-4" id="menu">
          <div>
            <span className="small" data-bs-dismiss="modal">
              <i className="fa-solid fa-arrow-left me-2"></i>Back to{" "}
              <a
                href="/academy/syllabus"
                style={{ color: "#170645" }}
                className="fw-semibold text-decoration-none"
              >
               Student Dashboard
              </a>
            </span>
          </div>
          {/* <h6 className="mt-4 p-2">Subject : Maths</h6> */}
          {/* <p className="p-2 mb-0">Terms</p> */}
          <ul>
            <li
              className={`d-flex align-items-center ${
                currentPath === "/academy/syllabus/term-1" ? "active" : ""
              }`}
              style={{ padding: "0px 13px" }}
            >
              <a
                href="/academy/syllabus/term-1"
                className={`text-decoration-none ${
                  currentPath === "/academy/syllabus/term-1" ? "text-dark" : "text-dark"
                }`}
              >
                <i
                  className={`fa-regular fa-circle-check me-2 text-success ${
                    currentPath === "/academy/syllabus/term-1" ? "text-success" : ""
                  }`}
                ></i>
                Chapter 1
              </a>
            </li>
            <li
              className={`d-flex align-items-center ${
                currentPath === "/academy/syllabus/term-2" ? "active" : ""
              }`}
              style={{ padding: "0px 13px" }}
            >
              <a
                href="/academy/syllabus/term-2"
                className={`text-decoration-none ${
                  currentPath === "/academy/syllabus/term-2"
                    ? "text-dark"
                    : "text-dark"
                }`}
              >
                <i
                  className={`fa-regular fa-circle-check me-2 ${
                    currentPath === "/academy/syllabus/term-2"
                      ? "text-success"
                      : ""
                  }`}
                ></i>
                Chapter 2
              </a>
            </li>
            <li
              className={`d-flex align-items-center ${
                currentPath === "/term3" ? "active" : ""
              }`}
              style={{ padding: "0px 13px" }}
            >
              <a
                href="/term3"
                className={`text-decoration-none ${
                  currentPath === "/term3" ? "text-dark" : "text-dark"
                }`}
              >
                <i
                  className={`fa-regular fa-circle-check me-2 ${
                    currentPath === "/term3" ? "text-success" : ""
                  }`}
                ></i>
                Chapter 3
              </a>
            </li>
            <li
              className={`d-flex align-items-center ${
                currentPath === "/term4" ? "active" : ""
              }`}
              style={{ padding: "0px 13px" }}
            >
              <a
                href="/term4"
                className={`text-decoration-none ${
                  currentPath === "/term4" ? "text-dark" : "text-dark"
                }`}
              >
                <i
                  className={`fa-regular fa-circle-check me-2 ${
                    currentPath === "/term4" ? "text-success" : ""
                  }`}
                ></i>
                Chapter 4
              </a>
            </li>
            <li
              className={`d-flex align-items-center ${
                currentPath === "/term5" ? "active" : ""
              }`}
              style={{ padding: "0px 13px" }}
            >
              <a
                href="/term5"
                className={`text-decoration-none ${
                  currentPath === "/term5" ? "text-dark" : "text-dark"
                }`}
              >
                <i
                  className={`fa-regular fa-circle-check me-2 ${
                    currentPath === "/term5" ? "text-success" : ""
                  }`}
                ></i>
                Chapter 5
              </a>
            </li>
          </ul>
        </ul>
      </div>
    </>
  );
};

export default Std_Sidebar;
