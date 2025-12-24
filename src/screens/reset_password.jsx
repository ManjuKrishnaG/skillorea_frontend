// import React from "react";
import React, { useState } from "react";
import New_Logo from "../assets/images/logos/new_logo.png";
import Auth_Img from "../assets/images/auth_images/auth_img.png";
import "../styles/auth.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

function Reset_Password() {
    const [passwordVisible, setPasswordVisible] = useState(false);

    const togglePasswordVisibility = () => {
        setPasswordVisible(!passwordVisible);
    };
    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-lg-12 col-md-12 auth_bg d-flex justify-content-center align-items-center p-5">
                        <div className="card row">
                            <div className="col-lg-12 col-md-12 px-5">
                                <div className="d-flex justify-content-center">
                                    <img src={New_Logo} alt="logo" className="logo mt-3" />
                                </div>
                                <div className="container">
                                    <form>
                                        <div className="d-flex flex-column align-items-center p-4">

                                            <div className="col-12 mb-1 text-center">
                                                <label htmlFor="studentName" className="form-label text-dark fw-semibold" style={{ marginBottom: "4px" }}>
                                                    Reset Password
                                                </label>
                                            </div>
                                            <div className="col-12 mb-1 text-center">
                                                <i class="fa-solid fa-shield-halved" style={{ fontSize: "3  rem" }}></i>
                                            </div>

                                            <div className="col-12 mb-1 text-center">
                                                <label htmlFor="studentName" className="form-label text-dark small" style={{ marginBottom: "4px" }}>
                                                    Your password has been Successfully reset! <br />
                                                    Click Below to login Skillorea
                                                </label>
                                            </div>

                                            <div className="col-12 mb-1">
                                                 <a href="/" className="btn btn-custom w-100 mt-3">
                                                    Continue
                                                </a>
                                            </div>


                                        </div>
                                        <footer className="footer d-flex justify-content-center py-3 mt-md-0 mt-lg-2 mt-xl-2">
                                            <a href="#" className="text-decoration-none me-3 small" style={{ color: "#170645" }}>
                                                Customer Support
                                            </a>
                                            {/* <span className="divider-vertical mx-2"></span> */}
                                            <a href="#" className="text-decoration-none small" style={{ color: "#170645" }}>
                                                Terms of Service
                                            </a>
                                        </footer>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
export default Reset_Password;