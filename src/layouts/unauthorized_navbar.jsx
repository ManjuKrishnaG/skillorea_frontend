import React from "react";
import "../styles/dashboard.css";

const Unauthorized_Navbar = ({ toggleSidebar }) => {
  return (
    <>
      <nav className="navbar navbar-expand-lg  p-0">
        <div className="container-fluid p-0">
          <div className="navbar-header fixed-brand img-bg">
            <a className="navbar-brand" href="#">
              <img
                src="\images\logo\new_logo_white.svg"
                alt="Anime 1"
                className="img-fluid logo-res"
              />
            </a>
            {/* <ul className="navbar-nav mx-xl-5 mx-lg-1 mb-2 mb-lg-0 d-block d-lg-none d-flex justify-content-between w-100 res-navbar">
              <span className="navbar-text d-flex justify-content-end align-items-center py-0">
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
            </ul> */}
          </div>

          <div
            className="collapse navbar-collapse d-flex justify-content-end  d-none d-lg-block res-coinbar"
            id="navbarText"
          >
            <ul className="navbar-nav mx-xl-5 mx-lg-1 mb-2 mb-lg-0">
              <span className="navbar-text d-flex align-items-center py-0"></span>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Unauthorized_Navbar;
