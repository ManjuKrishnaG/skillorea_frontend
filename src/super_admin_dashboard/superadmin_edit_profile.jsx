import React, { useEffect, useState,useRef } from "react";
import "../styles/dashboard.css";
import SuperAdminNavBar from "../layouts/super_admin_layouts/navbar.jsx";
import SuperAdminSideBar from "../layouts/super_admin_layouts/sidebar";
import { get_superadmin_profile_data_api } from "../api_services/super_admin/apiService.js";
import { useAuth } from "../hooks/AuthContext.jsx";
// import { toastSuccess, toastError } from "../utils/vendor_validation_schema/toastUtils.js";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { update_student_profile_image_data } from "../redux/super_admin/superadmin_getAllStudent.js";
import Sidebar from "../layouts/sidebar.jsx";

const SuperAdmin_Edit_Profile = () => {
    const [isToggled, setIsToggled] = useState(false);
    const toggleSidebar = () => setIsToggled((prev) => !prev);

    const { user, refreshUser } = useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [profileData, set_profile_data] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");
    const fileInputRef = useRef(null);
    const [buttonText, setButtonText] = useState("Save changes");
    const [buttonVisibility, setButtonVisibility] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [previewImage, setPreviewImage] = useState(null);
   

    useEffect(() => {
        set_profile_data(user)
    }, [user]);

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
    
          // Create preview before API call
          const reader = new FileReader();
          reader.onload = (e) => {
            setPreviewImage(e.target.result);
          };
          reader.readAsDataURL(file);
          
          setButtonText("Processing...");
          setButtonVisibility(true);
          setIsProcessing(true);
    
          const formData = new FormData();
          formData.append("file", file);
          formData.append("id", user?.id); 

          try {
            const response = await dispatch(vendor_edit_get_profile_data(formData)).unwrap();
            if (response.statusCode === 201) {
                refreshUser(); // Refresh user data after successful update
                toastSuccess("Profile picture updated successfully!");                
            } else {
              toastError("Failed to update profile picture. Please try again.");
              // Reset preview on failure
              setPreviewImage(null);
            }
          } catch (error) {
            console.error("Error updating profile picture:", error);
            toastError("An error occurred while updating the profile picture.");
            // Reset preview on error
            setPreviewImage(null);
          } finally {
            setButtonText("Save changes");
            setButtonVisibility(false);
            setIsProcessing(false);
          }
        }
    };
    
    // Handler to trigger file input click when image is clicked
    const handleImageClick = () => {
        fileInputRef.current.click();
    };

    // Function to determine which image to display
     const getDisplayImage = () => {       
        if (previewImage) return previewImage;
        if (profileData?.profile_image) return profileData.profile_image;
        return  user?.profile_image || "assets/images/logos/new_logo.png";
    };

    return (
        <div className="dashboard">
            <SuperAdminNavBar
                toggleSidebar={toggleSidebar}
                user={{ name: "Guest" }}
                rewardPoint={0}
                handleLogout={() => { }}
            />
            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                    <div id="page-content-wrapper">
                        <div className="container-fluid">
                            <div className="cover-photo">
                            <img
                               src={user?.profile_image ||
                                "/assets/images/logos/new_logo.png"}
                                className="profile"
                                alt="Profile"
                                onError={(e) => {
                                    e.target.src = "/assets/images/logos/new_logo.png";
                                }}
                            />
                            </div>
                             <h3 className="profile-name">{user?.name}</h3>
                            {/* <h3 className="profile-name">{profileData?.vendor_name}</h3> */}
                            <div className="mt-5">
                                <div className="card px-4 py-3 border-0 shadow">
                                <p className="fs-5 fw-semibold">Edit Profile</p>
                                <hr className="my-1" />

                                <div className="row my-4">
                                    <div className="col-3 font-weight-bold text-muted small">
                                    Profile Picture <span style={{ float: "right" }}>:</span>
                                    </div>
                                    <div className="col-8 small fw-semibold">
                                    <div className="img-content" style={{ cursor: 'pointer' }} onClick={handleImageClick}>
                                        <img
                                        src={user?.profile_image}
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
                                        ref={fileInputRef}
                                        style={{ display: "none" }}
                                        accept="image/jpeg, image/png, image/jpg"
                                        onChange={handleFileChange}
                                        />
                                        <div className="middle">
                                        <div className="text">
                                            <i className="fas fa-edit text-white"></i>
                                        </div>
                                        </div>
                                        {isProcessing && (
                                        <div 
                                            className="position-absolute top-0 start-0 w-25 h-100 d-flex justify-content-center align-items-center"
                                            style={{ 
                                                backgroundColor: "rgba(255, 255, 255, 0.7)",
                                                borderRadius: "4px"
                                            }}
                                        >
                                            <div className="spinner-border text-primary" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                        </div>
                                        )}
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
                                    to="/superadmin-profile/settings"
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
    );
};

export default SuperAdmin_Edit_Profile;