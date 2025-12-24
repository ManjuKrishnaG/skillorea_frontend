import React, { useEffect, useState } from "react";
import Navbar from "../layouts/navbar.jsx";
import Sidebar from "../layouts/sidebar.jsx";
import "../styles/dashboard.css";
import { update_student_profile_image_api } from "../api_services/apiService.js";
import { toastSuccess, toastError } from "../utils/toastUtils.js";
import { useUserActivityContext } from "../hooks/userActivityContext.jsx";
import { Button, Modal } from "react-bootstrap";
import { useAuth } from "../hooks/AuthContext.jsx";
import { Link } from "react-router-dom";

const Student_Edit_Profile = () => {
  const [isToggled, setIsToggled] = useState(false);
  const [studentName, setStudentName] = useState("--");
  const [errorMessage, setErrorMessage] = useState("");
  const [buttonText, setButtonText] = useState("Save changes");
  const [buttonVisibility, setButtonVisibility] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext();
  const { user, fetchUser } = useAuth();
  const [ profileData, setProfileData ] = useState([]);

  useEffect(() => {
    const name = localStorage.getItem("student_name");
    if (name) {
      setStudentName(name);
    }
  }, []);



  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];

    if (file) {
      const allowedFileTypes = ["image/jpeg", "image/png", "image/jpg"];
      const maxFileSize = 2 * 1024 * 1024; // 2 MB

      if (!allowedFileTypes.includes(file.type)) {
        setErrorMessage("Invalid file type. Only JPEG, PNG, and JPG formats are allowed.");
        setTimeout(() => setErrorMessage(""), 4000);
        return;
      }

      if (file.size > maxFileSize) {
        setErrorMessage("File size exceeds the 2MB limit. Please upload a smaller file.");
        setTimeout(() => setErrorMessage(""), 4000);
        return;
      }

      setButtonText("Processing...");
      setButtonVisibility(true);
      setIsProcessing(true);

      const formData = new FormData();
      formData.append("student_profile_img", file);
      formData.append("authId", user?._id);

      try {
        const response = await update_student_profile_image_api(formData);
        if (response.statusCode === 201) {
          const { profile_pic_url } = response.data;
          localStorage.setItem("profile_pic_url", profile_pic_url);
          toastSuccess("Profile picture updated successfully!");
          window.location.reload();
        } else {
          toastError("Failed to update profile picture. Please try again.");
        }
      } catch (error) {
        console.error("Error updating profile picture:", error);
        toastError("An error occurred while updating the profile picture.");
      } finally {
        setButtonText("Save changes");
        setButtonVisibility(false);
        setIsProcessing(false);
      }
    }
  };

  const handleEditClick = () => {
    document.getElementById("fileInput").click();
  };

  return (
    <>
      <Modal show={showActivityModal} onHide={closeActivityModal} backdrop="static" centered>
        <Modal.Header>
          <Modal.Title>Inactive Warning</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          No actions detected. You will be logged out in <strong>{countdown} seconds</strong>.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={closeActivityModal}>
            Stay Logged In
          </Button>
        </Modal.Footer>
      </Modal>

      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid">
              <div className="cover-photo">
                <img
                  src={
                    user?.student_profile_img ||
                    "/src/assets/images/logos/new_logo.png"
                  }
                  className="profile"
                  onError={(e) => {
                    e.target.src = "/assets/images/logos/new_logo.png";
                  }}
                  alt="Profile"
                />
              </div>
              <h3 className="profile-name">{user?.name}</h3>

              <div className="mt-5">
                <div className="card px-4 py-3 border-0 shadow">
                  <p className="fs-5 fw-semibold">Edit Profile</p>
                  <hr className="my-1" />

                  <div className="row my-4">
                    <div className="col-3 font-weight-bold text-muted small">
                      Profile Picture <span style={{ float: "right" }}>:</span>
                    </div>
                    <div className="col-8 small fw-semibold">
                      <div className="img-content">
                        <img
                          src={user?.student_profile_img}
                          alt="Avatar"
                          className="image img-fluid"
                          style={{ width: "25%" }}
                          onError={(e) => {
                            e.target.src = "/assets/images/logos/new_logo.png";
                          }}
                        />
                        <input
                          type="file"
                          id="fileInput"
                          style={{ display: "none" }}
                          accept="image/jpeg, image/png, image/jpg"
                          onChange={handleFileChange}
                        />
                        <div className="middle" onClick={handleEditClick}>
                          <div className="text">
                            <i className="fas fa-edit text-white"></i>
                          </div>
                        </div>
                        {errorMessage && (
                          <div
                            style={{
                              color: "red",
                              fontSize: "14px",
                              marginTop: "10px",
                              backgroundColor: "transparent",
                            }}
                          >
                            {errorMessage}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="d-flex justify-content-end mt-5">
                    <Link
                      to="/profile/student-profile"
                      className="btn btn-light mx-2 px-4"
                      style={{ fontSize: "14px" }}
                    >
                      <i className="fa-solid fa-arrow-left me-2"></i>
                      Back to Profile
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </>
  );
};

export default Student_Edit_Profile;
