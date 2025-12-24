import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import Background from "../../assets/images/auth_images/auth_img.png";
import New_Logo from "../../assets/images/logos/new_logo.png";
import CRM from "../../assets/images/auth_images/auth_img.png";
import "../../styles/auth.css";
import "../../styles/custom.css";
import { useDispatch, useSelector } from "react-redux";
import { login_with_mobile_otp } from "../../redux/student/studentSlice";
import { useFormik } from "formik";
import { toastError, toastSuccess } from "../../utils/toastUtils";
import { login_with_mobile_otp_validationSchema } from "../../utils/validationSchemas";
import { useNavigate } from "react-router-dom";
function Student_Login_With_Otp() {
  const [showPassword, setShowPassword] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const { loading, error, studentData } = useSelector((state) => state.student);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2 },
    }),
  };

  const login_formik = useFormik({
    initialValues: { phoneNumber: "" },
    validationSchema: login_with_mobile_otp_validationSchema,
    onSubmit: async (values, { resetForm }) => {
      const result = await dispatch(login_with_mobile_otp(values));
      console.log("result", result);
      if (login_with_mobile_otp.fulfilled.match(result)) {
        toastSuccess(result.payload?.message);
        navigate("/login-with-otp/otp", {
          state: {
            username: result.payload?.username,
            cognitoSession: result.payload?.cognitoSession,
            phoneNumber: values.phoneNumber,
          },
        });
      } else if (login_with_mobile_otp.rejected.match(result)) {
        toastError(result.payload || "Something went wrong. Please try again.");
        // resetForm()
      }
    },
  });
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

              {/* <motion.h5
                className="text-center fw-bold"
                style={{ color: "#143658" }}
                variants={fadeIn}
                custom={2}
              >
                Welcome back!
              </motion.h5> */}
              {/* <motion.h5
                className="text-start small fw-bold mt-3"
                style={{ color: "#143658" }}
                variants={fadeIn}
                custom={3}
              >
                Login
              </motion.h5> */}

              {/* Email Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  login_formik.handleSubmit(e);
                }}
              >
                <motion.div
  className="mb-2 mt-3 auth-form"
  variants={fadeIn}
  custom={2}
>
  <label
    className="form-label small mb-3"
    style={{ color: "#143658" }}
  >
    Enter your Mobile Number to login
  </label>
  <br />
  <label
    className="form-label small text-muted"
    style={{ color: "#143658" }}
  >
    Mobile number <span className="text-danger">*</span>
  </label>

  <div className="input-group">
    <span className="input-group-text">+91</span>
    <input
      type="text"
      className={`form-control ${
        login_formik.touched.phoneNumber &&
        login_formik.errors.phoneNumber
          ? "is-invalid"
          : ""
      }`}
      placeholder="Enter Your Mobile Number"
      {...login_formik.getFieldProps("phoneNumber")}
      onInput={(e) => {
        // Remove non-numeric characters
        e.target.value = e.target.value.replace(/[^0-9]/g, "");
        // Prevent entering more than 10 digits
        if (e.target.value.length > 10) {
          e.target.value = e.target.value.slice(0, 10);
        }
      }}
      autoComplete="tel"
    />
  </div>

  {login_formik.touched.phoneNumber &&
    login_formik.errors.phoneNumber && (
      <div className="invalid-feedback-error">
        {login_formik.errors.phoneNumber}
      </div>
    )}
</motion.div>

                <motion.button
                  className="btn btn-custom w-100 mt-4"
                 
                  disabled={loading}
                  variants={fadeIn}
                  custom={3}
                  type="submit"
                >
                  {loading ? "Loading..." : "Get OTP"}
                </motion.button>
                {/* {error && (
                        <div style={{ color: "red" }} aria-live="polite">
                          {error}
                        </div>
                      )} */}
              </form>

              <motion.div
                className="text-center mt-4 d-flex justify-content-end align-items-center"
                variants={fadeIn}
                custom={4}
              >
                <span className="text-muted small fw-semibold">
                  New to Skillorea?{" "}
                  <a href="/register" className="text-decoration-none" style={{ color: "#170645" }}>
                    Sign Up
                  </a>
                </span>
              </motion.div>

              <motion.div
                className="d-flex align-items-center my-4"
                variants={fadeIn}
                custom={5}
              >
                <div className="flex-grow-1 border-top"></div>
                <span className="mx-2 text-muted small">OR</span>
                <div className="flex-grow-1 border-top"></div>
              </motion.div>

              <motion.button
                className="btn btn-custom"
                onClick={() => (window.location.href = "/login")}
                
                variants={fadeIn}
                custom={6}
              >
                Sign In with Password
              </motion.button>

              <motion.footer
                className="footer d-flex justify-content-center py-3 mt-md-0 mt-lg-2 mt-xl-2"
                variants={fadeIn}
                custom={7}
              >
                <motion.a
                  href="/login/customer-support"
                  className="text-decoration-none me-3 small"
                  style={{ color: "#170645" }}
                  variants={fadeIn}
                  custom={8}
                >
                  Customer Support
                </motion.a>
                <span className="divider-vertical mx-2"></span>
                <motion.a
                  href="/terms-condition"
                  className="text-decoration-none small"
                  style={{ color: "#170645" }}
                  variants={fadeIn}
                  custom={9}
                >
                  Terms of Service
                </motion.a>
              </motion.footer>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Student_Login_With_Otp;
