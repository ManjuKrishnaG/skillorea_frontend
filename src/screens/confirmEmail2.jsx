import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import Background from "../assets/images/auth_images/auth_img.png";
import New_Logo from "../assets/images/logos/new_logo.png";
import CRM from "../assets/images/auth_images/auth_img.png";
import "../styles/auth.css";
import "../styles/custom.css";
import { useDispatch, useSelector } from "react-redux";
import { toastError, toastSuccess } from "../utils/toastUtils";
import { useLocation, useNavigate } from "react-router-dom";
import { login_with_mobile_otp, login_with_mobile_otp_verify } from "../redux/student/studentSlice";
import { useAuth } from "../hooks/AuthContext";
import { confirmRegistration, resend_Confirmation_Code } from "../api_services/apiService";
import { otp_verification_Schema } from "../utils/validationSchemas";


import { useFormik } from "formik";

function Confirm_email({ email, cognitoSession, setCognitoSession }) {
    const [showPassword, setShowPassword] = useState(false);

    const dispatch = useDispatch()
    const inputRefs = useRef([])
    const authContext = useAuth();
    const { setUser } = useAuth()
    const [otp, setOtp] = useState(Array(6).fill(""));
    const location = useLocation()
    const username = location?.state?.username
    const session = location?.state?.session
    const phoneNumber = location?.state?.phoneNumber
    const [newSession, setNewSession] = useState(session)
    const navigate = useNavigate()
    const handleChange = (element, index) => {
        const value = element.value.replace(/\D/, ""); // Only digits
        if(!value) return;

        const newOtp = [...otp]
        newOtp[index] = value;
        setOtp(newOtp)

        if(index < 5) {
            inputRefs.current[index + 1].focus();
        }
    }

    const handleKeyDown = (e, index) => {
       if(e.key === "Backspace"){
        const newOtp = [...otp]
        newOtp[index] = ""
        setOtp(newOtp)

        if(index > 0){
            inputRefs.current[index - 1].focus();
        }
        
       }
    }

    const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").replace(/\D/g, ""); // Only digits

    if (!pasteData) return;

    const newOtp = [...otp];
    for (let i = 0; i < Math.min(pasteData.length, newOtp.length); i++) {
        newOtp[i] = pasteData[i];
        if (inputRefs.current[i]) {
            inputRefs.current[i].value = pasteData[i];
        }
    }

    setOtp(newOtp);

    // Focus next empty field
    const nextIndex = pasteData.length < otp.length ? pasteData.length : otp.length - 1;
    inputRefs.current[nextIndex]?.focus();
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
        if(otp.join("").length !== 6){
            toastError("Please enter a valid OTP")
            return
        }

        if(!email){
            toastError("Reload the page to continue")
            return
        }

        const formData = new FormData()
        formData.append("email", email)
        formData.append("confirmationCode", otp.join(""))
        formData.append("cognitoSession", cognitoSession)
        try {
            setLoading(true)
            const result = await confirmRegistration(formData);
            console.log("confirm reg", result)
            if (result.statusCode === 201) {
                toastSuccess(result.message);
                
                setTimeout(() => {
                    window.location.reload()
                }, 2000)
            } else {
                toastError(result.message);
            }

        } catch (error) {
             toastError(error.data?.message || "Something went wrong. Please try again.");
          setCognitoSession(error?.data?.cognitoSession || null);
            console.error("🚨 Unexpected Error:", error);
        } finally {
            setLoading(false)
        }
    };


 

    // New yogesh
    const [resendLoading, setResendLoading] = useState(false)
    const [loading, setLoading] = useState(false)
    const [timer, setTimer] = useState(0);

      const resendConfirmationCode = async () => {
        if ( timer > 0  || resendLoading ) return;
            setResendLoading(true)

        const formData = new FormData();
        formData.append("email", email);
    
        try {
          const response = await resend_Confirmation_Code(formData);
          console.log("response   ", response)
          if (response.statusCode === 201) {
            toastSuccess(response.message || "OTP Sent to phone number");
            setCognitoSession(response.cognitoSession)
            return
          } else {
            toastError(response.message || "Something went wrong");
            return
          }
        } catch (error) {
          setTimer(30); // reset timer just in case
          console.error("🚨 Unexpected Error:", error);
          toastError(error.error || "Something went wrong. Please try again.");
        }finally{
            setResendLoading(false)
            setTimer(30);
        }
      };

      const confirm_otp = useFormik({
             initialValues: {
                 confirmationCode: "",
                 email: email
             },
             // validationSchema: send_otp_validation_Schema,
             onSubmit: async (values, { resetForm }) => {
                 try {
                     setLoading(true)
                     const result = await confirmRegistration(values);
                     if (result.statusCode === 201) {
                         toastSuccess(result.message);
                         setTimeout(() => {
                             window.location.href = '/login'
                         }, 2000)
                     } else {
                         toastError(result.message);
                     }
     
                 } catch (error) {
                     console.error("🚨 Unexpected Error:", error);
                     toastError(error?.error || "Something went wrong. Please try again.");
                 }finally{
                     setLoading(false)
                 }
             },
         });

    useEffect(() => {
    let countdown;
    if (timer > 0) {
      countdown = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(countdown);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(countdown); // cleanup
  }, [timer]);

  const formattedTime = `00:${timer < 10 ? `0${timer}` : timer}`;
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
                        className="col-md-6 d-none d-md-block"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <img
                            src={CRM}
                            alt="Doctor Login"
                            className="img-fluid mt-3"
                            style={{
                                maxWidth: "85%",
                                maxHeight: "600px",
                                objectFit: "contain",
                            }}
                        />
                    </motion.div>

                    {/* Right Side Form */}
                    <motion.div
                        className="col-md-6"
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
                            <motion.div className="text-center mb-3" variants={fadeIn} custom={1}>
                                <img
                                    src={New_Logo}
                                    alt="Skillorea"
                                    className="img-fluid"
                                    style={{ maxWidth: "150px" }}
                                />
                            </motion.div>

                            <motion.h5 className="text-center fw-bold" style={{ color: "#143658" }} variants={fadeIn} custom={2}>
                                Welcome back!
                            </motion.h5>
                            <motion.h5 className="text-start small fw-bold mt-3" style={{ color: "#143658" }} variants={fadeIn} custom={3}>
                                Login
                            </motion.h5>

                            {/* Email Input */}
                                 <form onSubmit={confirm_otp.handleSubmit}>

                            <motion.div className="mb-3 auth-form" variants={fadeIn} custom={4}>
                                <label className="form-label small mb-4" style={{ color: "#143658" }}>
                                    Enter the One-Time Password (OTP) sent to your
                                    registered Phone Number.                                </label>
                                <label className="form-label small text-muted" style={{ color: "#143658" }}>
                                    OTP                            </label>
                                    <div id="otp" class="inputs d-flex flex-row justify-content-center mt-2">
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
                                                onPaste={(e) => handlePaste(e)}
                                                style={{ padding: "12px", width: "50px" }}
                                            />
                                        ))}
</div>
                            </motion.div>



                            <motion.button
                                className="btn mt-4"
                                style={{
                                    padding: '10px 20px',
                                    backgroundColor: '#170645',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '10px',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    cursor: 'pointer',
                                    width: '100%',
                                }}
                                variants={fadeIn}
                                custom={5}
                                onClick={handleSubmit}
                                disabled={otp.length < 6 || loading}
                            >
                              {loading ? "Loading..." : "Confirm Student"}  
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
        color: timer > 0 || resendLoading ? "#aaa" : "#170645",
        cursor: timer > 0 || resendLoading ? "not-allowed" : "pointer",
        pointerEvents: timer > 0 || resendLoading ? "none" : "auto",
      }}
      onClick={resendConfirmationCode}
    >
      {resendLoading ? "Submitting..." : "Resend OTP"}
      {timer > 0 && <span className="text-muted text-decoration-none ms-1">{formattedTime}</span>}
    </span>
                                <span className="text-muted small fw-semibold">
                                    New to Logger? <a href="/register" style={{ color: "#170645" }}>Sign Up</a>
                                </span>
                            </motion.div>

                            <motion.div className="d-flex align-items-center my-4" variants={fadeIn} custom={7}>
                                <div className="flex-grow-1 border-top"></div>
                                <span className="mx-2 text-muted small">OR</span>
                                <div className="flex-grow-1 border-top"></div>
                            </motion.div>

                            <motion.button
                                className="btn"
                                onClick={() => window.location.reload()}
                                style={{
                                    padding: '10px 20px',
                                    backgroundColor: '#170645',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '10px',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    cursor: 'pointer',
                                    width: '100%',
                                }}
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
                                    href="/login/customer_support"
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

export default Confirm_email;
