import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { Modal, Button } from 'react-bootstrap'; 
import { toastError, toastSuccess } from "../../utils/toastUtils.js";
import useFetchData from "../../hooks/useFetchData.js";
import { getStudentBoardApi, getStudentGradeApi } from "../../api_services/apiService.js";
import { useLocation, useNavigate } from "react-router-dom";
import { update_subject_chapter } from "../../redux/super_admin/subject_syllabus_Slice.js";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";

const Edit_Syllabus = () => {
    const navigate=useNavigate();
    const dispatch = useDispatch();
    const [isToggled, setIsToggled] = useState(false);
    const [profileData, setProfileData] = useState(null);
    const [error, setError] = useState(null);
    const [syllabi, setSyllabi] = useState([]);
    const [lessons, setLessons] = useState([{ title: "", file: "" }]);
    const { data: student_boards } = useFetchData(getStudentBoardApi);
    const { data: grades } = useFetchData(getStudentGradeApi);
    const [loading, setLoading] = useState(false)
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [previewImage, setPreviewImage] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [imageError, setImageError] = useState("");
    const [is_image_uploading, setIsImageUploading] = useState(false);
    const [fileInputKey, setFileInputKey] = useState(Date.now());
    const fileInputRef = useRef(null);
    
    // Add this missing state variable
    const [imagePreview, setImagePreview] = useState(null);

    const location = useLocation();
    const { subject } = location.state || {};


    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    const addLesson = () => {
        setLessons([...lessons, { title: "", file: "" }]);
    };

    const [formData, setFormData] = useState({
        title: "",
        board: "",
        grade: "",
    });

    useEffect(() => {
        if (subject) {
            setFormData({
                title: subject.title || "",
                board: subject.studentBoardedId || "",
                grade: subject.studentGradeId || "",
            });
            setPreviewImage(subject.fileUploadImg || null);
            setImagePreview(subject.fileUploadImg || null);
        }
    }, [subject]);

    // Handle form updates
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    console.log("gh", subject);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setImageError("");
        
        if (file) {
            // Validate file type
            const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
            if (!allowedTypes.includes(file.type)) {
                setImageError("Please select a valid image file (JPEG, PNG, JPG)");
                return;
            }
            
            // Validate file size (optional - e.g., 5MB limit)
            if (file.size > 5 * 1024 * 1024) {
                setImageError("Image size should be less than 5MB");
                return;
            }
            
            setSelectedImage(file);
            const previewUrl = URL.createObjectURL(file);
            setPreviewImage(previewUrl);
        }
    };

    const handleRemovePreview = () => {
        if (previewImage && previewImage.startsWith('blob:')) {
            URL.revokeObjectURL(previewImage);
        }
        setPreviewImage(null);
        setSelectedImage(null);
        setFileInputKey(Date.now()); // Reset file input
    };

    const handleClose = () => {
        setShowUploadModal(false);
        handleRemovePreview();
        setImageError("");
    };

    // Separate function for image upload
    const handleImageUpload = async () => {
        if (!selectedImage) {
            setImageError("Please select an image first");
            return;
        }
        
        setIsImageUploading(true);
        
        try {
            setLoading(true)
            // Create FormData for image upload
            const formDataToSend = new FormData();
            formDataToSend.append('id', subject._id);
            formDataToSend.append('fileUploadImg', selectedImage);
            formDataToSend.append('title', formData.title);
            formDataToSend.append('studentBoarded', formData.board);
            formDataToSend.append('studentGrade', formData.grade);

            const result = await dispatch(update_subject_chapter(formDataToSend));
            
            if (update_subject_chapter.fulfilled.match(result)) {
                  toastSuccess(result.payload.message)
               setTimeout(()=>{
                  
               navigate('/superadmin/syllabus_management')
                },1000)
            }
        } catch (error) {
            console.error("Image upload failed:", error);
            setImageError("Failed to upload image. Please try again.");
        } finally {
            setLoading(false)
            setIsImageUploading(false);
        }
    };

    // Separate function for form update (without image)
    const handleFormSubmit = async (e) => {
        e.preventDefault();
        
        const updateData = {
            id: subject._id,
            title: formData.title,
            studentBoarded: formData.board,
            studentGrade: formData.grade,
        };

        try {
            setLoading(true)

            const result = await dispatch(update_subject_chapter(updateData));
            
             if (update_subject_chapter.fulfilled.match(result)) {
                  toastSuccess(result.payload.message)
               setTimeout(()=>{
                  
               navigate('/superadmin/syllabus_management')
                },1000)
            }
        } catch (error) {
               const errorMessage = error.message || "Update failed";
        toastError(errorMessage);
        } finally{
            setLoading(true)

        }
    };

    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />
            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container mt-5">
                        <div className="d-flex justify-content-between w-100 mt-2">
                            <p className="fw-semibold fs-5">Edit Syllabus</p>
                            <div className="text-center">
                                <a href="/superadmin/syllabus_management" className="btn px-3 me-2 py-2" style={{ background: "#170645", color: "#fff", fontSize: "14px" }}>
                                    <i className="fa-solid fa-arrow-left text-white me-2"></i> Back
                                </a>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-7">
                                <form className="px-0 py-2" onSubmit={handleFormSubmit}>
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">
                                            <p className="small">Book Cover Image</p>
                                            <img
                                                src={imagePreview || subject?.fileUploadImg}
                                                alt="Avatar"
                                                className="image img-fluid"
                                                style={{ width: '100%', height: '190px' }}
                                            />
                                        </label>
                                        <div className="col-sm-8 align-content-center">
                                            <a 
                                                className="text-dark col-9" 
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => setShowUploadModal(true)}
                                            >
                                                <i className="fas fa-plus fs-5 rounded-1 me-2" style={{ backgroundColor: '#170645', color: '#fff', padding: '5px', cursor: 'pointer' }}></i>
                                                <span className="mb-3">Upload Image</span>
                                            </a>
                                        </div>
                                    </div>
                                    
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Book Title :</label>
                                        <div className="col-sm-8">
                                            <input
                                                type="text"
                                                name="title"
                                                value={formData.title}
                                                onChange={handleChange}
                                                className="form-control"
                                            />
                                        </div>
                                    </div>

                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Board :</label>
                                        <div className="col-sm-8">
                                            <select
                                                name="board"
                                                value={formData.board}
                                                onChange={handleChange}
                                                className="form-control"
                                            >
                                                <option value="">Select Board</option>
                                                {student_boards && student_boards.map((board) => (
                                                    <option key={board._id} value={board._id}>
                                                        {board.board_name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Grade :</label>
                                        <div className="col-sm-8">
                                            <select
                                                name="grade"
                                                value={formData.grade}
                                                onChange={handleChange}
                                                className="form-control"
                                            >
                                                <option value="">Select Grade</option>
                                                {grades && grades.map((grade) => (
                                                    <option key={grade._id} value={grade._id}>
                                                        {grade.grade_name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    
                                    <div className="d-flex w-75 text-center justify-content-center mt-5">
                                        <div className="text-start">
                                            <button type="submit" className="btn rounded-2 ms-4" style={{ backgroundColor: '#170645', color: '#fff', fontSize: '15px', padding: '10px 35px' }}>
                                               {loading ? "Updating..." : "Update"} 
                                            </button>
                                        </div>
                                        <div className="text-start">
                                            <a href="/superadmin/syllabus_management">
                                                <button type="button" className="btn rounded-2 ms-4" style={{border: '1px solid #170645', color: '#000', fontSize: '15px', padding: '10px 35px' }}>
                                                    Back
                                                </button>
                                            </a>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Image Upload Modal */}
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
                        <div className="invalid-feedback d-block mt-1">{imageError}</div>
                    )}
                    {previewImage && (
                        <div className="mt-3 text-center">
                            <img
                                src={previewImage}
                                alt="Preview"
                                style={{ maxWidth: "200px", borderRadius: "8px", objectFit: "cover" }}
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
                            padding: "10px 16px",
                            backgroundColor: "#06103B",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            fontSize: "14px",
                            fontWeight: "500",
                            cursor: "pointer",
                        }}
                        onClick={handleImageUpload}
                        disabled={is_image_uploading}
                    >
                        {is_image_uploading ? "Processing Please wait..." : "Upload"}
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default Edit_Syllabus;