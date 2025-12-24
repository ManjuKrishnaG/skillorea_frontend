import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import New_Logo from "../../../assets/images/logos/new_logo.png";
import Auth_Img from "../../../assets/images/auth_images/auth_admin_img.png";
import "../../../styles/auth.css";
import "../../../styles/custom.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { useFormik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { loginSuperAdmin } from '../../../redux/student/superAdminActions';
// validation schema
import { superadmin_login_validation_Schema}
  from '../../../../src/utils/validationSchemas';

// Register modal
import RegisterModal from "../../../components/superadmin/RegisterModal";

import { toastSuccess, toastError } from '../../../utils/toastUtils';
import { Eye, EyeOff } from "lucide-react";


const SuperAdminLoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
   const [passwordVisible, setPasswordVisible] = useState(false);
   
   const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
};

const { loading, error, reg_loading, reg_error, forgotPassword_loading, forgotPassword_error } = useSelector((state) => state.student);


  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/superadmin/dashboard");
  };

  
      const dispatch = useDispatch();

      const login_formik = useFormik({
        initialValues: { email: '', password: '' },
        validationSchema: superadmin_login_validation_Schema,
        onSubmit: async (values, { resetForm }) => {
            try {
                const result = await dispatch(loginSuperAdmin(values));
    
                if (loginSuperAdmin.fulfilled.match(result)) {
                    if (result.payload.statusCode === 200) {
                        resetForm();
    
                        // Assign token before decoding
                        const token = result.payload.token; 
                        if (!token) {
                            toastError("Invalid login response, missing token.");
                            return;
                        }
    
                        // Decode JWT token to get role
                        const tokenPayload = JSON.parse(atob(token.split('.')[1])); 
                        const userRole = tokenPayload.role;
                        const userId = tokenPayload.userId // Extract role from token
    
                        // Store token in localStorage
                       
                      if (userRole === "Admin") {
                          toastSuccess("Admin login successful!");
                      } else if (userRole === "Super Admin") {
                          toastSuccess("Super Admin login successful!");
                      } else {
                          toastSuccess("Welcome to the dashboard!");
                      }
    
                        setTimeout(() => {
                            // Redirect based on role
                            if (userRole === "Admin") {
                                navigate('/superadmin/dashboard'); // Redirect to admin dashboard
                            } else if (userRole === "Super Admin") {
                                navigate('/superadmin/dashboard'); // Redirect to superadmin dashboard
                            } else {
                                navigate('/dashboard'); // Default fallback route
                            }
    
                            dispatch(setLoading(false));
                        }, 2000); // 2-second delay for the toast to display
                    } else if (result.payload.statusCode === 400) {
                        toastError(result.payload.message || 'Something went wrong. Please try again.');
                    } else if (result.payload.statusCode === 500) {
                        toastError(result.payload.message || 'Something went wrong. Please try again.');
                    } else {
                        toastError(result.payload.message || 'Failed to Login student.');
                    }
                } else if (loginSuperAdmin.rejected.match(result)) {
                    const { statusCode, message } = result.payload;
                    if (statusCode && statusCode !== 201) {
                        toastError(message || 'Failed to register student.');
                    }
                }
            } catch (error) {
                console.error('Unexpected Error:', error);
                toastError('Something went wrong. Please try again.');
            }
        }
    });
    


  // Functions to open and close the modal
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-6 col-md-6 auth_bg d-flex flex-column align-items-center p-5">
            <div className="text-center text-lg-start">
              <p className="text-white fs-2 mb-4">
                Unlock the Future of Education
                <br />
                with <span className="fw-bold fs-1">Skillorea...</span>
              </p>
            </div>
            <div className="d-flex justify-content-center align-items-center">
                <img src={Auth_Img} alt="auth_img" className="img-fluid w-100 w-md-75 w-lg-50" style={{ maxWidth: '500px', objectFit: 'contain' }}
                />
            </div>
          </div>

          <div className="col-lg-6 col-md-6 d-flex flex-column align-items-center">
            <div className="d-flex justify-content-center">
                <img src={New_Logo} alt="logo" className="logo mt-3" />
            </div>

            <p className="text-center fw-bold fs-3" style={{ color: "#170645" }}>
              Welcome Back!
            </p>

            <div className="container col-xl-7 col-lg-9 col-md-12">
              <div className="login-container">
              <form onSubmit={login_formik.handleSubmit}>
                                    <div className="mb-2">
                                        <label htmlFor="email" className="form-label text-muted small" style={{ marginBottom: "4px" }}>
                                            E-mail address
                                        </label>
                                        <input
                                            type="email"
                                            className={`form-control form-control-lg ${login_formik.touched.email && login_formik.errors.email
                                                ? "is-invalid"
                                                : ""
                                                }`}
                                            id="student_email"
                                            placeholder="Enter E-Mail Address"
                                            {...login_formik.getFieldProps('email')}
                                        />
                                        {login_formik.touched.student_email && login_formik.errors.student_email && (
                                            <div className="invalid-feedback-error">{login_formik.errors.email}</div>
                                        )}
                                    </div>
                                    <div className="mb-2">
                                        <label htmlFor="password" className="form-label text-muted small" style={{ marginBottom: "4px" }}>
                                            Password
                                        </label>
                                        <div className="input-group">
                                            <input
                                                type={passwordVisible ? "text" : "password"}
                                                className={`form-control form-control-lg ${login_formik.touched.password && login_formik.errors.password ? "is-invalid" : ""
                                                    }`}
                                                id="password"
                                                placeholder="Enter your password"
                                                style={{
                                                    borderTopLeftRadius: "10px",
                                                    borderBottomLeftRadius: "10px",
                                                    borderRight: "none",
                                                    border: "1px solid #170645",
                                                    backgroundColor: "#fffefe",
                                                }}
                                                {...login_formik.getFieldProps('password')}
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
                                               {passwordVisible ? <EyeOff size={20} /> : <Eye size={20} />}
                                            </span>
                                        </div>
                                        {login_formik.touched.password && login_formik.errors.password && (
                                            <div className="invalid-feedback-error">{login_formik.errors.password}</div>
                                        )}
                                    </div>


                                    <button type="submit" className="btn btn-custom w-100 mt-2" disabled={loading}>
                                        {loading ? 'Submitting...' : 'SIGN IN'}
                                    </button>
                                    {error && <div style={{ color: 'red' }} aria-live="polite">{error}</div>}


                                </form>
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
              <span className="divider-vertical mx-2"></span>
              <a
                href="/login"
                className="text-decoration-none small"
                style={{ color: "#170645" }}
              >
                Student Login
              </a>
            </footer>
          </div>
        </div>
      </div>
       {/* Register Modal */}
       <RegisterModal isOpen={isModalOpen} closeModal={closeModal} />
    </>
  );
};

export default SuperAdminLoginScreen;
