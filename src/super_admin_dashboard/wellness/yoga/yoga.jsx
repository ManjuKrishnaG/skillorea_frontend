import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useDebounce } from "../../../hooks/useDebounce.js";
import {
  get_list_yoga_data,
  deleteYogaVideoThunk,
  updateYogaData
} from "../../../redux/super_admin/skill_developmentSlice";
import Sidebar from "../../../layouts/sidebar.jsx";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";
import "../../../styles/super_admin/yoga.css";
import { toastSuccess, toastError } from "../../../utils/toastUtils";
import { useFormik } from "formik";
import * as Yup from "yup";

const Yoga_Details = () => {
  const savedPageRef = useRef(null);
  const dispatch = useDispatch();
  const [isToggled, setIsToggled] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [selectedDetailsYogaView, setSelectedYogadataView] = useState(null);
  const [editVideo, setEditVideo] = useState(null);
  const [yogaVideoFile, setYogaVideoFile] = useState(null);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [videoDuration, setVideoDuration] = useState(null);
  
  // Modal state management
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const yogaDetailViewClick = (data) => {
    setSelectedYogadataView(data);
    setShowViewModal(true);
  };

  const debouncedSearch = useDebounce(searchTerm, 500);

  const {
    yogaData,
    totalPages,
    totalCount,
    loading,
   
    deleteLoading,

    updateLoading,
  } = useSelector((state) => state.skills);

  const totalYogaVideos = totalCount || 0;

  // Function to get video duration from a file
  const getVideoDuration = (file) => {
    return new Promise((resolve, reject) => {
      const video = document.createElement('video');
      video.preload = 'metadata';
      
      video.onloadedmetadata = function() {
        window.URL.revokeObjectURL(video.src);
        resolve(video.duration);
      };
      
      video.onerror = function() {
        reject("Invalid video. Please select a valid video file.");
      };
      
      video.src = URL.createObjectURL(file);
    });
  };

  // Format seconds to HH:MM:SS or MM:SS
  const formatDuration = (seconds) => {
    if (!seconds || isNaN(seconds)) return "00:00";
    
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Get duration from existing video URL
  const getDurationFromExistingVideo = async (videoUrl) => {
    if (!videoUrl) return null;
    
    try {
      const response = await fetch(videoUrl);
      const blob = await response.blob();
      return await getVideoDuration(blob);
    } catch (error) {

      return null;
    }
  };

  // Validation schema for yoga video update
  const yogaUpdateValidationSchema = Yup.object().shape({
    yoga_video_title: Yup.string()
      .required("Video title is required")
      .min(3, "Video title must be at least 3 characters"),
    description: Yup.string()
      .required("Description is required")
      .min(10, "Description must be at least 10 characters"),
    status: Yup.number()
      .required("Status is required")
      .oneOf([1, 2], "Status must be either Active or Inactive"),
  });

  // Formik for edit form
  const editFormik = useFormik({
    enableReinitialize: true,
    initialValues: {
      id: editVideo?._id || "",
      yoga_video_title: editVideo?.yoga_video_title || "",
      description: editVideo?.description || "",
      status: editVideo?.status || 1,
      video_time_duration: editVideo?.video_time_duration || "", // Add duration to formik values
    },

    validationSchema: yogaUpdateValidationSchema,
   onSubmit: async (values, { setSubmitting }) => {
  try {
    setIsProcessing(true);
    setUploadProgress(0);

    // Create FormData for file upload
    const formData = new FormData();
    formData.append("id", values.id);
    formData.append("yoga_video_title", values.yoga_video_title);
    formData.append("description", values.description);
    formData.append("status", values.status.toString());

    // Add files
    if (yogaVideoFile) {
      formData.append("yoga_video", yogaVideoFile);
    }
    if (thumbnailFile) {
      formData.append("thumbnail", thumbnailFile);
    }

    // Determine final duration to send
    let finalDuration = "";
    if (yogaVideoFile && videoDuration) {
      // New video uploaded with extracted duration
      finalDuration = formatDuration(videoDuration);
   
    } else if (!yogaVideoFile && editVideo?.video_time_duration) {
      // No new video, keep existing duration
      finalDuration = editVideo.video_time_duration;
     
    }

    // Send duration (simplified - only send one field)
    if (finalDuration) {
      formData.append("video_time_duration", finalDuration);
  
    }

   
    for (let [key, value] of formData.entries()) {
      if (key === 'yoga_video' || key === 'thumbnail') {

      } else {
     
      }
    }

    // Dispatch the update action
    const result = await dispatch(updateYogaData({
      id: values.id,
      data: formData,
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total) {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setUploadProgress(percentCompleted);
        }
      }
    })).unwrap();

    if (result.statusCode === 200) {
      toastSuccess(result.message || "Yoga video updated successfully");
      
      // Verify duration was saved
      if (finalDuration && (!result.data?.video_time_duration || result.data.video_time_duration !== finalDuration)) {
      }

      // Reset states and close modal
      setUploadProgress(0);
      setVideoDuration(null);
      setShowEditModal(false);
      setYogaVideoFile(null);
      setThumbnailFile(null);

      // Refresh the list
      dispatch(get_list_yoga_data({
        page: currentPage,
        limit: 10,
        search: debouncedSearch
      }));
    } else {
      toastError(result.message || "Failed to update yoga video");
    }
  } catch (error) {
    
    
    let errorMessage = "Something went wrong while updating";
    if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.message) {
      errorMessage = error.message;
    }
    
    toastError(errorMessage);
  } finally {
    setSubmitting(false);
    setIsProcessing(false);
    setUploadProgress(0);
  }
}
  });

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  useEffect(() => {
    if (searchTerm.trim() !== "") {
      if (savedPageRef.current === null) {
        savedPageRef.current = currentPage;
      }
      setCurrentPage(1);
    } else {
      if (savedPageRef.current !== null) {
        setCurrentPage(savedPageRef.current);
        savedPageRef.current = null;
      }
    }
  }, [searchTerm, currentPage]);

  useEffect(() => {
    // Make sure we're passing the correct page parameter to the API
    dispatch(get_list_yoga_data({
      page: currentPage,  // This should be correctly passed to the API
      limit: 10,
      search: debouncedSearch
    }));
  }, [dispatch, currentPage, debouncedSearch]);

  useEffect(() => {
  }, [totalPages, yogaData, currentPage, totalCount]);

  const handleSearchInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleDeleteClick = (video) => {
    setSelectedVideo(video);
    setShowDeleteModal(true);
  };

  const handleEditClick = async (video) => {
    setEditVideo(video);
    setYogaVideoFile(null);
    setThumbnailFile(null);
    setVideoDuration(null);
    setUploadProgress(0);
    
    // Try to extract duration from existing video if not already available
    if (video.video && !video.video_time_duration) {
      try {
        const duration = await getDurationFromExistingVideo(video.video);
        if (duration) {
          // Update the local state with the extracted duration
          setEditVideo(prev => ({
            ...prev,
            video_time_duration: formatDuration(duration)
          }));
        }
      } catch (error) {

      }
    }
    
    setShowEditModal(true);
  };

  const confirmDelete = async () => {
    if (!selectedVideo) return;

    try {
      const result = await dispatch(deleteYogaVideoThunk(selectedVideo._id)).unwrap();

      if (result.statusCode === 201) {
        toastSuccess(result.message || "Yoga video deleted successfully");

        // Close the modal
        setShowDeleteModal(false);

        // Refresh the list
        dispatch(get_list_yoga_data({
          page: currentPage,
          limit: 10,
          search: debouncedSearch
        }));
      } else {
        toastError(result.message || "Failed to delete yoga video");
      }
    } catch (error) {
      toastError(error.message || "Something went wrong while deleting");
    } finally {
      setSelectedVideo(null);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages && !loading) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1 && !loading) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handlePageChange = (pageNumber) => {
    if (
      pageNumber >= 1 &&
      pageNumber <= totalPages &&
      pageNumber !== currentPage &&
      !loading
    ) {
      setCurrentPage(pageNumber);
    }
  };

  const generatePageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
      let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

      if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
      }

      if (startPage > 1) {
        pages.push(1);
        if (startPage > 2) {
          pages.push('ellipsis-start');
        }
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }

      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          pages.push('ellipsis-end');
        }
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const renderPagination = () => {
    // Show pagination only if we have data and multiple pages
    if (!yogaData || yogaData.length === 0 || !totalPages || totalPages <= 1) {
      return null;
    }

    const pageNumbers = generatePageNumbers();

    return (
      <div className="yoga-pagination">
        <div className="yoga-pagination-info">
          Showing {((currentPage - 1) * 10) + 1} to{" "}
          {Math.min(currentPage * 10, totalYogaVideos)} of {totalYogaVideos} entries
        </div>

        <div className="yoga-pagination-buttons">
          <button
            className={`btn btn-sm ${currentPage === 1 ? "btn-outline-secondary" : "btn-primary"}`}
            disabled={currentPage === 1 || loading}
            onClick={handlePreviousPage}
          >
            <i className="fas fa-chevron-left me-1"></i> Prev
          </button>

          {pageNumbers.map((num, index) => {
            if (num === "ellipsis-start" || num === "ellipsis-end") {
              return (
                <button key={`${num}-${index}`} className="btn btn-sm btn-outline-secondary" disabled>
                  ...
                </button>
              );
            }
            return (
              <button
                key={num}
                className={`btn btn-sm ${num === currentPage ? "btn-primary active" : "btn-outline-primary"}`}
                onClick={() => handlePageChange(num)}
                disabled={loading || num === currentPage}
              >
                {num}
              </button>
            );
          })}

          <button
            className={`btn btn-sm ${currentPage >= totalPages ? "btn-outline-secondary" : "btn-primary"}`}
            disabled={currentPage >= totalPages || loading}
            onClick={handleNextPage}
          >
            Next <i className="fas fa-chevron-right ms-1"></i>
          </button>
        </div>
      </div>
    );
  };

  // Function to validate file size
  const validateFileSize = (file, maxSizeMB) => {
    if (!file) return true;

    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      toastError(`File size too large. Maximum allowed is ${maxSizeMB}MB`);
      return false;
    }
    return true;
  };

  // Handle video file selection with validation and duration extraction
  const handleVideoFileChange = async (e) => {
    const file = e.target.files[0];
    if (file && validateFileSize(file, 50)) {
      setYogaVideoFile(file);
      
      try {
        // Extract duration from the video file
        const duration = await getVideoDuration(file);
        setVideoDuration(duration);
        // Update formik value for display
        editFormik.setFieldValue("video_time_duration", formatDuration(duration));
      } catch (error) {
        toastError(error || "Failed to get video duration");
        setVideoDuration(null);
        editFormik.setFieldValue("video_time_duration", "");
        e.target.value = "";
      }
    } else {
      e.target.value = "";
    }
  };

  // Handle thumbnail file selection with validation
  const handleThumbnailFileChange = (e) => {
    const file = e.target.files[0];
    if (file && validateFileSize(file, 5)) {
      setThumbnailFile(file);
    } else {
      e.target.value = "";
    }
  };

  // Close modal handlers
  const closeViewModal = () => {
    setShowViewModal(false);
    setSelectedYogadataView(null);
  };

  const closeEditModal = () => {
    setShowEditModal(false);
    setEditVideo(null);
    editFormik.resetForm();
    setYogaVideoFile(null);
    setThumbnailFile(null);
    setVideoDuration(null);
    setUploadProgress(0);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setSelectedVideo(null);
  };

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />

        <div id="page-content-wrapper">
          <div className="container mt-5">
            <div className="d-flex justify-content-between w-100 mt-4">
              <p className="fw-semibold fs-5">Yoga Management</p>

              <div className="text-center">
                <a
                  href="/superadmin/yoga/add"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-plus text-white"></i>Add Yoga Video
                </a>
              </div>
            </div>

            <div className="card">
              <div
                className="card-header text-white d-flex justify-content-between align-items-center"
                style={{ backgroundColor: "#170645" }}
              >
                <p className="mb-0">Yoga Video Details</p>

                <div className="d-flex">
                  <input
                    value={searchTerm}
                    onChange={handleSearchInputChange}
                    type="text"
                    className="form-control me-2"
                    placeholder="Search videos..."
                  />

                  {/* <button className="btn btn-light">
                    <i
                      className="fa-solid fa-filter"
                      style={{ color: "#170645" }}
                    ></i>
                  </button> */}
                </div>
              </div>

              <div className="table-responsive">
                <table className="table table-striped mb-0">
                  <thead className="table-dark">
                    <tr className="bg-light text-dark">
                      <th className="p-2 text-dark small">S.No</th>
                      <th className="p-2 text-dark small">Video Title</th>
                      <th className="p-2 text-dark small">Description</th>
                      <th className="p-2 text-dark small">Duration</th>
                      <th className="p-2 text-dark small">Status</th>
                      <th className="p-2 text-dark small">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {loading && (
                      <tr>
                        <td className="text-center" colSpan="6">
                          <div className="d-flex justify-content-center">
                            <div className="spinner-border text-primary" role="status">
                              <span className="visually-hidden">Loading...</span>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}

                    {!loading && yogaData && yogaData.length > 0 ? (
                      yogaData.map((video, index) => (
                        <tr key={video._id}>
                          <td>{(currentPage - 1) * 10 + index + 1}</td>
                          <td>{video.yoga_video_title}</td>
                          <td>
                            {video.description && video.description.length > 50
                              ? `${video.description.substring(0, 50)}...`
                              : video.description || "No description"}
                          </td>
                          <td>{video.video_time_duration || "N/A"}</td>
                          <td>
                            <span
                              className={`badge ${video.status === 1 ? "bg-success" : "bg-danger"}`}
                            >
                              {video.status === 1 ? "Active" : "Inactive"}
                            </span>
                          </td>
                          <td>
                            <button
                              className="btn btn-primary btn-sm me-1"
                              onClick={() => yogaDetailViewClick(video)}
                            >
                              <i className="fas fa-eye"></i>
                            </button>
                            <button
                              className="btn btn-warning text-white btn-sm me-1"
                              onClick={() => handleEditClick(video)}
                            >
                              <i className="fas fa-edit"></i>
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDeleteClick(video)}
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      !loading && (
                        <tr>
                          <td className="text-center" colSpan="6">
                            No yoga videos found
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {renderPagination()}
          </div>
        </div>
      </div>

      {/* View Modal */}
      {showViewModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Yoga Video Details</h5>
              </div>
              <div className="modal-body">
                {selectedDetailsYogaView && (
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <h6 className="fw-bold">Yoga Video Title:</h6>
                      <p>{selectedDetailsYogaView.yoga_video_title}</p>
                    </div>

                    <div className="col-md-6 mb-3">
                      <h6 className="fw-bold">Yoga Video Duration:</h6>
                      <p>{selectedDetailsYogaView.video_time_duration || "N/A"}</p>
                    </div>
                    
                    <div className="col-12 mb-3">
                      <h6 className="fw-bold">Description:</h6>
                      <p>{selectedDetailsYogaView.description || "No description available"}</p>
                    </div>

                    <div className="col-md-6 mb-3">
                      <h6 className="fw-bold">Thumbnail Image:</h6>
                      {selectedDetailsYogaView.thumbnail ? (
                        <img
                          src={selectedDetailsYogaView.thumbnail}
                          alt="Yoga Thumbnail"
                          className="img-fluid rounded"
                          style={{ maxHeight: "200px", width: "auto" }}
                        />
                      ) : (
                        <p>No thumbnail available</p>
                      )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <h6 className="fw-bold">Videos :</h6>
                      {selectedDetailsYogaView.video ? (
                        <video
                          controls
                          className="img-fluid rounded"
                          style={{ maxHeight: "200px", width: "auto" }}
                        >
                          <source src={selectedDetailsYogaView.video} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      ) : (
                        <p>No video available</p>
                      )}
                    </div>
                     <div className="col-md-6 mb-3">
                      <h6 className="fw-bold">Status:</h6>
                      <span
                        className={`badge ${selectedDetailsYogaView.status === 1 ? "bg-success" : "bg-danger"}`}
                      >
                        {selectedDetailsYogaView.status === 1 ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={closeViewModal}
                   style={{
                    backgroundColor: " #170645",
                    color: "#fff",
                    fontSize: "15px",
                    padding: "8px 25px",
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Yoga Video</h5>
              </div>
              <div className="modal-body">
                {editVideo && (
                  <form onSubmit={editFormik.handleSubmit}>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Yoga Video Title:</label>
                        <input
                          type="text"
                          className={`form-control ${editFormik.touched.yoga_video_title && editFormik.errors.yoga_video_title ? 'is-invalid' : ''}`}
                          name="yoga_video_title"
                          value={editFormik.values.yoga_video_title}
                          onChange={editFormik.handleChange}
                          onBlur={editFormik.handleBlur}
                        />
                        {editFormik.touched.yoga_video_title && editFormik.errors.yoga_video_title && (
                          <div className="invalid-feedback">
                            {editFormik.errors.yoga_video_title}
                          </div>
                        )}
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Video Duration:</label>
                        <input
                          type="text"
                          className="form-control"
                          name="video_time_duration"
                          value={editFormik.values.video_time_duration || editVideo.video_time_duration || "N/A"}
                          disabled
                        />
                        <small className="text-muted">
                          {yogaVideoFile 
                            ? "Duration extracted from uploaded video" 
                            : "Current video duration"}
                        </small>
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Status:</label>
                        <div className="d-flex gap-3 mt-2">
                          <div className="form-check">
                            <input
                              type="radio"
                              className="form-check-input"
                              name="status"
                              value={1}
                              checked={editFormik.values.status === 1}
                              onChange={editFormik.handleChange}
                            />
                            <label className="form-check-label">Active</label>
                          </div>
                          <div className="form-check">
                            <input
                              type="radio"
                              className="form-check-input"
                              name="status"
                              value={2}
                              checked={editFormik.values.status === 2}
                              onChange={editFormik.handleChange}
                            />
                            <label className="form-check-label">Inactive</label>
                          </div>
                        </div>
                        {editFormik.touched.status && editFormik.errors.status && (
                          <div className="text-danger small">
                            {editFormik.errors.status}
                          </div>
                        )}
                      </div>

                      <div className="col-12 mb-3">
                        <label className="form-label fw-bold">Description:</label>
                        <textarea
                          className={`form-control ${editFormik.touched.description && editFormik.errors.description ? 'is-invalid' : ''}`}
                          name="description"
                          rows="3"
                          value={editFormik.values.description}
                          onChange={editFormik.handleChange}
                          onBlur={editFormik.handleBlur}
                        />
                        {editFormik.touched.description && editFormik.errors.description && (
                          <div className="invalid-feedback">
                            {editFormik.errors.description}
                          </div>
                        )}
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Update Videos :</label>
                        <input
                          type="file"
                          className="form-control"
                          accept="video/*"
                          onChange={handleVideoFileChange}
                        />
                        <small className="text-muted">Leave empty to keep current video (Max: 50MB)</small>
                        {yogaVideoFile && (
                          <div className="mt-1 small text-success">
                            Selected: {yogaVideoFile.name} ({(yogaVideoFile.size / 1024 / 1024).toFixed(2)}MB)
                            {videoDuration && (
                              <span className="d-block">Duration: {formatDuration(videoDuration)}</span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Update Thumbnail Image:</label>
                        <input
                          type="file"
                          className="form-control"
                          accept="image/*"
                          onChange={handleThumbnailFileChange}
                        />
                        <small className="text-muted">Leave empty to keep current thumbnail (Max: 5MB)</small>
                        {thumbnailFile && (
                          <div className="mt-1 small text-success">
                            Selected: {thumbnailFile.name} ({(thumbnailFile.size / 1024 / 1024).toFixed(2)}MB)
                          </div>
                        )}
                      </div>

                      <div className="col-md-6 mb-3">
                        <h6 className="fw-bold">Current Video :</h6>
                        {editVideo.video ? (
                          <div>
                            <video
                              controls
                              className="img-fluid rounded"
                              style={{ maxHeight: "150px", width: "auto" }}
                            >
                              <source src={editVideo.video} type="video/mp4" />
                              Your browser does not support the video tag.
                            </video>
                            <div className="mt-1 small text-muted">
                              Duration: {editVideo.video_time_duration || "Not available"}
                            </div>
                          </div>
                        ) : (
                          <p>No video available</p>
                        )}
                      </div>

                      <div className="col-md-6 mb-3">
                        <h6 className="fw-bold">Current Thumbnail Image:</h6>
                        {editVideo.thumbnail ? (
                          <img
                            src={editVideo.thumbnail}
                            alt="Current Thumbnail"
                            className="img-fluid rounded"
                            style={{ maxHeight: "150px", width: "auto" }}
                          />
                        ) : (
                          <p>No thumbnail available</p>
                        )}
                      </div>

                      {/* Upload Progress Bar */}
                      {uploadProgress > 0 && uploadProgress < 100 && (
                        <div className="col-12 mt-3">
                          <div className="progress">
                            <div
                              className="progress-bar progress-bar-striped progress-bar-animated"
                              role="progressbar"
                              style={{ width: `${uploadProgress}%` }}
                              aria-valuenow={uploadProgress}
                              aria-valuemin="0"
                              aria-valuemax="100"
                            >
                              {uploadProgress}%
                            </div>
                          </div>
                          <small className="text-muted">Uploading files... Please wait.</small>
                        </div>
                      )}
                    </div>

                    <div className="modal-footer">
                      <button
                        className="btn"
                        onClick={closeEditModal}
                        disabled={isProcessing}
                        style={{
                          border: "1px solid #170645",
                          color: "#000",
                          fontSize: "15px",
                          padding: "10px 35px",
                        }}
                      >
                        close
                      </button>
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={editFormik.isSubmitting || updateLoading || isProcessing}
                      >
                        {isProcessing ? "Processing..." : (editFormik.isSubmitting || updateLoading ? "Updating..." : "Update Video")}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Delete Yoga Video</h5>
              </div>
              <div className="modal-body">
                <p className="text-center">Are you sure you want to delete?</p>
                <p className="text-center fw-bold">{selectedVideo?.yoga_video_title}</p>
 <div className="w-100 d-flex justify-content-center">
                <div className="alert alert-danger alert-dismissible fade show m-0 text-center p-2 w-75" role="alert">
                  <p className="text-center text-muted mb-0 small">
                  <i className="fas fa-exclamation-triangle text-danger"
                   style={{ backgroundColor: "transparent" }}></i>{" "}
                  You cannot recover the data after deleting.
                  </p>
                </div>
                </div>
              </div>

              <div className="modal-footer d-flex justify-content-center">
              
                <button
                  onClick={confirmDelete}
                  type="button"
                className="btn btn-custom"
                  disabled={deleteLoading}
                >
                  {deleteLoading ? "Deleting..." : "Delete"}
                </button>
                <button
                type="button"
                className="btn border border-2"
                data-bs-dismiss="modal"
                onClick={closeDeleteModal}
                  disabled={deleteLoading}
              >
                Close
              </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Yoga_Details;