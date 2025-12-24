import React, { useState } from "react";

const RegisterModal = ({ isOpen, closeModal }) => {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    studentName: "",
    email: "",
    studentMobile: "",
    parentMobile: "",
    studentGrade: "",
    studentBoard: "",
    password: "",
    rememberMe: false,
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handlePasswordToggle = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    closeModal(); // Close modal after form submission
  };

  return (
    <div className="modal fade show" style={{ display: "block", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
      <div className="modal-dialog my-1">
        <div className="modal-content">
          <div className="modal-body">
            <div className="container">
              <form onSubmit={handleSubmit}>
                <div class="d-flex justify-content-end">
                  <button type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    onClick={closeModal}></button>
                </div>
                {/* Title */}
                <div className="d-flex flex-column align-items-center mb-3">
                  <div className="col-10 mb-1">
                    <label htmlFor="studentName" className="form-label text-dark fw-semibold">
                      Superadmin Register
                    </label>
                    <hr />
                  </div>

                  {/* User Name */}
                  <div className="col-10 mb-1">
                    <label htmlFor="studentName" className="form-label text-muted small">
                      User Name
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg mx-auto"
                      id="studentName"
                      name="studentName"
                      placeholder="Enter Student Name"
                      value={formData.studentName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="col-10 mb-1">
                    <label htmlFor="email" className="form-label text-muted small">
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control form-control-lg mx-auto"
                      id="email"
                      name="email"
                      placeholder="Enter Email Address"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  {/* Mobile number */}
                  <div className="col-10 mb-1">
                    <label htmlFor="studentMobile" className="form-label text-muted small">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      className="form-control form-control-lg mx-auto"
                      id="studentMobile"
                      name="studentMobile"
                      placeholder="Enter Mobile Number"
                      value={formData.studentMobile}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  {/* Gender */}
                  <div className="col-10 mb-1">
                    <label htmlFor="gender" className="form-label text-muted small">
                      Gender
                    </label>
                    <select
                      id="gender"
                      className="form-select form-select-lg"
                      style={{
                        border: "1px solid #170645",
                        borderRadius: "10px",
                        fontSize: "15px",
                        padding: "10px",
                      }}
                    >
                      <option value="" disabled selected>
                        Select Gender
                      </option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>


                  {/* Password */}
                  <div className="col-10 mb-1">
                    <label htmlFor="password" className="form-label text-muted small">
                      Password
                    </label>
                    <div className="input-group mx-auto">
                      <input
                        type={showPassword ? "text" : "password"}
                        className="form-control form-control-lg"
                        id="password"
                        name="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                      />
                      <span
                        className="input-group-text bg-white"
                        id="togglePassword"
                        style={{ cursor: "pointer" }}
                        onClick={handlePasswordToggle}
                      >
                        <i className={`fa ${showPassword ? "fa-eye-slash" : "fa-eye"}`} />
                      </span>
                    </div>
                  </div>

                  <div className="d-flex justify-content-evenly align-content-center w-100">
                    <div className="align-content-center mt-3">
                      <a href="#" className="text-decoration-none small text-muted"
                        onClick={(e) => {
                          e.preventDefault(); // Prevent default navigation
                          closeModal(); // Close the modal
                        }}> Existing Logger? <span className="fw-semibold" style={{ color: "#170645" }}>Sign In</span>
                      </a>
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                      <button type="submit" className="btn btn-custom w-50 mt-3" style={{ fontSize: "14px" }}>
                        SIGN UP
                      </button>
                    </div>
                  </div>

                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterModal;
