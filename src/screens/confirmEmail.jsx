import React, { useState, useEffect, useRef } from "react";
import New_Logo from "../assets/images/logos/new_logo.png";
import Auth_Img from "../assets/images/auth_images/auth_img.png";
import "../styles/auth.css";
import { toastSuccess, toastError } from "../utils/toastUtils";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { otp_verification_Schema } from "../utils/validationSchemas";
import { useNavigate } from "react-router-dom";
import { sendOtp, verifyOtp, resendOtp } from "../redux/student/studentSlice";
import { confirmRegistration, resend_Confirmation_Code } from "../api_services/apiService";





const OTPInput = ({ formik }) => {
    const inputsRef = useRef([]);

    const handleChange = (e, index) => {
        const value = e.target.value.replace(/\D/g, ""); // Only digits
        if (!value) return;

        const otpArray = formik.values.confirmationCode.split("");
        otpArray[index] = value;
        formik.setFieldValue("confirmationCode", otpArray.join(""));

        // Move to next input
        if (index < 5 && value) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace") {
            const otpArray = formik.values.confirmationCode.split("");
            otpArray[index] = "";
            formik.setFieldValue("confirmationCode", otpArray.join(""));
            if (index > 0) {
                inputsRef.current[index - 1]?.focus();
            }
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const paste = e.clipboardData.getData("text").slice(0, 6).replace(/\D/g, "");
        const otpArray = paste.split("");
        formik.setFieldValue("confirmationCode", otpArray.join(""));
    };


    return (
        <div
            style={{
                display: "flex",
                gap: "10px",
                width: "auto",
                justifyContent: "center",
                marginTop: "1rem",
            }}
            onPaste={handlePaste}
        >
            {Array(6)
                .fill("")
                .map((_, i) => (
                    <input
                        key={i}
                        type="text"
                        maxLength={1}
                        ref={(el) => (inputsRef.current[i] = el)}
                        value={formik.values.confirmationCode[i] || ""}
                        onChange={(e) => handleChange(e, i)}
                        onKeyDown={(e) => handleKeyDown(e, i)}
                        onBlur={formik.handleBlur}
                        className={`form-control form-control-lg otp-input ${formik.touched.confirmationCode &&
                            formik.errors.confirmationCode
                            ? "is-invalid"
                            : ""
                            }`}
                        style={{
                            width: "50px",
                            textAlign: "center",
                            fontSize: "24px",
                            border: "1px solid #143658",
                            backgroundColor: "transparent",
                        }}
                    />
                ))}
        </div>
    );
};


function Confirm_Account({ email }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {
        otp_loading,
        otp_error,
        verify_otp_loading,
        verify_otp_error,
        resend_otp_loading,
        resend_otp_error
    } = useSelector((state) => state.student);

    const [loading, setLoading] = useState(false);

    // Manage OTP form visibility
    const [showVerifyOtp, setShowVerifyOtp] = useState(false);

    // Resend OTP state & timer
    const [resendDisabled, setResendDisabled] = useState(true);
    // const [timer, setTimer] = useState(60);
    const timerRef = useRef(null);

    // Function to start the timer
    const startResendTimer = () => {
        setResendDisabled(true);
        setTimer(60);

        if (timerRef.current) {
            clearInterval(timerRef.current);
        }

        timerRef.current = setInterval(() => {
            setTimer((prev) => {
                if (prev === 1) {
                    clearInterval(timerRef.current);
                    setResendDisabled(false);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    // Cleanup timer on unmount
    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, []);

    // send otp verification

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

    // Verify OTP verification

    const inputRefs = Array.from({ length: 6 }, () => useRef(null));
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);

    // Handle input change
    const handleInput = (e, index) => {
        const value = e.target.value;
        if (!/^\d?$/.test(value)) return; // Allow only numbers

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        verify_otp_formik.setFieldValue("otp", newOtp.join(""));

        // Move to next input field
        if (value && index < 5) inputRefs[index + 1].current.focus();
    };

    // Resend Confirmation Code
    const resendConfirmationCode_old = async () => {
        const formData = new FormData();
        formData.append("email", email);
        try {
            const response = await resend_Confirmation_Code(formData);
            if (response.data.statusCode === 201) {
                toastSuccess(response.message);
            } else {
                toastSuccess(response.message);
            }
        } catch (error) {
            console.error("🚨 Unexpected Error:", error);
        }
    }

    const resendConfirmationCode = async () => {
    const formData = new FormData();
    formData.append("email", email);

    try {
      const response = await resend_Confirmation_Code(formData);
      if (response.data.statusCode === 201) {
        toastSuccess(response.message);
      } else {
        toastSuccess(response.message);
      }

      // Start timer after successful send
      setDisabled(true);
      setTimer(30); // reset timer just in case

    } catch (error) {
      console.error("🚨 Unexpected Error:", error);
      setDisabled(true);
      toastError(error.error || "Something went wrong. Please try again.");
    }
  };


    // Handle backspace navigation
    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs[index - 1].current.focus();
        }
    };

    const verify_otp_formik = useFormik({
        initialValues: { otp: "", confirmationCode: "" },
        validationSchema: otp_verification_Schema,
        onSubmit: async (values, { resetForm }) => {

            try {
                setLoading(true)
                const result = await confirmRegistration(values)

                if (result.statusCode === 201) {

                    toastSuccess(response.message);

                    setTimeout(() => {
                        navigate("/login");
                        setLoading(false)
                    }, 2000); // 2-second delay for the toast to display                     
                } else if (statusCode === 400) {
                     setLoading(false)
                    toastError(result.message);
                }


            } catch (error) {
                console.error("🚨 Unexpected Error:", error);
                toastError("Something went wrong. Please try again.");
                 setLoading(false)
            }finally{
                setLoading(false)
            }
        },
    });





    // Resend OTP function
    const handleResendOtp = async () => {
        try {
            setResendDisabled(true);
            const confirmationCode = confirm_otp.values.confirmationCode;
            const result = await dispatch(resendOtp(confirmationCode));
            if (resendOtp.fulfilled.match(result)) {
                const { statusCode, message, token, student } = result.payload;
                if (statusCode === 201) {
                    toastSuccess(message);
                    startResendTimer();
                    clearOtp();

                } else {
                    toastError(message || "Failed to Login student.");
                    setResendDisabled(false);
                }
            } else {
                toastError("Failed to resend OTP.");
                setResendDisabled(false);
            }
        } catch (error) {
            toastError("Something went wrong.");
            setResendDisabled(false);
        }
    };

    const clearOtp = () => {
        setOtp(Array(otp.length).fill("")); // Reset OTP state
        inputRefs.forEach(ref => ref.current && (ref.current.value = "")); // Clear input fields
    };

        // OTP BOX
const [disabled, setDisabled] = useState(false);
const [timer, setTimer] = useState(30);
 // Start countdown when button is disabled
  useEffect(() => {
    let interval;
    if (disabled) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setDisabled(false);
            return 30; // reset timer
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [disabled]);


    return (
        <div className="container-fluid">
            <div className="row">
                {/* Left Section */}
                <div className="col-lg-6 col-md-6 auth_bg p-5">
                    <div className="d-flex">
                        <p className="text-white fs-2 mb-0">
                            Unlock the Future of Education
                            <br />
                            with <span className="fw-bold fs-1">Skillorea...</span>
                        </p>
                    </div>
                    <div className="d-flex justify-content-center align-items-center h-100">
                        <img src={Auth_Img} alt="auth_img" className="img-fluid w-50" />
                    </div>
                </div>

                {/* Right Section */}
                <div className="col-lg-6 col-md-6">
                    <div className="d-flex justify-content-center">
                        <img src={New_Logo} alt="logo" className="logo mt-3" />
                    </div>
                    <p className="text-center fw-bold fs-1" style={{ color: "#170645" }}>Welcome Back!</p>

                    {/* Send Otp Form Section */}
                    <div className="container col-lg-7 col-md-12">

                        <div className="login-container mt-5">
                            {/* Send OTP Form (Shown Initially) */}
                            {!showVerifyOtp && (
                                <form onSubmit={confirm_otp.handleSubmit}>
                                    {/* <p>Enter your E-mail address / Phone Number to login</p> */}
                                    <div>
                                        <p className="text-muted">Enter the Confirmation Code</p>
                                        {/* <input
                                                    type="text"
                                                    name="confirmationCode"
                                                    className={`form-control form-control-lg ${
                                                        confirm_otp.touched.confirmationCode &&
                                                        confirm_otp.errors.confirmationCode
                                                            ? "is-invalid"
                                                            : ""
                                                    }`}
                                                    value={confirm_otp.values.confirmationCode}
                                                    onChange={confirm_otp.handleChange}
                                                    onBlur={confirm_otp.handleBlur}
                                                    placeholder="Enter your mobile number"
                                                    style={{
                                                        backgroundColor: "transparent",
                                                        border: "1px solid #143658",
                                                    }}
                                                /> */}
                                        <OTPInput formik={confirm_otp} />


                                        {confirm_otp.touched.confirmationCode &&
                                            confirm_otp.errors.confirmationCode && (
                                                <div className="invalid-feedback-error">
                                                    {confirm_otp.errors.confirmationCode}
                                                </div>
                                            )}
                                        <div className="text-center mt-4">
                                            <button
                                                type="submit"
                                                className="btn btn-custom w-100 mt-2"
                                                disabled={loading}
                                            >

                                                {loading ? "Submitting..." : "Submit"}
                                            </button>
                                        </div>



                                    </div>


                                </form>
                            )}

{/* <button
  onClick={resendConfirmationCode}
  style={{ backgroundColor: "transparent", border: "1px solid #143658" , color: "#143658" }}
  className="btn btn-outline-primary btn-sm mt-2"
>
  Resend Confirmation
</button> */}

<button
      onClick={resendConfirmationCode}
      disabled={disabled}
      style={{
        backgroundColor: "transparent",
        border: "1px solid #143658",
        color: "#143658",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
      }}
      className="btn btn-outline-primary btn-sm mt-2"
    >
      {disabled ? `Resend in ${timer}s` : "Resend Confirmation"}
    </button>




                        </div>


                    </div>



                    {/* Footer */}

                </div>
            </div>
        </div>
    );
}

export default Confirm_Account;
