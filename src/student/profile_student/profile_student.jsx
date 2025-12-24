import React, { useState, useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { Tab, Nav, Row, Col, Button, Modal } from "react-bootstrap";
import {
  get_student_profile_data_api,
  get_verify_email_id,
  get_verify_mobile_number,
  verify_email_otp,
  verify_mobile_otp,
  get_delete_api,
} from "../../api_services/apiService.js";
import { TbXboxXFilled } from "react-icons/tb";

import {
  FaRegImage,
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaUser,
  FaUniversity,
  FaEdit,
  FaCopy,
  FaShareAlt,
} from "react-icons/fa";
import { BsFillPatchCheckFill } from "react-icons/bs";
import { toastSuccess, toastError } from "../../utils/toastUtils.js";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { useDispatch, useSelector } from "react-redux";
import { FaSpinner } from "react-icons/fa";
import {
  share_referral_code,
  update_student_profile_image_api_data,
} from "../../redux/student/studentSlice.js";
import { useTranslation } from "react-i18next";

const ProfileStudent = () => {
  const { translations } = useSelector((state) => state.language);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [isToggled, setIsToggled] = React.useState(false);
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [verify_btn_loading, set_verify_btn_loading] = useState(false);
  const [error, setError] = useState(null);
  const { user, fetchUser } = useAuth();
  const [imageError, setImageError] = useState("");

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
  const [activeTab, setActiveTab] = useState("personal");

  const handleCopy = (referralLink) => {
    navigator.clipboard.writeText(referralLink);
    toastSuccess("Link copied!");
  };

  const [showModal, setShowModal] = useState(false);
  const [currentImage, setCurrentImage] = useState("");

  const handleViewImage = (imgUrl) => {
    setCurrentImage(imgUrl);
    setShowModal(true);
  };

  const [showTooltip, setShowTooltip] = useState(false);

  const toggleTooltip = () => {
    setShowTooltip(!showTooltip);
  };

  const [showUploadModal, setShowUploadModal] = useState(false);
  const handleClose = () => {
    setImageError(""); // ✅ Clear error on modal close
    setShowUploadModal(false);
  };

  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpStep, setOtpStep] = useState(1); // 1 = simple input, 2 = 6-box view
  const [otp, setOtp] = useState(""); // or use Array(6).fill("") if you're using boxes
  const otpRefs = useRef([]);
  const [resendTimer, setResendTimer] = useState(30);
  const [cooldown, setCooldown] = useState(0); // in seconds
  const [verifyType, setVerifyType] = useState(null);
  const [showDeleModal, setDeleteShowModal] = useState(false);
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const response = await get_student_profile_data_api();
        if (response.statusCode === 201) {
          setProfileData({
            ...response.student_data,
            full_name: `${response.student_data.first_name} ${response.student_data.last_name}`,
          });
          setLoading(false);
        }
      } catch (err) {
        console.error("Error fetching profile data:", err);
        setError(err.message);
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  const handleDeleteAccount = async () => {
    try {
      setLoading(true);
      const response = await get_delete_api();

      if (response.statusCode === 201) {
        toastSuccess(response.message || "Removed Successfully");

        // Hide modal
        const modalEl = document.getElementById("deleteModal");
        const modalInstance =
          bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
        modalInstance.hide();

        // 🧹 Cleanup backdrop and scroll lock
        const backdrops = document.querySelectorAll(".modal-backdrop");
        backdrops.forEach((b) => b.remove());

        document.body.classList.remove("modal-open");
        document.body.style.overflow = "auto";
      } else {
        toastError("Failed to remove data");
      }
    } catch (err) {
      console.error("Error removing data:", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const BankData = {
    holder_name: "Kavin Raj S",
    bank_name: "Kovai Tech Nidhi Limited",
    bank_account_number: "50100012345678",
    ifsc_code: " KTNL0001234",
    branch_name: "Chennai",
  };

  useEffect(() => {
    let timer;
    if (cooldown > 0) {
      timer = setInterval(() => {
        setCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [cooldown]);

  const verifyOtp = async () => {
    set_verify_btn_loading(true);
    // const otp = otp.join('');
    // Validate if complete 6-digit OTP was entered
    if (otp.length === 6) {
      const formData = new FormData();
      formData.append("otp", otp.join(""));
      try {
        const response = await verify_email_otp(formData);

        if (response.statusCode === 201) {
          toastSuccess("OTP verified successfully");
          setShowOtpModal(false);
          setOtpStep(1);
        } else if (response.statusCode === 400) {
          toastSuccess(response.message || "Failed to send OTP");
        }
        handleClose();
      } catch (error) {
        console.error(error);
        toastError(error.message || "Something went wrong");
      } finally {
        set_verify_btn_loading(false);
      }
    } else {
      toastError("Please enter a complete 6-digit OTP");
    }
  };

  const verify_profile_email = async () => {
    try {
      setLoading(true);
      const response = await get_verify_email_id();
      // console.log("Response from API:", response);
      if (response.statusCode === 201) {
        setOtpStep(2);
        setOtp(Array(6).fill(""));
        setResendTimer(30);
        toastSuccess("OTP send successfully");
        return;
      } else {
        toastError(
          response.message ||
            response.error ||
            "Failed to send OTP. Please try again."
        );
      }
      toastError("Failed to send OTP. Please try again.");
    } catch (err) {
      console.error("Error fetching profile data:", err);
      toastError(err.error || "An error occurred while sending OTP");
      setError(err.message);
    } finally {
      setLoading(false);
      setCooldown(30);
    }
  };

  // profile image update
  const fileInputRef = useRef(null);

  const [previewImage, setPreviewImage] = useState(null);

  const [fileInputKey, setFileInputKey] = useState(Date.now());
  const [is_image_uploading, setIsImageUploading] = useState(false);

  const handleRemovePreview = () => {
    setPreviewImage(null);
    // Force input to reset by changing key
    setFileInputKey(Date.now());
    // Clear the file input manually
    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
  };

  const [profileImage, set_profile_image] = useState(null);

  const handleFileChange = async (event) => {
    const file = event.target.files[0];

    if (file) {
      const allowedFileTypes = ["image/jpeg", "image/png", "image/jpg"];
      const maxFileSize = 2 * 1024 * 1024; // 2 MB

      if (!allowedFileTypes.includes(file.type)) {
        // toastError("Invalid file type. Only JPEG, PNG, and JPG formats are allowed.");
        setImageError(
          "Invalid file type. Only JPEG, PNG, and JPG formats are allowed."
        );
        handleRemovePreview();
        return;
      }

      if (file.size > maxFileSize) {
        // toastError("File size exceeds the 2MB limit. Please upload a smaller file.");
        setImageError(
          "File size exceeds the 2MB limit. Please upload a smaller file."
        );
        handleRemovePreview();
        return;
      }

      // Create preview before API call
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImage(e.target.result);
      };
      reader.readAsDataURL(file);
      set_profile_image(file); // Call the function to handle the API call
      setImageError(""); // ✅ Clear error on valid file
      //   setButtonText("Processing...");
      //   setButtonVisibility(true);
      //   setIsProcessing(true);
    }
  };

  const upload_profile_image = async () => {
    if (!previewImage) {
      // toastError("Please select an image to upload.");
      setImageError("Please select an image to upload.");
      return;
    }
    setIsImageUploading(true);
    const formData = new FormData();
    formData.append("file", profileImage);
    formData.append("id", user?.id);

    try {
      const response = await dispatch(
        update_student_profile_image_api_data(formData)
      ).unwrap();
      //  console.log(response, "Profile Image Update Response");
      if (response.statusCode === 201) {
        fetchUser(); // Refresh user data after successful update
        toastSuccess("Profile picture updated successfully!");
        setShowUploadModal(false);
        handleRemovePreview(); // Clear preview after successful upload
      } else {
        toastError("Failed to update profile picture. Please try again.");
        // Reset preview on failure
        setPreviewImage(null);
      }
    } catch (error) {
      // console.error("Error updating profile picture:", error);
      toastError("An error occurred while updating the profile picture.");
      // Reset preview on error
      setPreviewImage(null);
    } finally {
      // setButtonText("Save changes");
      setIsImageUploading(false);
    }
  };

  useEffect(() => {
    if (!profileData?.isReferralCodeGenerated) return;
    dispatch(share_referral_code());
  }, [profileData, dispatch]);

  const { referralShare, referralShareLoading } = useSelector(
    (state) => state.student
  );

  useEffect(() => {
    if (translations) {
      setTimeout(() => {
        document.querySelectorAll("[data-translate]").forEach((element) => {
          const originalText =
            element.getAttribute("data-original") || element.innerText.trim();
          const translationsArray = Array.isArray(translations)
            ? translations
            : Object.values(translations || {});
          const translationEntry = translationsArray.find(
            (t) =>
              t.original.trim().toLowerCase() ===
              originalText.trim().toLowerCase()
          );
          if (translationEntry) {
            element.innerText = translationEntry.translated;
          }
        });
      }, 50);
    }
  }, [translations]);

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid py-4">
            <h5 className="fw-bold mb-3" data-translate>
              My Profile
            </h5>
            <div
              className="p-4 rounded shadow-sm d-flex align-items-center"
              style={{
                backgroundImage:
                  'url("/assets/images/banner/banner-image.png")',
                height: "280px",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
              }}
            >
              <div className="d-flex align-items-center">
                <div className="position-relative d-inline-block">
                  <img
                    src={
                      user?.student_profile_img ||
                      "/assets/images/logos/new_logo.png"
                    }
                    className="rounded-circle"
                    style={{
                      width: "120px",
                      height: "120px",
                      objectFit: "cover",
                      border: "8px solid #fff",
                    }}
                    alt="Profile"
                    onError={(e) => {
                      e.target.src = "/assets/images/logos/new_logo.png";
                    }}
                  />
                  <button
                    className="btn btn-light position-absolute"
                    style={{
                      bottom: 0,
                      right: 0,
                      borderRadius: "50%",
                      padding: "6px 10px",
                      boxShadow: "0 0 5px rgba(0,0,0,0.1)",
                    }}
                    onClick={() => setShowUploadModal(true)}
                  >
                    <i className="fas fa-edit fs-6"></i>
                  </button>
                </div>

                <div className="ms-4">
                  <h4 className="mb-0 fw-bold">{profileData?.full_name}</h4>
                  <small>{profileData?.school_name}</small>
                </div>
              </div>
            </div>
            <Modal
              show={showUploadModal}
              onHide={() => setShowUploadModal(false)}
              centered
            >
              <Modal.Header closeButton>
                <Modal.Title>Upload Image</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <input
                  key={fileInputKey}
                  type="file"
                  id="fileInput"
                  ref={fileInputRef}
                  accept="image/jpeg, image/png, image/jpg"
                  className="form-control"
                  onChange={handleFileChange}
                />
                {imageError && (
                  <div className="invalid-feedback d-block mt-1">
                    {imageError}
                  </div>
                )}
                {/* Preview + Remove Button */}
                {previewImage && (
                  <div className="mt-3 text-center">
                    <img
                      src={previewImage}
                      alt="Preview"
                      style={{
                        maxWidth: "200px",
                        borderRadius: "8px",
                        objectFit: "cover",
                      }}
                    />
                    <br />
                    <button
                      type="button"
                      className="btn btn-sm btn-danger mt-2"
                      onClick={handleRemovePreview}
                      disabled={is_image_uploading}
                    >
                      Remove Image
                    </button>
                  </div>
                )}
              </Modal.Body>
              <Modal.Footer className="d-flex justify-content-center">
                <Button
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
                  disabled={is_image_uploading}
                >
                  Cancel
                </Button>
                <Button
                  style={{
                    // padding: "10px 0",
                    padding: "10px 16px",
                    // width: "120px",
                    backgroundColor: "#06103B",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                  onClick={upload_profile_image}
                  disabled={is_image_uploading}
                >
                  {is_image_uploading ? "Processing Please wait..." : "Upload"}
                </Button>
              </Modal.Footer>
            </Modal>
            {/* Tabs */}
            <Tab.Container
              activeKey={activeTab}
              onSelect={(k) => setActiveTab(k)}
            >
              <Nav variant="tabs" className="mt-4 custom-tabs">
                <Nav.Item>
                  <Nav.Link
                    eventKey="personal"
                    className="d-flex align-items-center gap-2"
                  >
                    <FaUser />
                    <span data-translate>Personal Information</span>
                  </Nav.Link>
                </Nav.Item>
                {/* <Nav.Item>
                  <Nav.Link
                    eventKey="bank"
                    className="d-flex align-items-center gap-2"
                  >
                    <FaUniversity />
                    <span data-translate>Bank Information</span>
                  </Nav.Link>
                </Nav.Item> */}
              </Nav>
              <Row>
                <Col xl={11}>
                  <Tab.Content className="pt-4">
                    {/* PERSONAL INFO */}
                    <Tab.Pane eventKey="personal">
                      <div className="d-flex align-items-center mb-3">
                        {/* <strong className="me-2" data-translate>
                          Personal Informations
                        </strong> */}
                        {/* <FaEdit className="text-muted" /> */}
                      </div>
                      <div className="row g-3">
                        {[
                          { label: t("profile.fullName"), key: "full_name" },
                          {
                            label: t("profile.skilloreaRollNo"),
                            key: "skillOrea_id",
                          },
                          {
                            label: t("profile.emailId"),
                            key: "email",
                            isStudentEmail: true,
                          },
                          {
                            label: t("profile.mobileNumber"),
                            key: "student_mobile_number",
                            isStudentMobile: true,
                            isPhone: true,
                          },
                          {
                            label: t("profile.parentEmail"),
                            key: "parent_email",
                          },
                          {
                            label: t("profile.parentMobileNumber"),
                            key: "parent_mobile_number",
                            isPhone: true,
                          },
                          {
                            label: t("profile.schoolName"),
                            key: "school_name",
                          },
                          {
                            label: t("profile.grade"),
                            key: "student_grade_name",
                          },
                          // { label: t("profile.medium"), key: "medium" },
                          {
                            label: t("profile.board"),
                            key: "student_board_name",
                          },
                        ].map((field, idx) => {
                          const isEmail = field.label === "Email Id";
                          const isStudentEmail = field.isStudentEmail;
                          const isMobile = field.label === "Mobile Number";
                          const isPhoneField = field.isPhone;
                          const isStudentMobile = field.isStudentMobile;

                          return (
                            <div
                              className="col-xl-4 col-lg-6 col-md-6 position-relative"
                              key={idx}
                            >
                              <label
                                className="form-label small fw-semibold"
                                style={{ color: "#939393" }}
                              >
                                {field.label}
                              </label>

                              <div className="position-relative d-flex align-items-center gap-2">
                                {isPhoneField ? (
                                  <div className="input-group">
                                    <span className="input-group-text">
                                      +91
                                    </span>
                                    <input
                                      type="text"
                                      className="form-control fw-medium small"
                                      style={{ color: "#939393" }}
                                      value={
                                        profileData?.[field.key]?.replace(
                                          "+91",
                                          ""
                                        ) || ""
                                      }
                                      readOnly
                                    />
                                  </div>
                                ) : (
                                  <input
                                    type="text"
                                    className="form-control fw-medium small"
                                    style={{ color: "#939393" }}
                                    value={profileData?.[field.key] || ""}
                                    readOnly
                                  />
                                )}

                                {/* Show verified icon for student mobile */}
                                {isStudentMobile && (
                                  <span className="verified-icon">
                                    <BsFillPatchCheckFill
                                      color="#28a745"
                                      size={18}
                                    />
                                  </span>
                                )}

                                {/* Show verified icon for student email */}
                                {isStudentEmail &&
                                  profileData?.emailVerified && (
                                    <span className="verified-icon">
                                      <BsFillPatchCheckFill
                                        color="#28a745"
                                        size={18}
                                      />
                                    </span>
                                  )}

                                {/* Show verified icon or verify button for email */}
                                {isEmail &&
                                  (profileData?.emailVerified ? (
                                    <span className="verified-icon">
                                      <BsFillPatchCheckFill
                                        color="#28a745"
                                        size={18}
                                      />
                                    </span>
                                  ) : (
                                    <Button
                                      size="sm"
                                      style={{
                                        padding: "8px 10px",
                                        backgroundColor: "#06103B",
                                        color: "white",
                                        border: "none",
                                        borderRadius: "10px",
                                        fontSize: "13px",
                                        fontWeight: "500",
                                        cursor: "pointer",
                                      }}
                                      onClick={() => {
                                        setShowOtpModal(true);
                                        setOtpStep(1);
                                      }}
                                      disabled={loading}
                                    >
                                      {loading ? (
                                        <FaSpinner
                                          className="animate-spin me-2"
                                          size={16}
                                        />
                                      ) : (
                                        "Verify"
                                      )}
                                    </Button>
                                  ))}
                              </div>
                            </div>
                          );
                        })}

                        {/* Status field */}
                        {/* <div className="col-xl-4 col-lg-6 col-md-6">
                        <label
                          className="form-label small fw-semibold"
                          style={{ color: "#939393" }}
                        >
                          {t('profile.status')}
                        </label>
                        <input
                          type="text"
                          className="form-control text-success fw-bold"
                          value={profileData?.status === 1 ? "Active" : "Inactive"}
                          readOnly
                        />
                      </div> */}
                      </div>

                      <div className="row g-3">
                        {/* {[
                        "Full Name",
                        "Skillorea Roll No",
                        "Email Id",
                        "Mobile Number",
                        "Parent Email",
                        "Parent Mobile Number",
                        "School Name",
                        "Grade",
                        "Medium",
                        "Board",
                      ].map((label, idx) => {
                        const isEmail = label === "Email Id";
                        const isMobile = label === "Mobile Number";

                        return (
                          <div className="col-xl-4 col-lg-6 col-md-6 position-relative" key={idx}>
                            <label
                              className="form-label small fw-semibold"
                              style={{ color: "#939393" }}
                            >
                              {label}
                            </label>

                            <div className="position-relative">
                              <input
                                type="text"
                                className="form-control fw-medium small"
                                style={{ color: "#939393" }}
                                value="Lorem Ipsum"
                                readOnly
                              />

                              {isMobile && (
                                <span className="verified-icon">
                                  <BsFillPatchCheckFill
                                    color="#28a745"
                                    size={18}
                                  />
                                </span>
                              )}

                              {isEmail && (
                                <Button
                                  size="sm"
                                  className="verify-btn"
                                  style={{
                                    padding: "5px",
                                    // width: "120px",
                                    backgroundColor: "#06103B",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "4px",
                                    fontSize: "13px",
                                    fontWeight: "500",
                                    cursor: "pointer",
                                  }}
                                  onClick={() => setShowOtpModal(true)}
                                >
                                  Verify
                                </Button>
                              )}
                            </div>
                          </div>
                        );
                      })} */}
                        <Modal
                          show={showOtpModal}
                          onHide={() => setShowOtpModal(false)}
                          centered
                          backdrop="static"
                          keyboard={false}
                        >
                          <Modal.Header
                            closeButton
                            backdrop="static"
                            keyboard={false}
                          >
                            {otpStep === 2 && (
                              <Modal.Title>Enter Verification Code</Modal.Title>
                            )}
                          </Modal.Header>

                          <Modal.Body className="text-center">
                            {otpStep === 1 ? (
                              <>
                                <div className="text-center fs-5 fw-semibold">
                                  Email Verification
                                </div>
                                <p className="text-muted small mt-3">
                                  Please verify your email Id before proceeding
                                </p>
                                <input
                                  type="text"
                                  className="form-control text-center my-3 py-2 rounded-2"
                                  // maxLength={6}
                                  value={user?.email || ""}
                                  // value={otp}
                                  // onChange={(e) => setOtp(e.target.value)}
                                />
                                <Button
                                  className="mt-3"
                                  style={{
                                    // padding: "10px 0",
                                    padding: "10px 16px",
                                    // width: "120px",
                                    backgroundColor: "#06103B",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "4px",
                                    fontSize: "14px",
                                    fontWeight: "500",
                                    cursor: "pointer",
                                  }}
                                  onClick={() => {
                                    // Move to step 2 after verifying

                                    verify_profile_email();
                                    // setOtpStep(2);
                                    // setOtp(Array(6).fill(""));
                                    // setResendTimer(30);
                                  }}
                                  disabled={loading}
                                >
                                  {loading ? (
                                    <>
                                      <FaSpinner
                                        className="animate-spin me-2"
                                        size={16}
                                      />
                                      <span>Sending OTP...</span>
                                    </>
                                  ) : (
                                    <>
                                      <svg
                                        className="me-2"
                                        width="16"
                                        height="16"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                      >
                                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                                      </svg>
                                      Get OTP
                                    </>
                                  )}
                                </Button>
                              </>
                            ) : (
                              <>
                                <p className="text-muted">
                                  Enter the 6-digit code sent to your Email
                                </p>
                                <div className="d-flex justify-content-center gap-2 my-3">
                                  {[...Array(6)].map((_, i) => (
                                    <input
                                      key={i}
                                      type="text"
                                      maxLength={1}
                                      className="otp-box text-center"
                                      ref={(el) => (otpRefs.current[i] = el)}
                                      value={otp[i] || ""}
                                      onChange={(e) => {
                                        const newOtp = [...otp];
                                        newOtp[i] = e.target.value;
                                        setOtp(newOtp);
                                        if (e.target.value && i < 5) {
                                          otpRefs.current[i + 1]?.focus();
                                        }
                                      }}
                                      onKeyDown={(e) => {
                                        if (
                                          e.key === "Backspace" &&
                                          !otp[i] &&
                                          i > 0
                                        ) {
                                          otpRefs.current[i - 1]?.focus();
                                        }
                                      }}
                                      style={{
                                        width: "40px",
                                        height: "40px",
                                        border: "1px solid #ccc",
                                        borderRadius: "8px",
                                        fontSize: "20px",
                                      }}
                                    />
                                  ))}
                                </div>

                                <div className="mb-3">
                                  <span className="text-muted small">
                                    Didn't receive the code?{" "}
                                    {cooldown > 0 ? (
                                      <span
                                        className="fw-bold"
                                        style={{ color: "#070759" }}
                                      >
                                        Resend in {cooldown}s
                                      </span>
                                    ) : (
                                      <span
                                        style={{
                                          cursor: "pointer",
                                          fontWeight: "500",
                                          color: "#070759",
                                          pointerEvents:
                                            cooldown > 0 || loading
                                              ? "none"
                                              : "auto",
                                          opacity:
                                            cooldown > 0 || loading ? 0.6 : 1,
                                        }}
                                        onClick={(e) => {
                                          // setResendTimer(30);
                                          // alert("Resent OTP!");
                                          e.preventDefault();
                                          if (loading) return;
                                          verify_profile_email();
                                        }}
                                      >
                                        Resend
                                      </span>
                                    )}
                                  </span>
                                </div>

                                <div className="d-flex justify-content-center gap-3">
                                  <Button
                                    onClick={() => {
                                      setShowOtpModal(false);
                                      setOtpStep(1);
                                    }}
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
                                  >
                                    Cancel
                                  </Button>
                                  <Button
                                    style={{
                                      padding: "10px 16px",
                                      // width: "120px",
                                      backgroundColor: "#06103B",
                                      color: "white",
                                      border: "none",
                                      borderRadius: "4px",
                                      fontSize: "14px",
                                      fontWeight: "500",
                                      cursor: "pointer",
                                    }}
                                    onClick={() => {
                                      // alert("OTP Verified: " + otp.join(""));

                                      verifyOtp();
                                    }}
                                    disabled={verify_btn_loading}
                                  >
                                    {verify_btn_loading ? (
                                      <span>
                                        <FaSpinner
                                          className="animate-spin mx-2"
                                          size={16}
                                        />
                                        Processing...
                                      </span>
                                    ) : (
                                      "Verify"
                                    )}
                                  </Button>
                                </div>
                              </>
                            )}
                          </Modal.Body>
                        </Modal>

                        {/* <div className="col-xl-4 col-lg-6 col-md-6">
                        <label
                          className="form-label small fw-semibold"
                          style={{ color: "#939393" }}
                        >
                          Status
                        </label>
                        <input
                          type="text"
                          className="form-control text-success fw-bold"
                          value="Active"
                          readOnly
                        />
                      </div> */}
                      </div>
                      <Row className="mb-5">
                        <Col xl={12} lg={12} md={12} className="mt-3 mb-4">
                          <div className="mt-4">
                            <h6 className="fw-bold">
                              <span data-translate>Refer Your Friend</span>
                            </h6>
                            <p className="text-muted small">
                              <span data-translate>
                                Invite Your Friends To Skillorea And Earn
                                Rewards When They Sign Up Using Your Referral
                                Link.
                              </span>
                            </p>
                            <div className="d-md-flex align-items-center gap-2">
                              <input
                                type="text"
                                className="form-control mb-2 mb-md-0 w-50"
                                value={referralShare || "Generate Link"}
                                readOnly
                              />

                              <Button
                                type="submit"
                                className="btn btn-custom"
                                onClick={() => {
                                  if (
                                    profileData?.isReferralCodeGenerate ||
                                    referralShare
                                  ) {
                                    handleCopy(referralShare);
                                  } else {
                                    console.log("Hello");
                                    dispatch(share_referral_code());
                                  }
                                }}
                                // style={{
                                //   padding: "10px 12px",
                                //   backgroundColor: "#06103B",
                                //   color: "white",
                                //   border: "none",
                                //   borderRadius: "4px",
                                //   fontSize: "14px",
                                //   fontWeight: "500",
                                //   cursor: "pointer",
                                // }}
                              >
                                {profileData?.isReferralCodeGenerated ? (
                                  <span>
                                    {" "}
                                    <FaCopy />{" "}
                                    <span>{t("profile.copylink")}</span>
                                  </span>
                                ) : referralShareLoading ? (
                                  <FaSpinner className="animate-spin mx-2" />
                                ) : referralShare ? (
                                  <span>
                                    {" "}
                                    <FaCopy />
                                    <span>{t("profile.copylink")}</span>
                                  </span>
                                ) : (
                                  t("profile.generateCode")
                                )}
                              </Button>

                              <div
                                style={{
                                  position: "relative",
                                  display: "inline-block",
                                }}
                              >
                                {/* Share Button */}
                                <button
                                  onClick={toggleTooltip}
                                  className="btn "
                                  style={{
                                    backgroundColor: "white",
                                    color: "#111",
                                    border: "1px solid #d1d5db",
                                    borderRadius: "4px",
                                    fontSize: "14px",
                                    fontWeight: "500",
                                    cursor: "pointer",
                                  }}
                                >
                                  <FaShareAlt />
                                </button>

                                {/* Tooltip */}
                                {showTooltip && (
                                  <div
                                    className="shadow-lg"
                                    style={{
                                      position: "absolute",
                                      bottom: "100%",
                                      right: "-50%",
                                      background:
                                        "linear-gradient(to bottom, #f0f4ff, #fff9ec)",

                                      borderRadius: "10px",
                                      padding: "8px 12px",
                                      display: "flex",
                                      gap: "10px",

                                      zIndex: 999,
                                      marginBottom: "8px",
                                    }}
                                  >
                                    <a
                                      href={`https://wa.me/?text=${referralShare}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      <FaWhatsapp size={20} color="#25D366" />
                                    </a>

                                    <a
                                      href="https://instagram.com"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      <FaInstagram size={20} color="#E1306C" />
                                    </a>
                                    <a
                                      href="https://facebook.com"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      <FaFacebook size={20} color="#1877F2" />
                                    </a>
                                    <a
                                      href="https://linkedin.com"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      <FaLinkedin size={20} color="#0077B5" />
                                    </a>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </Col>
                      </Row>

                      {/* Delete account  */}

                      {/* <div className="mt-4">
                      <button
                        className="btn btn-outline-danger py-2 px-4"
                        data-bs-toggle="modal"
                        data-bs-target="#deleteModal"
                        disabled={loading}
                      >
                        <i className="fa-solid fa-trash"></i>{" "}
                        <span className="small fw-semibold">
                          {loading ? t('profile.deleting') : t('profile.deleteAccount')}
                        </span>
                      </button>

                      <div
                        class="modal fade"
                        id="deleteModal"
                        tabindex="-1"
                        aria-labelledby="deleteModalLabel"
                        aria-hidden="true"
                      >
                        <div class="modal-dialog modal-dialog-centered">
                          <div class="modal-content">
                            <div class="modal-body">
                              <p className="fw-semibold mb-4">{t('profile.deleteStudentAccount')}</p>
                              <p className="text-center">{t('profile.areyouSureYouWanttoDelete')}</p>
                              <p className="text-center">
                                {" "}
                                {profileData?.full_name ? profileData?.full_name : ""}
                              </p>
                              <div className="w-100 d-flex justify-content-center">
                                <div
                                  class="alert alert-danger alert-dismissible fade show m-0 text-center p-2 w-75"
                                  role="alert"
                                >
                                  <p className="text-center text-muted mb-0 small">
                                    <i
                                      class="fas fa-exclamation-triangle text-danger"
                                      style={{ backgroundColor: "transparent" }}
                                    ></i>{" "}
                                    {t('profile.youCannotRecoverData')}
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div class="modal-footer d-flex justify-content-center">
                              <button
                                onClick={handleDeleteAccount}
                                type="button"
                                className="btn btn-custom"
                                disabled={loading}
                              >
                                {loading ? t('profile.deleting') : t('profile.delete')}
                              </button>

                              <button
                                type="button"
                                class="btn border border-2"
                                data-bs-dismiss="modal"
                              >
                               {t('profile.close')}
                              </button>
                            </div>
                          </div>

                        </div>
                      </div>

                    </div> */}
                    </Tab.Pane>

                    {/* BANK INFO */}
                    <Tab.Pane eventKey="bank">
                      <div className="d-flex align-items-center mb-3">
                        <strong className="me-2" data-translate>
                          Bank Information
                        </strong>
                        {/* <FaEdit className="text-muted" /> */}
                      </div>
                      <div className="row g-3">
                        {[
                          {
                            label: t("profile.holderName"),
                            value: BankData?.holder_name,
                          },
                          {
                            label: t("profile.bankName"),
                            value: BankData?.bank_name,
                          },
                          {
                            label: t("profile.bankAccountNumber"),
                            value: BankData?.bank_account_number,
                          },
                          {
                            label: t("profile.ifscCode"),
                            value: BankData?.ifsc_code,
                          },
                          {
                            label: t("profile.branchName"),
                            value: BankData?.branch_name,
                          },
                        ].map((item, idx) => (
                          <div className="col-xl-4 col-lg-6 col-md-6" key={idx}>
                            <label
                              className="form-label small fw-semibold"
                              style={{ color: "#939393" }}
                            >
                              {item.label}
                            </label>
                            <input
                              type="text"
                              className="form-control fw-medium small"
                              style={{ color: "#939393" }}
                              value={item.value || ""}
                              readOnly
                            />
                          </div>
                        ))}
                      </div>

                      <div className="row g-4 pt-4 mb-4">
                        {[
                          {
                            label: t("profile.panImage"),
                            img: "https://i.pinimg.com/736x/ad/f0/63/adf06327d5bc148360283e0f69d3df43.jpg",
                          },
                          {
                            label: t("profile.aadharImages"),
                            img: "https://i.pinimg.com/736x/24/69/83/246983a725c33409cd88436fb3b609ea.jpg",
                          },
                          {
                            label: t("profile.signatureImages"),
                            img: "https://i.pinimg.com/736x/04/ae/5a/04ae5a35fb81720251882a7582206281.jpg",
                          },
                        ].map((item, idx) => (
                          <div className="col-xl-4 col-lg-6 col-md-6" key={idx}>
                            <label
                              className="form-label small fw-semibold"
                              style={{ color: "#939393" }}
                            >
                              {item.label}
                            </label>
                            <div
                              className="d-flex align-items-center gap-2 cursor-pointer"
                              role="button"
                              style={{ color: "#070759" }}
                              onClick={() => handleViewImage(item.img)}
                            >
                              <FaRegImage />
                              <span className="small fw-semibold">
                                {t("profile.viewImage")}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Image Modal */}
                      <Modal
                        show={showModal}
                        onHide={() => setShowModal(false)}
                        centered
                        size="md"
                      >
                        <Modal.Header
                          closeButton
                          backdrop="static"
                          keyboard={false}
                        />
                        <Modal.Body className="text-center p-4">
                          <img
                            src={currentImage}
                            alt="Preview"
                            style={{ maxWidth: "100%", maxHeight: "250px" }}
                          />
                        </Modal.Body>
                      </Modal>
                    </Tab.Pane>
                  </Tab.Content>
                </Col>
              </Row>
            </Tab.Container>

            {/* === INTERNAL CSS === */}
            <style>{`
        .edit-icon-btn {
          position: absolute;
          bottom: 0;
          right: 10px;
          transform: translateY(30%);
          background: #070759;
          color: #fff;
          border: none;
          border-radius: 50%;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .edit-icon-btn:hover {
          background: #070759;
        }

        .custom-tabs .nav-link {
          border: none !important;
          color: #939393;
          font-weight: 500;
          background-color: transparent !important;
        }

        .custom-tabs .nav-link.active {
          color: #070759 !important;
          font-weight: bold;
        }

        .custom-tabs .nav-link:hover {
          color: #000;
        }

        .profile-img {
          position: relative;
        }
          .verified-icon {
  position: absolute;
  top: 50%;
  right: 10px;
  transform: translateY(-50%);
  pointer-events: none;
}

.verify-btn {
  position: absolute;
  top: 50%;
  right: 10px;
  transform: translateY(-50%);
  font-size: 12px;
  padding: 2px 10px;
}
  .otp-box:focus {
  outline: none;
  border-color: #1b004e;
  box-shadow: 0 0 0 2px rgba(27, 0, 78, 0.2);
}


      `}</style>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileStudent;
