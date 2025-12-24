// import React from "react";
import React, { useState } from "react";
import New_Logo from "../assets/images/logos/new_logo.png";
import Auth_Img from "../assets/images/auth_images/auth_img.png";
import "../styles/auth.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { useParams } from "react-router-dom";
import { useFormik } from 'formik';
import { useNavigate } from "react-router-dom";
import { reset_password_validation_Schema } from "../utils/validationSchemas";
import { resetPassword } from '../redux/student/studentSlice';
import { useDispatch, useSelector } from 'react-redux';
// Toaster 
import { toastSuccess, toastError } from '../utils/toastUtils';

function New_Password() {
    const navigate = useNavigate(); // Hook for navigation
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.student);
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [confirmpasswordVisible, setconfirmPasswordVisible] = useState(false);
    const { id } = useParams(); // Extract the 'id' from the URL   
    const togglePasswordVisibility = () => {
        setPasswordVisible(!passwordVisible);
    };
    const toggleConfirmPasswordVisibility = () => {
        setconfirmPasswordVisible(!confirmpasswordVisible);
    };
    // Formik hook for handling form state and validation
  const formik = useFormik({
    initialValues: {
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: reset_password_validation_Schema,
    onSubmit: async (values, { resetForm }) => {
                try {
                    const result = await dispatch(resetPassword({id, data: values}));
                    if (resetPassword.fulfilled.match(result)) {
                        const { statusCode, message} = result.payload;
                        if (statusCode === 201) {
                            toastSuccess(message || 'Student Login successfully!');
                            // resetForm();  
                           
                             setTimeout(() => {
                                  navigate  ('/login');
                            }, 2000); // 2-second delay for the toast to display         
                        }
                        else if (statusCode === 400) {
                            toastError(message || 'Something went wrong. Please try again.');
                        }
                        else if (statusCode === 500) {
                            toastError(message || 'Something went wrong. Please try again.');
                        }
                        else {
                            toastError(message || 'Failed to Login student.');
                        }
                    } else if (resetPassword.rejected.match(result)) {
                        const { statusCode, message } = result.payload;
                        if (statusCode && statusCode !== 201) {
                            toastError(message || 'Failed to register student.');
                        }
                    }
                } catch (error) {
                    console.error('Unexpected Error:', error);
                    //toastError('Something went wrong. Please try again.');
                }
    
            }
  });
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
                                    <form  onSubmit={formik.handleSubmit}>
                                        <div className="d-flex flex-column align-items-center p-4">

                                            <div className="col-12 mb-1 ">
                                                <label htmlFor="studentName" className="form-label text-dark fw-semibold" style={{ marginBottom: "4px" }}>
                                                    Reset your Password
                                                </label>
                                            </div>

                                            <div className="col-12 mb-1 ">
                                                <label htmlFor="studentName" className="form-label text-dark small" style={{ marginBottom: "4px" }}>
                                                    Set a secure password to protect your account
                                                </label>
                                            </div>
                                            <div className="col-12 mb-2">
                                                <label htmlFor="password" className="form-label text-muted small" style={{ marginBottom: "4px" }}>
                                                    Password
                                                </label>
                                                <div className="input-group">
                                                    <input
                                                        type={passwordVisible ? "text" : "password"}
                                                        className={`form-control form-control-lg mx-auto ${formik.touched.newPassword && formik.errors.newPassword
                                                            ? "is-invalid"
                                                            : ""
                                                        }`}
                                                        id="newPassword"
                                                        placeholder="Enter new password"
                                                        style={{
                                                            borderTopLeftRadius: "10px",
                                                            borderBottomLeftRadius: "10px",
                                                            borderRight: "none !important",
                                                            border: "1px solid #170645",
                                                            backgroundColor: "#fffefe",
                                                        }}
                                                        {...formik.getFieldProps('newPassword')}
                                                    />
                                                    <span
                                                        className="input-group-text bg-white"
                                                        id="togglePassword"
                                                        style={{
                                                            borderTopRightRadius: "10px",
                                                            borderBottomRightRadius: "10px",
                                                            border: "1px solid #170645",
                                                            borderLeft: "none",
                                                            cursor: "pointer",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                        }}
                                                        onClick={togglePasswordVisibility}
                                                    >
                                                        {passwordVisible ? (
                                                            <i className="fa-regular fa-eye-slash" style={{ color: "#170645" }}></i>
                                                        ) : (
                                                            <i className="fa-regular fa-eye" style={{ color: "#170645" }}></i>
                                                        )}
                                                    </span>                                                   
                                                </div>
                                                {formik.touched.newPassword && formik.errors.newPassword && (
                                                    <div className="invalid-feedback-error">{formik.errors.newPassword}</div>
                                                )}
                                            </div>
                                            <div className="col-12 mb-2">
                                                <label htmlFor="password" className="form-label text-muted small" style={{ marginBottom: "4px" }}>
                                                    Confirm Password
                                                </label>
                                                <div className="input-group">
                                                    <input
                                                        type={confirmpasswordVisible ? "text" : "password"}
                                                        className={`form-control form-control-lg mx-auto ${formik.touched.confirmPassword && formik.errors.confirmPassword
                                                            ? "is-invalid"
                                                            : ""
                                                        }`}
                                                        id="confirmPassword"
                                                        placeholder="Re-Enter New Password"
                                                        style={{
                                                            borderTopLeftRadius: "10px",
                                                            borderBottomLeftRadius: "10px",
                                                            borderRight: "none",
                                                            border: "1px solid #170645",
                                                            backgroundColor: "#fffefe",
                                                        }}
                                                        {...formik.getFieldProps('confirmPassword')}
                                                    />
                                                    <span
                                                        className="input-group-text bg-white"
                                                        id="togglePassword"
                                                        style={{
                                                            borderTopRightRadius: "10px",
                                                            borderBottomRightRadius: "10px",
                                                            border: "1px solid #170645",
                                                            borderLeft: "none",
                                                            cursor: "pointer",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                        }}
                                                        onClick={toggleConfirmPasswordVisibility}
                                                    >
                                                        {confirmpasswordVisible ? (
                                                            <i className="fa-regular fa-eye-slash" style={{ color: "#170645" }}></i>
                                                        ) : (
                                                            <i className="fa-regular fa-eye" style={{ color: "#170645" }}></i>
                                                        )}
                                                    </span>
                                                </div>
                                                {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                                                    <div className="invalid-feedback-error">{formik.errors.confirmPassword}</div>
                                                )}
                                            </div>
                                            {/* <div className="col-12 mb-1">
                                                <a href="/login/reset_password" className="btn btn-custom w-100 mt-3">
                                                    Reset Password
                                                </a>
                                            </div> */}
                                            <div className="col-12 mb-1">
                                                 <button
                                                    type="submit"
                                                    className="btn btn-custom w-100 mt-2"
                                                    disabled={loading}
                                                >
                                                    {loading ? "Processing..." : "Reset Password"}
                                                 </button>
                                            </div>     


                                        </div>
                                        <footer className="footer d-flex justify-content-center py-3 mt-md-0 mt-lg-2 mt-xl-2">
                                            <a
                                                href="/customer-support"
                                                className="text-decoration-none me-3 small"
                                                style={{ color: "#170645" }}
                                            >
                                                Customer Support
                                            </a>
                                            {/* <span className="divider-vertical mx-2"></span>
                                            <a href="#" className="text-decoration-none small" style={{ color: "#170645" }}>
                                                Terms of Service
                                            </a> */}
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
export default New_Password;