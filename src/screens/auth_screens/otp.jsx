import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import Background from "../../assets/images/auth_images/auth_img.png";
import New_Logo from "../../assets/images/logos/new_logo.png";
import CRM from "../../assets/images/auth_images/auth_img.png";
import "../../styles/auth.css";
import "../../styles/custom.css";
import { useDispatch, useSelector } from "react-redux";
import { toastError, toastSuccess } from "../../utils/toastUtils";
import { useLocation, useNavigate } from "react-router-dom";
import {
  login_with_mobile_otp,
  login_with_mobile_otp_verify,
} from "../../redux/student/studentSlice";
import { useAuth } from "../../hooks/AuthContext";

function Otp_Login() {
  const [resendTimer, setResendTimer] = useState(30);
  const [isResending, setIsResending] = useState(false);
  const sessionRef = useRef(null);
  const [showPassword, setShowPassword] = useState(false);
  const { verifyChallenge_loading, error, studentData } = useSelector(
    (state) => state.student
  );
  const dispatch = useDispatch();
  const inputRefs = useRef([]);
  const authContext = useAuth();
  const { setUser } = useAuth();
  const [otp, setOtp] = useState(Array(6).fill(""));
  const location = useLocation();
  const username = location?.state?.username;
  const cognitoSession = location?.state?.cognitoSession;
  const phoneNumber = location?.state?.phoneNumber;
  const [newSession, setNewSession] = useState(() => {
    const stored = localStorage.getItem("cognitoSession");
    return stored !== null
      ? stored
      : cognitoSession !== undefined
      ? cognitoSession
      : null;
  });

  const navigate = useNavigate();
  const handleChange = (element, index) => {
    const value = element.value.replace(/\D/, ""); // Only digits
    if (!value) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);

      if (index > 0) {
        inputRefs.current[index - 1].focus();
      }
    }
  };
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2 },
    }),
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (otp.join("").length !== 6) {
      toastError("Please enter a valid OTP");
      return;
    }
    const sessionToUse = sessionRef.current || newSession;

    if (!username || !sessionToUse) {
      toastError("Something went wrong. Please try again later.");
      return;
    }
    console.log("vew session", newSession);
    const formData = new FormData();
    formData.append("username", username);
    formData.append("session", sessionToUse);
    formData.append("otp", otp.join(""));

    const result = await dispatch(login_with_mobile_otp_verify(formData));
    console.log("result", result);
    if (login_with_mobile_otp_verify.fulfilled.match(result)) {
      const { message, statusCode } = result.payload;
      if (statusCode === 403) {
        toastError(message);
        localStorage.setItem("cognitoSession", result.payload?.cognitoSession);
        setNewSession(result.payload?.cognitoSession);
        return;
      }
      localStorage.removeItem("cognitoSession");
      toastSuccess(result.payload?.message);
      setUser(result.payload?.userDetails);
      setTimeout(() => {
        navigate(
          authContext.getHomepageForRole(result.payload?.userDetails?.role),
          { replace: true }
        );
      }, 2000);
    } else if (login_with_mobile_otp_verify.rejected.match(result)) {
      const { statusCode, data, error, message } = result.payload;
      if (statusCode === 403) {
        toastError(message);
        localStorage.setItem("cognitoSession", data?.cognitoSession);
        setNewSession(data?.cognitoSession);
        return;
      }
      toastError(message || "Something went wrong. Please try again.");
    }
  };

  const handleResend = async () => {
    // Prevent multiple clicks during timer or while already resending
    if (resendTimer > 0 || isResending) return;

    setIsResending(true);
    const formData = new FormData();
    formData.append("phoneNumber", phoneNumber);

    try {
      const result = await dispatch(login_with_mobile_otp(formData));

      if (login_with_mobile_otp.fulfilled.match(result)) {
        toastSuccess(result.payload?.message);
        console.log("res", result.payload?.cognitoSession);
        const sessionVal = result.payload?.cognitoSession;
        sessionRef.current = sessionVal;
        localStorage.setItem("cognitoSession", sessionVal);
        setNewSession(sessionVal);
        setResendTimer(30); // 60 seconds countdown - THIS STARTS THE TIMER
      } else if (login_with_mobile_otp.rejected.match(result)) {
        toastError(result.payload || "Something went wrong. Please try again.");
      } else {
        toastError("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error in handleResend:", error);
      toastError("Something went wrong. Please try again.");
    } finally {
      setIsResending(false);
    }
  };

  useEffect(() => {
    if (resendTimer === 0) return;

    const interval = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [resendTimer]);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div
      className="d-flex auth_bg align-items-center min-vh-100 w-100"
      //   style={{
      //     backgroundImage: `url(${Background})`,
      //     backgroundSize: "cover",
      //     backgroundPosition: "center",
      //     overflowX: "hidden",
      //   }}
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

              <motion.h5
                className="text-center fw-bold"
                style={{ color: "#143658" }}
                variants={fadeIn}
                custom={2}
              >
                Welcome back!
              </motion.h5>
              <motion.h5
                className="text-start small fw-bold mt-3"
                style={{ color: "#143658" }}
                variants={fadeIn}
                custom={3}
              >
                Login
              </motion.h5>

              {/* Email Input */}
              <form>
                <motion.div
                  className="mb-3 auth-form"
                  variants={fadeIn}
                  custom={4}
                >
                  <label
                    className="form-label small mb-4"
                    style={{ color: "#143658" }}
                  >
                    Enter the One-Time Password (OTP) sent to your registered
                    mobile number/email.{" "}
                  </label>
                  <label
                    className="form-label small text-muted"
                    style={{ color: "#143658" }}
                  >
                    OTP{" "}
                  </label>
                  <div
                    id="otp"
                    class="inputs d-flex flex-row justify-content-center mt-2"
                  >
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        className="m-2 text-center form-control rounded"
                        type="text"
                        maxLength={1}
                        value={digit}
                        ref={(el) => (inputRefs.current[index] = el)}
                        onChange={(e) => handleChange(e.target, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        style={{ padding: "12px", width: "50px" }}
                      />
                    ))}
                  </div>
                </motion.div>

                <motion.button
                  className="btn btn-custom w-100 mt-4"
                  
                  variants={fadeIn}
                  custom={5}
                  onClick={handleSubmit}
                  disabled={otp.length < 6 || verifyChallenge_loading}
                >
                  {verifyChallenge_loading ? "Logging In..." : "Sign In"}
                </motion.button>
              </form>

              <motion.div
                className="text-center mt-4 d-flex justify-content-between align-items-center"
                variants={fadeIn}
                custom={6}
              >
                <span
                  className="small fw-semibold"
                  style={{
                    color: resendTimer > 0 || isResending ? "gray" : "#170645",
                    cursor:
                      resendTimer > 0 || isResending
                        ? "not-allowed"
                        : "pointer",
                    opacity: isResending ? 0.7 : 1,
                  }}
                  onClick={handleResend}
                >
                  {isResending ? "Sending..." : "Resend OTP"}
                  {resendTimer > 0 && (
                    <span className="text-muted text-decoration-none ms-1">
                      {formatTimer(resendTimer)}
                    </span>
                  )}
                </span>

                <span className="text-muted small fw-semibold">
                  New to Logger?{" "}
                  <a href="/register" className="text-decoration-none" style={{ color: "#170645" }}>
                    Sign Up
                  </a>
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
              >
                Sign In with Password
              </motion.button>

              <motion.footer
                className="footer d-flex justify-content-center py-3 mt-md-0 mt-lg-2 mt-xl-2"
                variants={fadeIn}
                custom={9}
              >
                <motion.a
                  href="/login/customer-support"
                  className="text-decoration-none me-3 small"
                  style={{ color: "#170645" }}
                  variants={fadeIn}
                  custom={10}
                >
                  Customer Support
                </motion.a>
                <span className="divider-vertical mx-2"></span>
                <motion.a
                  href="/terms-condition"
                  className="text-decoration-none small"
                  style={{ color: "#170645" }}
                  variants={fadeIn}
                  custom={11}
                >
                  Terms of Service
                </motion.a>
              </motion.footer>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <style>
        {`
            .otp-label {
                font-size: 14px;
                color: gray;
                margin-bottom: 10px;
                }

                .otp-input {
                width: 50px;
                height: 50px;
                border: 1px solid #5f4b8b;
                border-radius: 12px;
                text-align: center;
                font-size: 20px;
                background-color: #faf8ff;
                color: #333;
                }

                .otp-input:focus {
                border: 2px solid #5f4b8b;
                outline: none;
                }

                .otp-wrapper {
                display: flex;
                gap: 12px;
                justify-content: space-between;
                }`}
      </style>
    </div>
  );
}

export default Otp_Login;
