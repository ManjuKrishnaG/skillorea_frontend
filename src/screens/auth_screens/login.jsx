import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import Background from "../../assets/images/auth_images/auth_img.png";
import New_Logo from "../../assets/images/logos/new_logo.png";
import CRM from "../../assets/images/auth_images/auth_img.png";
import "../../styles/auth.css";
import "../../styles/custom.css";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { Modal } from "bootstrap";
import { t } from "i18next";


import {
  loginStudent,
  forgotPassword,
  confirmForgotPassword,
} from "../../redux/student/studentSlice";
import { useAuth } from "../../hooks/AuthContext";

import {
  forgot_password_email_validation_Schema,
  student_login_validation_Schema,
} from "../../utils/validationSchemas";
import { data, Link, Navigate, useNavigate } from "react-router-dom";

import { toastSuccess, toastError } from "../../utils/toastUtils";
import Confirm_Account from "../confirmEmail2";
import { sweetError, sweetLoading, sweetSuccess } from "../../utils/sweetAlert";
import Swal from "sweetalert2";
import { resend_Confirmation_Code } from "../../api_services/apiService";

function Student_Login() {
  const authContext = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmAccount, setShowConfirmAccount] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [cognitoSession, setCognitoSession] = useState("");
  const dispatch = useDispatch();
  const [sessionId, setSessionId] = useState("");
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);
  const {                                                                                                                                                                 
    error,
    reg_loading,
    reg_error,
    forgotPassword_loading,
    forgotPassword_error,
  } = useSelector((state) => state.student);

  useEffect(() => {
    const handlePopState = (event) => {
      event.preventDefault();
      navigate("/login", { replace: true });
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [navigate]);

  const resendConfirmationCode = async () => {
    const formData = new FormData();
    formData.append("email", login_formik?.values.email);

    try {
      const response = await resend_Confirmation_Code(formData);
      if (response.statusCode === 201) {
        toastSuccess(response.message || "OTP Sent to phone number");
        setCognitoSession(response.cognitoSession);
        return;
      } else {
        toastError(response.message || "Something went wrong");
        return;
      }
    } catch (error) {
      console.error("🚨 Unexpected Error:", error);
      toastError(error.error || "Something went wrong. Please try again.");
    }
  };

const handleSubscribe = async () => {
  window.location.href = "https://www.skillorea.com/pricing";
};


  const MotionLink = motion(Link);
  const login_formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: student_login_validation_Schema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        sweetLoading("Logging in...");
        const result = await authContext.login(values);
        console.log("result", result)
        let message = result.userDetails?.role === "Student" ? "Student logged in successfully" : result.userDetails?.role === "Super Admin" ? "Super Admin logged in successfully" : "User logged in Successfully"
        if (result.statusCode === 201) {
          if (result.userDetails) {
            setLoading(false);
            Swal.close();
            
            if(result.userDetails?.activeSubscription === false){
              // toastError("Please subscribe to a plan to continue.");
              sweetError("User not subscibed", "Subscribe to a plan to continue.");
              setShowSubscribeModal(true);
              return
            }
            sweetSuccess("Login Success", message);
            setTimeout(() => {
              authContext.setUser(result.userDetails);

              // navigate(authContext.getHomepageForRole(result.userDetails?.role), {
              //   replace: true,
              // });
            }, 2000);
          }
        } else if (
          result.statusCode === 401 &&
          result?.message.includes("Incorrect password")
        ) {
          Swal.close();

          toastError(result.message);
          setLoading(false);

          return;
        } else if (result.statusCode === 401) {
          Swal.close();

          // toastError(result.message || "Failed to register Student")
          setShowConfirmAccount(true);
          resendConfirmationCode();

          return;
        } else if (result.statusCode === 404) {
          Swal.close(); // Stop loader

          sweetError(result.message);
          setLoading(false);

          return;
        } else if (result.statusCode === 403) {
          Swal.close(); // Stop loader

          sweetError(result.message || "Invalid credentials - User not found.");
          setLoading(false);

          return;
        } else if (result.statusCode === 500 && result?.message.includes("Student is not confirmed")){
          Swal.close(); // Stop loader

          toastError(result.message || "Internal server error");
          setShowConfirmAccount(true);
          resendConfirmationCode();

        } else if (result.statusCode === 500) {
           Swal.close(); // Stop loader

          toastError(result.message || "Internal server error");
          setLoading(false);
        }
          else {
          navigate("/login");
          setLoading(false);
        }
      } catch (error) {
        Swal.close(); // Stop loader

        console.error("Unexpected Error:", error);
        setLoading(false);

        toastError("Something went wrong. Please try again.");
      }
    },
  });

  const [confirmPassPayload, setConfirmPassPayload] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  const forgotpassword_formik = useFormik({
    initialValues: {
      student_email: "",
    },

    validationSchema: forgot_password_email_validation_Schema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const result = await dispatch(forgotPassword(values));
        if (forgotPassword.fulfilled.match(result)) {
          const { statusCode, message } = result.payload;
          if (statusCode === 201) {
            toastSuccess(message || "Password Reset Link send successfully!");
            setShowConfirmModal(true);
            // Fetch the modal element using its ID
            const modalElement = document.getElementById("forgotPasswordModal");
            // Use Bootstrap's Modal API to close the modal
            const modalInstance = Modal.getInstance(modalElement); // Using the imported Modal class
            if (modalInstance) {
              modalInstance.hide(); // Close the modal
              modalInstance.hide();
            }
            if (modalInstance) {
              modalInstance.hide();
            }
          } else if (statusCode === 401) {
            toastError(message || "Something went wrong. Please try again.");
          } else if (statusCode === 500) {
            toastError(message || "Something went wrong. Please try again.");
          } else {
            toastError(message || "Failed to register student.");
          }
        } else if (forgotPassword.rejected.match(result)) {
          toastError(result.payload || "Failed to register student.");
        }
      } catch (error) {
        console.error("Unexpected Error:", error);
        //toastError('Something went wrong. Please try again.');
      }
    },
  });

  useEffect(() => {
    if (forgotpassword_formik?.values?.student_email) {
      setConfirmPassPayload((prev) => ({
        ...prev,
        email: forgotpassword_formik.values.student_email,
      }));
    }
  }, [forgotpassword_formik?.values?.student_email]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2 },
    }),
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // handle login here
  };

  //   forgot password

  // Formik setup for forgot password form

  // const [showPassword, setShowPassword] = useState(false);
  // const [showConfirm, setShowConfirm] = useState(false);

  // new

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [showConfirm, setShowConfirm] = useState(false);

  const handleResetPassword = async (e) => {
    e.preventDefault();

    const { email, otp, newPassword, confirmPassword } = confirmPassPayload;
    if (!email || !otp || !newPassword || !confirmPassword) {
      toastError("Please fill all the fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      toastError("Passwords do not match");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("otp", otp);
      formData.append("newPassword", newPassword);
      formData.append("confirmPassword", confirmPassword);

      const response = await dispatch(confirmForgotPassword(formData));

      if (confirmForgotPassword.fulfilled.match(response)) {
        toastSuccess("Password changed successfully");
        setTimeout(() => {
          setShowConfirmModal(false);
          setShowSuccessModal(true);
        }, 2000);
      } else if (confirmForgotPassword.rejected.match(response)) {
        toastError(
          response?.payload || "Something went wrong. Please try again later."
        );
      } else {
        toastError("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error resetting password:", error);
      toastError(
        error.message || "Something went wrong. Please try again later."
      );
    }
  };

  return (
    <>
      {showConfirmAccount ? (
        <>
          <Confirm_Account
            email={login_formik.values.email}
            cognitoSession={cognitoSession}
            setCognitoSession={setCognitoSession}
          />
        </>
      ) : (
        <>
          <div
        className="d-flex auth_bg align-items-center min-vh-100 w-100"
        style={
          {
            // backgroundImage: `url(${Background})`,
            // backgroundSize: "cover",
            // backgroundPosition: "center",
          }
        }
      >
        <div className="container">
          <div className="row justify-content-center align-items-center">
            {/* Left Side Image */}
            <motion.div
              className="col-md-6 d-none d-lg-block"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="display-6 fw-semiold text-white mt-5">
                Start your journey to a smarter future with 
                <span className="display-5 fw-bold"> Skillorea</span>
              </p>
              <img
                src={CRM}
                alt="Doctor Login"
                className="img-fluid mt-3"
                style={{
                  maxWidth: "70%",
                  maxHeight: "600px",
                  objectFit: "contain",
                }}
              />
            </motion.div>

            {/* Right Side Form */}
            <motion.div
              className="col-lg-6 col-md-12 card-responsive"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="card px-5 py-4 shadow-lg auth-card"
                style={{ maxWidth: "500px", borderRadius: "10px" }}
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1, transition: { delay: 0.2 } },
                }}
              >
                <motion.div
                  className="text-center mb-3"
                  variants={fadeIn}
                  custom={1}
                >
                  <img
                    src={New_Logo}
                    alt="Skillorea"
                    className="img-fluid"
                    style={{ maxWidth: "150px" }}
                  />
                </motion.div>

                {/* <motion.h5 className="text-start small" style={{ color: "#143658" }} variants={fadeIn} custom={2}>
                  Login
                </motion.h5> */}

                {/* Email Input */}
                {/* <motion.div className="mb-3 auth-form" variants={fadeIn} custom={3}>
                                <label className="form-label small text-muted" style={{ color: "#143658" }}>
                                    E-mail address
                                </label>
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter E-Mail Address"
                                    autoComplete="email"
                                    required
                                />
                            </motion.div> */}
                <form onSubmit={login_formik.handleSubmit}>
                  <motion.div
                    className="mb-3 auth-form"
                    variants={fadeIn}
                    custom={3}
                  >
                    <label
                      className="form-label small text-muted"
                      style={{ color: "#143658" }}
                    >
                      E-mail address <span className="text-danger">*</span>
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter E-Mail Address"
                      autoComplete="email"
                      // required
                      name="email"
                      value={login_formik.values.email}
                      onChange={login_formik.handleChange}
                      onBlur={login_formik.handleBlur}
                    />
                    {login_formik.touched.email &&
                      login_formik.errors.email && (
                        <div className="text-danger small mt-1">
                          {login_formik.errors.email}
                        </div>
                      )}
                  </motion.div>

                  <motion.div
                    className="mb-3 auth-form"
                    variants={fadeIn}
                    custom={4}
                  >
                    <label
                      className="form-label small text-muted"
                      style={{ color: "#143658" }}
                    >
                      Password <span className="text-danger">*</span>
                    </label>
                    <div className="input-group">
                      <input
                        type={showPassword ? "text" : "password"}
                        style={{ marginRight: showPassword ? "" : "1px" }}
                        className="form-control input_group_1"
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        // required
                        name="password"
                        value={login_formik.values.password}
                        onChange={login_formik.handleChange}
                        onBlur={login_formik.handleBlur}
                      />
                      <span
                        className="input-group-text bg-white"
                        style={{ cursor: "pointer" }}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? "👁️" : "🙈"}
                      </span>
                    </div>
                    {login_formik.touched.password &&
                      login_formik.errors.password && (
                        <div className="text-danger small mt-1">
                          {login_formik.errors.password}
                        </div>
                      )}
                  </motion.div>

                  <motion.button
                    type="submit"
                    className="btn btn-custom w-100 mt-4"
                   
                    variants={fadeIn}
                    custom={5}
                    disabled={loading}
                    // onClick={login_formik.handleSubmit}
                  >
                    {loading ? "Loading..." : "Login"}
                  </motion.button>
                </form>

                <motion.div
                  className="text-center mt-4 d-flex justify-content-between align-items-center"
                  // <motion.footer
                  // className="footer d-flex justify-content-center py-3 mt-md-0 mt-lg-2 mt-xl-2"
                  variants={fadeIn}
                  custom={9}
                >
                  <motion.a
                    className="text-decoration-none me-3"
                    style={{ color: "#170645" }}
                    variants={fadeIn}
                    custom={6}
                  >
                    <Link
                      to="#"
                      className="text-decoration-none small"
                      style={{ color: "#170645" }}
                      data-bs-toggle="modal"
                      data-bs-target="#forgotPasswordModal"
                    >
                      Forgot Password?
                    </Link>
                  </motion.a>
                  <span className="text-muted small fw-semibold">
                    New to Skillorea?{" "}
                    <Link to="/register" className="text-decoration-none" style={{ color: "#170645" }}>
                      Register
                    </Link>
                  </span>
                </motion.div>

                <motion.div
                  className="d-flex align-items-center my-4"
                  variants={fadeIn}
                  custom={7}
                >
                  <div className="flex-grow-1 border-top"></div>
                  <span className="mx-2 text-muted small">OR</span>
                  <div className="flex-grow-1 border-top"></div>
                </motion.div>

                <motion.button
                  className="btn btn-custom"
                  variants={fadeIn}
                  custom={8}
                  onClick={() => navigate("/login-with-otp")}
                >
                  Login with OTP
                </motion.button>

                <motion.footer
                  className="footer d-flex justify-content-center py-3 mt-md-0 mt-lg-2 mt-xl-2"
                  variants={fadeIn}
                  custom={9}
                >
                  <MotionLink
                    to="/login/customer_support"
                    className="text-decoration-none me-3 small"
                    style={{ color: "#170645" }}
                    variants={fadeIn}
                    custom={10}
                    initial={false}
                  >
                    Enquiry
                  </MotionLink>

                  <span className="divider-vertical mx-2"></span>
                  <MotionLink
                    to="/terms-condition"
                    className="text-decoration-none small"
                    style={{ color: "#170645" }}
                    variants={fadeIn}
                    custom={11}
                    initial={false}
                  >
                    Terms and Conditions
                  </MotionLink>
                </motion.footer>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* ForgotPassword Modal */}
        <div
          className="modal fade"
          id="forgotPasswordModal"
          data-bs-backdrop="static"
          data-bs-keyboard="false"
          tabindex="-1"
          aria-labelledby="forgotPasswordModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog my-1 modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-body">
                <div className="container p-4">
                  <form onSubmit={forgotpassword_formik.handleSubmit}>
                    <div className="d-flex flex-column align-items-center">
                      <div className="col-10 mb-3 ">
                        <label
                          htmlFor="studentName"
                          className="form-label text-dark fw-semibold"
                          style={{ marginBottom: "4px" }}
                        >
                          Reset your Password
                        </label>
                      </div>
                      <div className="col-10 mb-3 ">
                        <label
                          htmlFor="studentName"
                          className="form-label text-muted small"
                          style={{ marginBottom: "4px" }}
                        >
                          Forgot your password?
                        </label>
                      </div>
                      <div className="col-10 mb-3 ">
                        <label
                          htmlFor="studentName"
                          className="form-label text-dark small"
                          style={{ marginBottom: "4px" }}
                        >
                          Please enter your registered E-mail address and We’ll
                          send you reset password link to you.
                        </label>
                      </div>
                      <div className="col-10 mb-3">
                        <input
                          type="email"
                          // className="form-control form-control-lg mx-auto"
                          className={`form-control form-control-lg mx-auto ${
                            forgotpassword_formik.touched.student_email &&
                            forgotpassword_formik.errors.student_email
                              ? "is-invalid"
                              : ""
                          }`}
                          id="email"
                          placeholder="Enter E-Mail Address"
                          {...forgotpassword_formik.getFieldProps(
                            "student_email"
                          )}
                        />
                        {forgotpassword_formik.touched.student_email &&
                          forgotpassword_formik.errors.student_email && (
                            <div className="invalid-feedback-error">
                              {forgotpassword_formik.errors.student_email}
                            </div>
                          )}
                      </div>
                      <div className="col-10 mb-3">
                        {/* <a href="/login/new_password" className="btn btn-custom w-100 mt-3">
                                                    Send mail
                                                </a> */}
                        <button
                          type="submit"
                          className="btn btn-custom w-100 mt-2"
                          disabled={forgotPassword_loading}
                        >
                          {forgotPassword_loading
                            ? "Submitting..."
                            : "Send Mail"}
                        </button>
                        {error && (
                          <div style={{ color: "red" }} aria-live="polite">
                            Error
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="mt-md-2 mt-lg-2 mt-xl-2 px-4">
                      <div>
                        <Link to="#" className="text-decoration-none">
                          <span
                            className="small text-decoration-none"
                            style={{ color: " #170645" }}
                            data-bs-dismiss="modal"
                          >
                            <i class="fa-solid fa-arrow-left me-2"></i>Back to{" "}
                            <span
                              style={{ color: " #170645" }}
                              className="fw-semibold text-decoration-none"
                            >
                              Sign In
                            </span>{" "}
                          </span>
                        </Link>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* New Password Modal */}

        {/* ⚠️ Modal */}
        {showConfirmModal && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              backgroundColor: "rgba(0, 0, 0, 0.3)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 9999,
            }}
          >
            <div
              className="px-5 py-4"
              style={{
                backgroundColor: "#efefef",
                borderRadius: "16px",
                width: "90%",
                maxWidth: "500px",
                boxShadow: "0 4px 16px rgba(0, 0, 0, 0.2)",
              }}
            >
              <div className="d-flex justify-content-center mt-2">
                <img
                  src="\images\logo\new_logo.png"
                  alt="logo"
                  className="logo"
                />
              </div>
              <p
                className="mt-3 mb-1"
                style={{
                  fontSize: "15px",
                  fontWeight: "600",
                  color: "#170645",
                  marginBottom: "20px",
                }}
              >
                Create a New Password
              </p>
              <form onSubmit={handleResetPassword}>
                <p className="small text-muted mb-3">
                  Set a secure password to protect your account
                </p>
                <div className="row g-3 text-start mb-3">
                  <div className="col-md-4">
                    <label htmlFor="otp" className="small">
                      Enter OTP
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      className="form-control"
                      id="otp"
                      inputMode="numeric"
                      maxLength={6} // HTML-level limit
                      value={confirmPassPayload.otp || ""} // Always control input
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, ""); // Remove non-digits
                        setConfirmPassPayload((prev) => ({
                          ...prev,
                          otp: value.slice(0, 6), // Limit to 6 digits
                        }));
                      }}
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="row g-3 text-start mb-3">
                  <div className="col-md-4">
                    <label htmlFor="password" className="small">
                      Password
                    </label>
                  </div>
                  <div className="col-md-8 position-relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      id="password"
                      onChange={(e) =>
                        setConfirmPassPayload((prev) => ({
                          ...prev,
                          newPassword: e.target.value,
                        }))
                      }
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="position-absolute top-50 end-0 translate-middle-y me-3"
                      style={{ cursor: "pointer" }}
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </span>
                  </div>
                </div>

                {/* Confirm Password Field */}
                <div className="row g-3 text-start mb-3">
                  <div className="col-md-4">
                    <label htmlFor="confirmPassword" className="small">
                      Confirm Password
                    </label>
                  </div>
                  <div className="col-md-8 position-relative">
                    <input
                      type={showConfirm ? "text" : "password"}
                      className="form-control"
                      id="confirmPassword"
                      onChange={(e) =>
                        setConfirmPassPayload((prev) => ({
                          ...prev,
                          confirmPassword: e.target.value,
                        }))
                      }
                    />
                    <span
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="position-absolute top-50 end-0 translate-middle-y me-3"
                      style={{ cursor: "pointer" }}
                    >
                      {showConfirm ? "🙈" : "👁️"}
                    </span>
                  </div>
                </div>

                <div className="mt-3">
                  <button
                    type="submit"
                    disabled={forgotPassword_loading}
                    className="btn btn-custom w-100"
                  >
                    {forgotPassword_loading
                      ? "Submitting..."
                      : "Reset Password"}
                  </button>
                </div>
                <div className="d-flex justify-content-evenly mt-3">
                  <a
                    href="/login/customer_support"
                    className="mt-3 text-decoration-none"
                    style={{ color: "#170645", fontSize: "14px" }}
                  >
                    Customer Support
                  </a>
                  <a
                    href="/terms-condition"
                    className="mt-3 text-decoration-none"
                    style={{ color: "#170645", fontSize: "14px" }}
                  >
                    Terms and Conditions
                  </a>
                </div>
              </form>
            </div>
          </div>
        )}
        {/* success modal */}
        {/* ✅ Success Modal */}
        {showSuccessModal && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              backgroundColor: "rgba(0, 0, 0, 0.3)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 9999,
            }}
          >
            <div
              className="px-5 py-4 text-center"
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "16px",
                width: "90%",
                maxWidth: "400px",
                boxShadow: "0 4px 16px rgba(0, 0, 0, 0.2)",
              }}
            >
              <div className="d-flex justify-content-center mt-2">
                <img
                  src="\images\logo\new_logo.png"
                  alt="logo"
                  className="logo"
                />
              </div>
              <p
                className="mt-3 mb-2"
                style={{
                  color: "#170645",
                  fontWeight: "600",
                  fontSize: "17px",
                }}
              >
                Reset Password
              </p>
              <div className="d-flex justify-content-center mt-2 mb-2">
                <img
                  src="\images\reset_success.png"
                  alt="logo"
                  style={{ width: "50px" }}
                />
              </div>
              <p className="text-muted" style={{ fontSize: "14px" }}>
                Your password has been Successfully reset! Click Below to login
                Skillorea.
              </p>
              <button
                onClick={() => window.location.reload()}
                style={{
                  backgroundColor: "#170645",
                  color: "#FFFFFF",
                  padding: "8px 32px",
                  border: "none",
                  borderRadius: "8px",
                  // fontWeight: '500',
                  fontSize: "14px",
                  width: "100%",
                  cursor: "pointer",
                }}
              >
                Continue
              </button>
              <div className="d-flex justify-content-evenly mt-3">
                <Link
                  to="/login/customer_support"
                  className="mt-3"
                  style={{ color: "#170645", fontSize: "14px" }}
                >
                  Customer Support
                </Link>

                <Link
                  to="/terms-condition"
                  className="mt-3"
                  style={{ color: "#170645", fontSize: "14px" }}
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        )}
        
      </div></>
      )}

    



    {/* Pricing popup starts */}
   {showSubscribeModal && (
  <div
    className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
    style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
  >
    <div className="bg-white rounded-4 shadow p-4 text-center" style={{ width: "400px" }}>
      {/* Image */}
      <div className="mb-3">
        <img
          src="/images/logout_design/logout_modal.png"
          alt="Not Subscribed"
          className="img-fluid"
          style={{ width: "80px" }}
        />
      </div>

      {/* Message */}
      <p className="fw-semibold mb-2">You are not Subscribed</p>

      <p className="small mb-4">
        <span
          // href={`${import.meta.env.VITE_WEBSITE_URL}/pricingDetails?sessionId=${sessionId}`}
          // target="_blank"
          // rel="noopener noreferrer"
          // style={{ color: "#170645", textDecoration: "underline" }}
        >
          Go to <span style={{ color: "#170645" }}>skillorea.com</span> to make
          payment and subscribe.
        </span>
      </p>

      {/* Buttons */}
      <div className="d-flex justify-content-around">
        <button
          type="button"
          className="btn btn-light border-0 px-4"
          onClick={() => setShowSubscribeModal(false)}
        >
          {t("logout.cancel")}
        </button>

        <button
          className="btn px-4"
          style={{ backgroundColor: "#170645", color: "#fff" }}
          onClick={handleSubscribe}
        >
          Subscribe Now
        </button>
      </div>
    </div>
  </div>
)}

   


      
    </>
  );
}

export default Student_Login;
