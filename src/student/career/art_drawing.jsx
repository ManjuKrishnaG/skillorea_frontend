import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import Modal from "react-bootstrap/Modal";
import { getAllVideos } from "../../redux/super_admin/artdrawingSlice.js";

const Art_Drawing = () => {
  const dispatch = useDispatch();
  const {
    data: videos = [],
    loading = false,
    error = null,
    totalVideos = 0,
  } = useSelector((state) => state.artsdrawingvideo || {});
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
  const [translate, setTranslate] = useState(false);
  const { langCode, langName, translations } = useSelector(
    (state) => state.language
  );

  useEffect(() => {
    document.querySelectorAll("[data-translate]").forEach((el) => {
      if (!el.hasAttribute("data-original")) {
        el.setAttribute("data-original", el.textContent.trim());
      }
    });
  }, []);

  const textArray = Array.from(
    document.querySelectorAll("[data-translate]")
  ).map((el) => ({
    original: el.getAttribute("data-original"),
    translated: el.getAttribute("data-original"),
  }));
  const [subjects, setSubjects] = useState([]);

  const [showModal, setShowModal] = useState(false);

  //   useEffect(() => {
  //     // Check if the current time falls outside the allowed range
  //     const checkTime = () => {
  //       const now = new Date();
  //       const hours = now.getHours();
  //       const minutes = now.getMinutes();


  //       // Define time ranges in 24-hour format
  //       const isMorning = hours >= 5 && hours < 7;
  //       const isAfternoon =
  //         hours === 15 || hours === 16 || (hours === 17 && minutes === 0);
  //       const isEvening =
  //         hours === 18 || (hours === 19 && minutes < 60) || hours === 20;



  //       // Show modal if not within the allowed time ranges
  //       if (!(isMorning || isAfternoon || isEvening)) {
  //         setShowModal(true);
  //       } else {
  //         setShowModal(false);
  //       }
  //     };

  //     checkTime();
  //   }, []); // Run on initial load

  const handleClose = () => {
    setShowModal(false);
  };

  useEffect(() => {
    const fetchStudentSubjects = async () => {
      try {
        // Retrieve data from localStorage
        const student_board_id = localStorage.getItem("student_board_id");
        const student_grade_id = localStorage.getItem("student_grade_id");

        if (!student_board_id || !student_grade_id) {
          console.error("Board ID or Grade ID not found in localStorage");
          return;
        }

        // Prepare the payload
        const studentData = {
          boardId: student_board_id,
          gradeId: student_grade_id,
        };

        // Call the API
        const response = await get_Student_subject_list_api(studentData);

        // Handle response
        if (response.status === 201) {
          setSubjects(response.data.data); // Store the subjects in state
        } else if (response.status === 400) {
          console.error("Bad Request: Check the sent data.");
        } else if (response.status === 500) {
          console.error("Server Error: Try again later.");
        } else {
          console.error("Unexpected status:", response.status);
        }
      } catch (error) {
        console.error("Error fetching student subjects:", error);
      }
    };

    // Trigger API call on component mount
    fetchStudentSubjects();
  }, []);

  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  useEffect(() => {
    if (translations) {
      // Delay execution slightly to let React finish rendering
      setTimeout(() => {
        document.querySelectorAll("[data-translate]").forEach((element) => {
          const originalText =
            element.getAttribute("data-original") || element.innerText.trim();
          const translationsArray = Array.isArray(translations)
            ? translations
            : Object.values(translations || {});
          const translationEntry = translationsArray.find(
            (t) =>
              t.original.trim().toLowerCase() === originalText.toLowerCase()
          );
          if (translationEntry) {
            element.innerText = translationEntry.translated;
          }
        });
      }, 50);
    }
  }, [translations]);

  useEffect(() => {
    if (textArray && textArray.length > 0) {
      dispatch(
        changeLanguageAsync({
          langCode: localStorage.getItem("langCode"),
          langName: localStorage.getItem("langName"),
          translationArray: textArray,
        })
      );
    }
    return () => clearTimeout(timer);
  }, [dispatch]);

  const filtervideos = videos.reduce((acc, video) => {
    if (!acc[video.skill_type]) {
      acc[video.skill_type] = [];
    }
    acc[video.skill_type].push(video);
    return acc;
  }, {});

  const groupedVideos = {
    Art: filtervideos.Art || [],
    Craft: filtervideos.Craft || [],
  };


  return (
    <>
      {/*      
            {showModal && (
                <div
                    className="modal fade show d-flex align-items-center justify-content-center"
                    tabIndex="-1"
                    style={{ backgroundColor: 'rgba(0,0,0,0.5)', height: '100vh' }}
                >
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Access Denied</h5>
                            </div>
                            <div className="modal-body">
                                <p>You can only access this page between 5:00 AM - 7:00 AM or 6:00 PM - 9:00 PM.</p>
                            </div>
                            <div className="modal-footer d-flex justify-content-center">
                                <button
                                    className="btn btn-custom"
                                    onClick={() => (window.location.href = '/dashboard')}
                                >
                                    Go Home
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )} */}

      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />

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
                {Object.keys(groupedVideos).map((skillType) => (
                  <div key={skillType} className="mb-4">
                    <h4 className="text-dark text-uppercase mb-3">
                      {skillType}
                    </h4>
                    <div className="row">
                      {groupedVideos[skillType].map((video) => (
                        <div
                          className="col-xl-2 col-lg-2 col-md-4"
                          key={video._id}
                        >
                          <div
                            className="card p-3 border-0 bg-light"
                            style={{ height: "300px" }}
                          >
                            <div
                              className="position-relative"
                              onClick={() => handleVideoClick(video)}
                              style={{ cursor: "pointer" }}
                            >
                              <img
                                src={video.thumbnail}
                                className="img-fluid rounded-2 book-width-height play-image"
                                style={{
                                  objectFit: "cover",
                                }}
                                alt="Video Thumbnail"
                              />
                   <button
  className="position-absolute top-50 start-50 translate-middle border-0 bg-transparent"
  style={{
    cursor: "pointer",
    borderRadius: "50%",
    padding: "15px",
    backgroundColor: "transparent",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background-color 0.3s ease",
  }}
  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(255, 0, 0, 0.2)")} // Light red highlight
  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")} // Remove highlight
  onClick={(e) => {
    e.stopPropagation();
    handleVideoClick(video);
  }}
>
  <svg
    width="30"
    height="30"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="10" fill="red" /> {/* Always red */}
    <polygon points="10,8 16,12 10,16" fill="white" />
  </svg>
</button>



                           </div>
                            <div className="pt-4">
                              <p className="text-center mb-0 small fw-semibold text-uppercase text-dark">
                                {video.video_title}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>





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
    </>
  );
};

export default Art_Drawing;
