import React, { useEffect, useRef, useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import { useDispatch, useSelector } from "react-redux";
import { getAllVideos } from "../../redux/super_admin/artdrawingSlice";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button"; // Import Button for modal footer
import Sidebar from "../../layouts/sidebar";


const Art_Drawings = () => {
  const dispatch = useDispatch();
  const {
    data: videos = [],
    loading = false,
    error = null,
    totalVideos = 0,
  } = useSelector((state) => state.artsdrawingvideo || {});

  const [showModal, setShowModal] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const handleVideoClick = (video) => {
    setSelectedVideo(video.video);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedVideo(null);
  };

  useEffect(() => {
    dispatch(getAllVideos());
  }, [dispatch]);

  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  return (
    <>
      <div className="dashboard">
        <SuperAdminNavBar toggleSidebar={toggleSidebar} />

        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
              <div className="my-4">
                <p className="fw-semibold fs-5">
                  <span data-translate>Art & Drawings </span>
                </p>
              </div>
              <div className="container">
                <div className="row gy-3 gx-5">
                  {videos.map((video) => (
                    <div className="col-xl-2 col-lg-2 col-md-4" key={video._id}>
                      <div
                        className="card p-3 border-0 bg-light"
                        style={{ height: "261px" }}
                      >
                        <div
                          className="position-relative"
                          onClick={() => handleVideoClick(video)}
                          style={{ cursor: "pointer" }}
                        >
                    <img src="https://as1.ftcdn.net/v2/jpg/09/25/47/98/1000_F_925479874_tOlUj3WQn2uHoyVcPWfLHxuAGYVy4KKt.jpg" className="img-fluid rounded-2 book-width-height play-image" style={{ objectFit: 'cover' }} />
                          <button
                            className="btn btn-dark position-absolute top-50 start-50 translate-middle rounded-circle"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleVideoClick(video);
                            }}
                          >
                            <i className="bi bi-play-fill fs-4"></i>
                          </button>
                        </div>
                        <div className="pt-2">
                          <p className="text-center mb-0 small fw-semibold text-uppercase text-dark">
                            {video.video_title}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Modal for playing the selected video */}
                <Modal
                  show={showModal}
                  onHide={handleCloseModal}
                  size="lg"
                  centered
                >
                  <Modal.Header closeButton>
                    <Modal.Title>Video Player</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>
                    <div className="ratio ratio-16x9">
                      <video
                        controls
                        controlsList="nodownload noremoteplayback"
                        onContextMenu={(e) => e.preventDefault()}
                        className="w-100"
                      >
                        <source src={selectedVideo} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  </Modal.Body>
                </Modal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Art_Drawings;
