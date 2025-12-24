import React, { useEffect, useRef, useState } from "react";
import Navbar from "../../layouts/super_admin_layouts/navbar.jsx";
import "../../styles/super_admin/dashboard.css";
import { Modal, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { toastSuccess, toastError } from "../../utils/toastUtils";
import { useDispatch, useSelector } from "react-redux";
import { vendor_mou_new_form } from "../../redux/super_admin/vendorSlice.js";
import Sidebar from "../../layouts/sidebar.jsx";

const Mou_Add_Form = () => {
  const dispatch = useDispatch();

  const [isToggled, setIsToggled] = useState(false);
  const [signaturePreview, setSignaturePreview] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [agreeChecked, setAgreeChecked] = useState(false);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const handleSignatureUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSignaturePreview(imageUrl);
    }
  };

  const [showModal, setShowModal] = useState(false);

  const [formValues, setFormValues] = useState({
    date: "",
    organization: "",
    academy_name: "",
    signingAuthority_Name: "",
    designation: "",
    mobile_number: "",
    email: "",
    address: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleShow = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  const handleSubmit = async () => {
    handleClose(); // Close the modal

    try {
      const formData = new FormData();
      formData.append("date", formValues.date);
      formData.append("organization", formValues.organization);
      formData.append("academy_name", formValues.academy_name);
      formData.append(
        "signingAuthority_Name",
        formValues.signingAuthority_Name
      );
      formData.append("designation", formValues.designation);
      formData.append("mobile_number", formValues.mobile_number);
      formData.append("email", formValues.email);
      formData.append("address", formValues.address);
      formData.append("user_id", user?.id || "");
      formData.append("refered_by_name", formValues.refered_by_name || "");
      formData.append(
        "refered_by_academyname",
        formValues.refered_by_academyname || ""
      );

      const response = await dispatch(vendor_mou_new_form(formData));
      console.log(response.payload, "API response");

      if (vendor_mou_new_form.fulfilled.match(response)) {
        toastSuccess(
          response.payload.data.message || "MoU created successfully!"
        );
        navigate("/superadmin/mou/preview", {
          state: {
            id: response.payload.data.vendor_id, // or whatever ID you want to pass
          },
        });
      } else if (vendor_mou_new_form.rejected.match(response)) {
        console.log(response.payload.message, "redddddd");
        toastError(response.payload.message || "Failed to create MoU.");
      }
    } catch (error) {
      console.error("API error:", error);
      toastError("Something went wrong while creating MoU.");
    }
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="d-flex align-items-center justify-content-between mb-4">
                <h5 className="fw-bold">
                  MEMORANDUM OF UNDERSTANDING (MOU) Form
                </h5>
                <Link
                  to="/superadmin/mou/list"
                  className="small text-decoration-none rounded-2 py-1 small fw-semibold"
                  style={{ color: "#170645" }}
                >
                  <span data-translate>
                    <i class="fa-solid fa-arrow-left me-1"></i> Back
                  </span>
                </Link>
              </div>

              <form>
                <div className="row gy-3 gx-5">
                  {[
                    { label: "Date", key: "date" },
                    { label: "Organization", key: "organization" },
                    { label: "Academy Name", key: "academy_name" },
                    {
                      label: "Signing Authority Name",
                      key: "signingAuthority_Name",
                    },
                    { label: "Designation", key: "designation" },
                    { label: "Mobile Number", key: "mobile_number" },
                    { label: "Email Address", key: "email" },
                    { label: "Refered By Name", key: "refered_by_name" },
                    {
                      label: "Refered By Academy Name",
                      key: "refered_by_academyname",
                    },
                  ].map((field, i) => (
                    <div className="col-7 d-flex align-items-center" key={i}>
                      <label className="form-label col-4 fw-semibold small">
                        {field.label}
                        {field.label !== "Refered By Name" &&
                          field.label !== "Refered By Academy Name" && (
                            <span className="text-danger fs-6">*</span>
                          )}
                      </label>

                      <span className="mx-3">:</span>
                      <input
                        type={field.label === "Date" ? "date" : "text"}
                        className="custom-input w-100"
                        name={field.key}
                        value={formValues[field.key]}
                        onChange={handleChange}
                      />
                    </div>
                  ))}

                  {/* Address Field */}
                  <div className="col-7 d-flex">
                    <label className="form-label col-4 fw-semibold">
                      Address <span className="text-danger fs-6">*</span>
                    </label>
                    <span className="mx-3">:</span>
                    <textarea
                      className="custom-input w-100"
                      style={{ border: "1px solid #a0a0a0" }}
                      rows="3"
                      name="address"
                      value={formValues.address}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>

                {/* Checkbox */}
                <div className="col-7 d-flex align-items-start my-3">
                  <input
                    type="checkbox"
                    id="agree"
                    className="me-2 mt-1"
                    checked={agreeChecked}
                    onChange={(e) => setAgreeChecked(e.target.checked)}
                  />
                  <label htmlFor="agree" className="small">
                    By continuing, you accept our Terms & Conditions and Privacy
                    Policy.
                  </label>
                </div>

                {/* Submit Button */}
                <div className="col-7 text-start">
                  <motion.button
                    disabled={!agreeChecked}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn px-4 py-2"
                    type="button"
                    style={{
                      padding: "10px 0",
                      width: "120px",
                      backgroundColor: "#06103B",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: agreeChecked ? "pointer" : "not-allowed",
                    }}
                    onClick={handleShow}
                  >
                    Submit
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
      <Modal
        show={showModal}
        onHide={handleClose}
        centered
        contentClassName="border-0 rounded-3 shadow-sm text-center"
      >
        <Modal.Body
          className="rounded-3 py-3"
          style={{
            background: "linear-gradient(to bottom, #f0f4ff, #fff9ec)",
          }}
        >
          <p className="fw-semibold mt-2 mb-4">
            Would you like to proceed with the <br /> submit action?
          </p>
          <div className="d-flex justify-content-center gap-3 mb-4">
            <Button
              variant="outline-primary"
              style={{
                padding: "10px 0",
                width: "120px",
                backgroundColor: "white",
                color: "#111",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: "pointer",
              }}
              onClick={handleClose}
            >
              No
            </Button>
            <Button
              variant="dark"
              style={{
                padding: "10px 0",
                width: "120px",
                backgroundColor: "#06103B",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: "pointer",
              }}
              onClick={handleSubmit}
            >
              Yes
            </Button>
          </div>
        </Modal.Body>
      </Modal>
      {/* Internal CSS */}
      <style>
        {`
          .custom-input {
            border: 1px solid #0c0844;
            border-radius: 8px;
            padding: 8px 12px;
            outline: none;
            transition: 0.3s ease;
          }

          .custom-input:focus {
            border-color: #2206bb;
            box-shadow: 0 0 0 0.15rem rgba(30, 0, 255, 0.1);
          }

          .btn-dark {
            background-color: #0c0844;
            border: none;
            border-radius: 10px;
          }

          .btn-dark:hover {
            background-color: #1c168c;
          }
        `}
      </style>
    </div>
  );
};

export default Mou_Add_Form;
