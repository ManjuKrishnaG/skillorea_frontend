import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import { getAllYogaVideos } from "../../redux/student/yogaSlice.js";
import Modal from "react-bootstrap/Modal";
import { changeLanguageAsync } from "../../redux/student/languageSlice.js";


const Yoga = () => {
  const dispatch = useDispatch();
  const [translate, setTranslate] = useState(false);
  const { langCode, langName, translations } = useSelector(
    (state) => state.language
  );

  const {
    data: yogaVideos = [],
    loading,
    error,
    totalExams,
  } = useSelector((state) => state.yogaVideos);

  const [selectedVideo, setSelectedVideo] = useState([]);

  const handleVideoClick = (video) => {
    setSelectedVideo(video.video);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedVideo(null);
  };



  useEffect(() => {
    document.querySelectorAll('[data-translate]').forEach(el => {
      if (!el.hasAttribute("data-original")) {
        el.setAttribute("data-original", el.textContent.trim());
      }
    });
  }, []);

  const textArray = Array.from(document.querySelectorAll("[data-translate]")).map(el => ({
    original: el.getAttribute("data-original"),
    translated: el.getAttribute("data-original")
  }));

  const [subjects, setSubjects] = useState([]);

  const [showModal, setShowModal] = useState(false);



  // useEffect(() => {
  //     // Check if the current time falls outside the allowed range
  //     const checkTime = () => {
  //         const now = new Date();
  //         const hours = now.getHours();
  //         const minutes = now.getMinutes();


  //         // Define time ranges in 24-hour format
  //         const isMorning = (hours >= 5 && hours < 7);
  //         const isAfternoon = (hours === 15 || hours === 16 || (hours === 17 && minutes === 0));
  //         const isEvening = (hours === 18 || (hours === 19 && minutes < 60) || hours === 20);


  //         // Show modal if not within the allowed time ranges
  //         if (!(isMorning || isAfternoon || isEvening)) {
  //             setShowModal(true);
  //         } else {
  //             setShowModal(false);
  //         }
  //     };

  //     checkTime();
  // }, []); // Run on initial load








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
          const originalText = element.getAttribute("data-original") || element.innerText.trim();
          const translationsArray = Array.isArray(translations)
            ? translations
            : Object.values(translations || {});
          const translationEntry = translationsArray.find(
            (t) => t.original.trim().toLowerCase() === originalText.toLowerCase()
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
      dispatch(changeLanguageAsync({
        langCode: localStorage.getItem("langCode"),
        langName: localStorage.getItem("langName"),
        translationArray: textArray
      }));
    }
    // return () => clearTimeout(timer);
  }, [dispatch]);

  useEffect(() => {
    dispatch(getAllYogaVideos())
  }, [dispatch])


  return (
    <>
      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />

        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
              <div className="my-4">
                <p className="fw-semibold fs-5"><span data-translate>Yoga </span></p>
              </div>
              <div className="container">
                {/* <div className="row p-3"> */}
                <div className="row gy-3 gx-5">
                  {yogaVideos?.map((video) => (
                    <div className="col-xl-2 col-lg-2 col-md-4" key={video._id}>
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
                            style={{ objectFit: "cover" }}
                            alt="Yoga Thumbnail"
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
                            {video.yoga_video_title}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}



                </div>
                {/* <div className="row p-3 mt-3">
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2',height:'261px' }}>
                                               <a href="#" className="text-decoration-none text-dark"> <img src="https://m.media-amazon.com/images/I/910MIfrnq5L._AC_UF1000,1000_QL80_.jpg" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Chemistry</p>
                                                </div></a>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2',height:'261px' }}>
                                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnZnGXSQwf-Y5cD10QtzhqHrOjmHskFpoa9g&s" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Tamil</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2',height:'261px' }}>
                                            <a href="#" className="text-decoration-none text-dark">  <img src="https://s3-alpha-sig.figma.com/img/3ff4/0f4f/73b09746e359c1286d4be0abf3f121cd?Expires=1737331200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=Qljri1PT-GM15Jo6ZOX7mD-bSfPYTRiAqchpQyMeJkfwBs-fVLeuvBslxnprqGnUCbYq2nF9YNwsYrHXce~o3B7vsVen~oK9rcgJUVmZDKuguzfc8rvTNmD0zpurAaxvZEq5uptBUwU0-dUjxebMoq-Cgf-mzZw59kGK3oYuBICymtT2LtAAPFD2syNUse-XxdY8e01kdA1G0AOYNdYVkZtItZlLB-O7KYFFQ7nHSLqYavF~wsn4wAXPKJlOgY34at-gOY6WQ8IEkCxjcXCUHXiQgUQNy6egLWqruG0RDMTiL8qg2eZIlrIMW4sDwuoslIZ-~~X~3E35gWQH~sQivQ__" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">English</p>
                                                </div></a>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2',height:'261px' }}>
                                            <a href="#" className="text-decoration-none text-dark">  <img src="https://s3-alpha-sig.figma.com/img/b53f/6961/07628a0903016411887f1dec38ae9252?Expires=1737331200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=H8JmRvSja99u8jr~gZQhiyuFHElevbO885xYW-OO3YxYKrooaRKmKlL2gN36WRRRzjtNV~X2dje1fxexHQnzfDLGfz9sebqL37f9WObFQvpSqCuDhDG7gR4ry~jKTrZPFhI-x6IUy141DmJ8Md6iA9ipsO-xyHepdR9cBZ9~~fSsl8m6RVipQOzBA0sISJbAeHTfBkgWW4JXhVKOB8swGUMXItOMw7XSq7O0Ptkxi8aeV2W~tJZw1Pw26Do-0MbIlSrI4YeeW8id4LgYNj0Vt-OkHlfGSa2FME9Ip6Y2gLCpuZxEp1nwMpNlPJzlK~XVq37kzRNc1Ribsy8SSIIsvA__" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Mathematics</p>
                                                </div></a>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2',height:'261px' }}>
                                            <a href="#" className="text-decoration-none text-dark">  <img src="https://s3-alpha-sig.figma.com/img/b53f/6961/07628a0903016411887f1dec38ae9252?Expires=1737331200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=H8JmRvSja99u8jr~gZQhiyuFHElevbO885xYW-OO3YxYKrooaRKmKlL2gN36WRRRzjtNV~X2dje1fxexHQnzfDLGfz9sebqL37f9WObFQvpSqCuDhDG7gR4ry~jKTrZPFhI-x6IUy141DmJ8Md6iA9ipsO-xyHepdR9cBZ9~~fSsl8m6RVipQOzBA0sISJbAeHTfBkgWW4JXhVKOB8swGUMXItOMw7XSq7O0Ptkxi8aeV2W~tJZw1Pw26Do-0MbIlSrI4YeeW8id4LgYNj0Vt-OkHlfGSa2FME9Ip6Y2gLCpuZxEp1nwMpNlPJzlK~XVq37kzRNc1Ribsy8SSIIsvA__" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Mathematics</p>
                                                </div></a>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2',height:'261px' }}>
                                            <a href="#" className="text-decoration-none text-dark">    <img src="https://s3-alpha-sig.figma.com/img/b53f/6961/07628a0903016411887f1dec38ae9252?Expires=1737331200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=H8JmRvSja99u8jr~gZQhiyuFHElevbO885xYW-OO3YxYKrooaRKmKlL2gN36WRRRzjtNV~X2dje1fxexHQnzfDLGfz9sebqL37f9WObFQvpSqCuDhDG7gR4ry~jKTrZPFhI-x6IUy141DmJ8Md6iA9ipsO-xyHepdR9cBZ9~~fSsl8m6RVipQOzBA0sISJbAeHTfBkgWW4JXhVKOB8swGUMXItOMw7XSq7O0Ptkxi8aeV2W~tJZw1Pw26Do-0MbIlSrI4YeeW8id4LgYNj0Vt-OkHlfGSa2FME9Ip6Y2gLCpuZxEp1nwMpNlPJzlK~XVq37kzRNc1Ribsy8SSIIsvA__" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Mathematics</p>
                                                </div></a> 
                                            </div>
                                        </div>
                                    </div> */}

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

export default Yoga;
