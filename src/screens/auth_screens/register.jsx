import React, { useState } from "react";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import New_Logo from "../../assets/images/logos/new_logo.png";
import CRM from "../../assets/images/auth_images/auth_img.png";
import "../../styles/auth.css";
import "../../styles/custom.css";
import { reg_students } from "../../redux/student/studentSlice";
import { useFormik } from "formik";
import { studentRegistrationSchema } from "../../utils/validationSchemas";
import { toastSuccess, toastError } from "../../utils/toastUtils";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Confirm_Account from "../confirmEmail2";
import { FaSpinner } from "react-icons/fa";

function Student_Register() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showConfirmAccount, setShowConfirmAccount] = useState(false);
  const [reg_processing, set_reg_processing] = useState(false);
  const [cognitoSession, setCognitoSession] = useState("");

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2 },
    }),
  };
  const MotionLink = motion(Link);

  const student_formik = useFormik({
    initialValues: {
      first_name: "",
      second_name: "",
      student_email: "",
      password: "",
      student_mobile_number: "",
      terms_and_conditions: "",
    },
    validationSchema: studentRegistrationSchema,

    onSubmit: async (values, { resetForm }) => {
      try {
        // Merge latest values from main formik (if needed)
        set_reg_processing(true);
        const currentValues = {
          student_first_name: student_formik.values.first_name,
          student_last_name: student_formik.values.second_name,
          student_email: student_formik.values.student_email,
          password: student_formik.values.password,
          student_mobile_number: student_formik.values.student_mobile_number,
          terms_and_conditions: true,
        };

        const result = await dispatch(reg_students(currentValues));
        console.log("result, ", result);
        if (reg_students.fulfilled.match(result)) {
          console.log("result.payload, ", result.payload);
          const { statusCode, message, cognitoSession } = result.payload;
          if (statusCode === 201) {
            toastSuccess(message || "Student registration successful!");
            setShowConfirmAccount(true);
            set_reg_processing(false);
            setCognitoSession(cognitoSession);
            return;
          } else if (statusCode === 400 || statusCode === 500) {
            set_reg_processing(false);
            toastError(message || "Something went wrong. Please try again.");
          } else {
            set_reg_processing(false);
            toastError(message || "Unknown error occurred.");
          }
        } else if (reg_students.rejected.match(result)) {
          set_reg_processing(false);
          toastError(result.payload || "Registration failed.");
        }
      } catch (error) {
        // console.error("Unexpected Error:", error);
        set_reg_processing(false);
        toastError("Something went wrong. Please try again.");
      }
    },
  });

  return (
    <>
      {showConfirmAccount ? (
        <>
          <Confirm_Account
            email={student_formik.values.student_email}
            cognitoSession={cognitoSession}
            setCognitoSession={setCognitoSession}
          />
        </>
      ) : (
        <></>
      )}

      <div
        className="d-flex auth_bg align-items-center min-vh-100 w-100"
        style={{ overflowX: "hidden" }}
      >
        {/* <div className="auth_overlay"></div> */}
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
                className="card px-3 px-md-3 px-lg-5 py-4 py-md-3 shadow-lg auth-card"
                style={{
                  maxWidth: "500px",
                  borderRadius: "10px",
                }}
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    transition: { delay: 0.2 },
                  },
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

                <form onSubmit={student_formik.handleSubmit}>
                  {/* First Name */}
                  <motion.div
                    className="mb-3 mb-md-2 auth-form"
                    variants={fadeIn}
                    custom={3}
                  >
                    <label
                      className="form-label small text-muted"
                      style={{ color: "#143658" }}
                    >
                      First Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter First Name"
                      name="first_name"
                      maxLength={200}
                      value={student_formik.values.first_name}
                      onChange={(e) => {
                        const onlyLetters = e.target.value.replace(
                          /[^a-zA-Z\s]/g,
                          ""
                        );
                        student_formik.setFieldValue("first_name", onlyLetters);
                      }}
                      onBlur={student_formik.handleBlur}
                    />
                    {student_formik.touched.first_name &&
                      student_formik.errors.first_name && (
                        <small className="text-danger">
                          {student_formik.errors.first_name}
                        </small>
                      )}
                  </motion.div>

                  {/* Last Name */}
                  <motion.div
                    className="mb-3 mb-md-2 auth-form"
                    variants={fadeIn}
                    custom={3}
                  >
                    <label
                      className="form-label small text-muted"
                      style={{ color: "#143658" }}
                    >
                      Last Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Last Name"
                      name="second_name"
                      maxLength={200}
                      value={student_formik.values.second_name}
                      onChange={(e) => {
                        const onlyLetters = e.target.value.replace(
                          /[^a-zA-Z\s]/g,
                          ""
                        );
                        student_formik.setFieldValue(
                          "second_name",
                          onlyLetters
                        );
                      }}
                      onBlur={student_formik.handleBlur}
                    />
                    {student_formik.touched.second_name &&
                      student_formik.errors.second_name && (
                        <small className="text-danger">
                          {student_formik.errors.second_name}
                        </small>
                      )}
                  </motion.div>

                  {/* Email */}
                  <motion.div
                    className="mb-3 mb-md-2 auth-form"
                    variants={fadeIn}
                    custom={4}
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
                      placeholder="Enter Email Address"
                      name="student_email"
                      value={student_formik.values.student_email}
                      onChange={student_formik.handleChange}
                      onBlur={student_formik.handleBlur}
                    />
                    {student_formik.touched.student_email &&
                      student_formik.errors.student_email && (
                        <small className="text-danger">
                          {student_formik.errors.student_email}
                        </small>
                      )}
                  </motion.div>

                  {/* Mobile Number */}
                  <motion.div
                    className="mb-3 mb-md-2 auth-form"
                    variants={fadeIn}
                    custom={5}
                  >
                    <label
                      className="form-label small text-muted"
                      style={{ color: "#143658" }}
                    >
                      Mobile number <span className="text-danger">*</span>
                    </label>

                    <div className="input-group">
                      <span
                        className="input-group-text bg-white align-items-center"
                        style={{ fontSize: "1rem", padding: "0.5rem 0.75rem" }}
                      >
                        <img
                          src="/assets/images/flag.png"
                          className="me-1"
                          style={{ width: "20px" }}
                          alt=""
                        />
                        +91
                      </span>
                      <input
                        type="tel"
                        className="form-control"
                        placeholder="Enter Mobile number"
                        name="student_mobile_number"
                        value={student_formik.values.student_mobile_number}
                        onChange={(e) => {
                          const digitsOnly = e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10);
                          student_formik.setFieldValue(
                            "student_mobile_number",
                            digitsOnly
                          );
                        }}
                        onBlur={student_formik.handleBlur}
                        maxLength={10}
                      />
                    </div>

                    {student_formik.touched.student_mobile_number &&
                      student_formik.errors.student_mobile_number && (
                        <small className="text-danger">
                          {student_formik.errors.student_mobile_number}
                        </small>
                      )}
                  </motion.div>

                  {/* Password */}
                  <motion.div
                    className="mb-3 mb-md-2 auth-form"
                    variants={fadeIn}
                    custom={6}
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
                        className="form-control"
                        placeholder="Enter Password"
                        name="password"
                        value={student_formik.values.password}
                        onChange={student_formik.handleChange}
                        onBlur={student_formik.handleBlur}
                        maxLength={256}
                      />
                      <span
                        className="input-group-text bg-white"
                        style={{ cursor: "pointer" }}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? "👁️" : "🙈"}
                      </span>
                    </div>
                    {student_formik.touched.password &&
                      student_formik.errors.password && (
                        <small className="text-danger">
                          {student_formik.errors.password}
                        </small>
                      )}
                  </motion.div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    className="btn btn-custom w-100 mt-2"
                    variants={fadeIn}
                    custom={7}
                    disabled={reg_processing}
                    onClick={(e) => {
                      e.preventDefault();
                      student_formik.handleSubmit();
                    }}
                  >
                    {reg_processing ? (
                      <>
                        <FaSpinner className="animate-spin mx-2" />
                        Processing...
                      </>
                    ) : (
                      "Register"
                    )}
                  </motion.button>

                  {/* Footer Links */}
                  <motion.div
                    className="d-flex justify-content-end align-items-center mt-3 mt-md-2 small"
                    variants={fadeIn}
                    custom={8}
                  >
                    <div>
                      Existing Logger?{" "}
                      <Link
                        to="/login"
                        className="fw-bold text-decoration-none"
                        style={{ color: "#1C0140" }}
                      >
                        Sign In
                      </Link>
                    </div>
                  </motion.div>

                  <motion.footer
                    className="footer d-flex justify-content-center py-3 py-md-2 mt-md-0 mt-lg-2 mt-xl-2"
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
                </form>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Student_Register;
