// UploadAnswers.jsx
import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { io } from "socket.io-client";
import axios from "axios";
import {
  Card,
  ProgressBar,
  Spinner,
  Alert,
  Button,
  Container,
  Row,
  Col,
  Modal,
} from "react-bootstrap";

const UploadAnswers = () => {
  const { sessionId } = useParams();
  const questionId = new URLSearchParams(window.location.search).get(
    "questionId"
  );
  const fileInputRef = useRef(null);
  const API_BASE_URL = import.meta.env.VITE_API_BASE_AI_URL;

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [socket, setSocket] = useState(null);
  const [alert, setAlert] = useState({
    show: false,
    message: "",
    variant: "success",
  });
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);
  const [selectedGalleryImages, setSelectedGalleryImages] = useState([]);

  useEffect(() => {
    if (!sessionId || !questionId) return;

    const newSocket = io(`${API_BASE_URL}`);
    setSocket(newSocket);

    const room = `${sessionId}_${questionId}`;
    newSocket.emit("join_session", room);

    newSocket.on("image_uploaded", ({ images }) => {
      console.log("📥 Images received from socket:", images);
    });

    return () => newSocket.disconnect();
  }, [sessionId, questionId]);

  // Simulate loading gallery images (in a real app, you would fetch these)
  useEffect(() => {
    // This is just a mock - replace with actual gallery image loading logic
    const mockGalleryImages = [
      { id: 1, uri: "https://via.placeholder.com/150?text=Gallery+1" },
      { id: 2, uri: "https://via.placeholder.com/150?text=Gallery+2" },
      { id: 3, uri: "https://via.placeholder.com/150?text=Gallery+3" },
      { id: 4, uri: "https://via.placeholder.com/150?text=Gallery+4" },
      { id: 5, uri: "https://via.placeholder.com/150?text=Gallery+5" },
      { id: 6, uri: "https://via.placeholder.com/150?text=Gallery+6" },
    ];
    setGalleryImages(mockGalleryImages);
  }, []);

  // 📤 File select handler
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + selectedFiles.length > 5) {
      showAlert("You can upload a maximum of 5 files", "warning");
      return;
    }

    const newFiles = [...selectedFiles, ...files];
    setSelectedFiles(newFiles);
    setPreviewUrls([
      ...previewUrls,
      ...files.map((file) => URL.createObjectURL(file)),
    ]);
  };

  const showAlert = (message, variant = "success") => {
    setAlert({ show: true, message, variant });
    setTimeout(() => setAlert({ ...alert, show: false }), 5000);
  };

  // Handle gallery image selection
  const handleGallerySelect = (image) => {
    setSelectedGalleryImages((prev) => {
      if (prev.some((img) => img.id === image.id)) {
        return prev.filter((img) => img.id !== image.id);
      } else {
        return [...prev, image];
      }
    });
  };

  // Add selected gallery images to upload list
  const addGalleryImages = () => {
    if (selectedGalleryImages.length + selectedFiles.length > 5) {
      showAlert("Total images cannot exceed 5", "warning");
      return;
    }

    // Convert gallery images to File-like objects (in a real app, you'd need to properly convert these)
    const newFiles = [
      ...selectedFiles,
      ...selectedGalleryImages.map((img) => ({
        name: `gallery-image-${img.id}.jpg`,
        type: "image/jpeg",
        // In a real implementation, you'd need to properly handle the gallery image data
      })),
    ];

    setSelectedFiles(newFiles);
    setPreviewUrls([
      ...previewUrls,
      ...selectedGalleryImages.map((img) => img.uri),
    ]);
    setSelectedGalleryImages([]);
    setShowGalleryModal(false);
  };

  // Remove image from selection
  const removeImage = (index) => {
    const newFiles = [...selectedFiles];
    const newUrls = [...previewUrls];
    newFiles.splice(index, 1);
    newUrls.splice(index, 1);
    setSelectedFiles(newFiles);
    setPreviewUrls(newUrls);
  };

  // ⬆️ Upload files to backend
  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      showAlert("Please select image(s)", "warning");
      return;
    }

    const formData = new FormData();
    selectedFiles.forEach((file) => {
      formData.append("image", file);
    });
    formData.append("questionId", questionId);

    setIsUploading(true);
    setUploadProgress(0);


try {
  const response = await axios.post(
    `${API_BASE_URL}/api/upload_image_answers/${sessionId}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: (event) => {
        if (event.lengthComputable) {
          const progress = Math.round((event.loaded * 100) / event.total);
          setUploadProgress(progress);
        }
      },
    }
  );

  if (response.status >= 200 && response.status < 300) {
    showAlert("Uploaded successfully!", "success");
    setSelectedFiles([]);
    setPreviewUrls([]);
    setUploadProgress(0);
  } else {
    showAlert("Upload failed", "danger");
  }
} catch (error) {
  console.error("Upload error:", error);
  showAlert("Error while uploading", "danger");
} finally {
  setIsUploading(false);
}

  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow-sm">
            <Card.Header
              className="text-white text-uppercase"
              style={{ backgroundColor: "#06103B" }}
            >
              <h6 className="mb-0 py-2">
                <i className="bi bi-cloud-upload me-2"></i>Upload Your Answer
              </h6>
            </Card.Header>

            <Card.Body>
              {alert.show && (
                <Alert
                  variant={alert.variant}
                  onClose={() => setAlert({ ...alert, show: false })}
                  dismissible
                >
                  {alert.message}
                </Alert>
              )}

              <div className="text-center mb-4 mt-4">
                <input
                  type="file"
                  id="file-upload"
                  accept="image/*"
                  capture="environment"
                  multiple
                  onChange={handleFileChange}
                  className="d-none"
                  disabled={isUploading}
                  ref={fileInputRef}
                />
                <div className="d-flex justify-content-center gap-3">
                  <label
                    htmlFor="file-upload"
                    className="btn"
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
                  >
                    <i className="bi bi-camera me-2"></i>
                    Take Photo
                  </label>
                  <Button
                    className="btn-lg"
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
                    onClick={() => setShowGalleryModal(true)}
                    disabled={isUploading}
                  >
                    <i className="bi bi-images me-2"></i>
                    From Gallery
                  </Button>
                </div>
                <p className="text-muted mt-2 small fw-bold">
                  Maximum 5 images (JPEG, PNG) - {selectedFiles.length}/5
                  selected
                </p>
              </div>

              {isUploading && (
                <div className="mb-4">
                  <ProgressBar
                    now={uploadProgress}
                    label={`${uploadProgress}%`}
                    animated
                    striped
                    variant="success"
                  />
                  <div className="text-center mt-2">
                    <Spinner
                      animation="border"
                      variant="primary"
                      className="me-2"
                    />
                    Uploading...
                  </div>
                </div>
              )}

              {previewUrls.length > 0 && (
                <>
                  <h6 className="mb-3 fw-semibold">Selected Images</h6>
                  <div className="d-flex flex-wrap gap-3 mb-4">
                    {previewUrls.map((url, index) => (
                      <div
                        key={index}
                        className="position-relative image-thumbnail-wrapper"
                        style={{ width: "120px", height: "120px" }}
                      >
                        <img
                          src={url}
                          alt={`Preview ${index}`}
                          className="img-thumbnail rounded"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="btn btn-sm btn-danger position-absolute"
                          style={{
                            top: "1px",
                            right: "4px",
                            borderRadius: "50%",
                            padding: "2px 7px",
                            zIndex: 2,
                          }}
                          disabled={isUploading}
                        >
                         ×
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {selectedFiles.length > 0 && (
                <div className="d-grid">
                  <Button
                    onClick={handleUpload}
                    disabled={isUploading}
                    size="lg"
                    style={{
                      padding: "10px 0",

                      backgroundColor: "#06103B",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    {isUploading ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                          className="me-2"
                        />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-send me-2"></i>
                        Submit Answer
                      </>
                    )}
                  </Button>
                </div>
              )}
            </Card.Body>

            <Card.Footer className="text-muted small">
              <i className="bi bi-info-circle me-1"></i>
              Make sure your images are clear and readable
            </Card.Footer>
          </Card>
        </Col>
      </Row>

      {/* Gallery Modal */}
      <Modal
        show={showGalleryModal}
        onHide={() => setShowGalleryModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Select Images from Gallery</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="d-flex flex-wrap gap-3">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className={`position-relative gallery-image ${
                  selectedGalleryImages.some((img) => img.id === image.id)
                    ? "selected"
                    : ""
                }`}
                onClick={() => handleGallerySelect(image)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={image.uri}
                  alt={`Gallery ${image.id}`}
                  className="img-thumbnail"
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                  }}
                />
                {selectedGalleryImages.some((img) => img.id === image.id) && (
                  <div className="position-absolute top-0 end-0 m-1 bg-primary text-white rounded-circle p-1">
                    <i className="bi bi-check"></i>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowGalleryModal(false)}
          >
            Cancel
          </Button>
          <Button variant="primary" onClick={addGalleryImages}>
            Add Selected ({selectedGalleryImages.length})
          </Button>
        </Modal.Footer>
      </Modal>

      <style>{`
        .image-thumbnail-wrapper:hover .delete-btn {
          opacity: 1 !important;
        }
        .gallery-image.selected {
          border: 3px solid #0d6efd !important;
        }
        .gallery-image:hover {
          opacity: 0.8;
        }
      `}</style>
    </Container>
  );
};

export default UploadAnswers;
