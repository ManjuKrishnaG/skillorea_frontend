import React, { useEffect } from "react";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";
import { Link } from "react-router-dom";
import { getAllYogaVideos } from "../../../redux/student/yogaSlice.js";
import { useDispatch, useSelector } from "react-redux";

const Yoga_screen_One = () => {
    const { translations } = useSelector((state) => state.language);
  const dispatch = useDispatch();
   const {
      data: yogaVideos = [],
      loading,
      error,
      totalExams,
    } = useSelector((state) => state.yogaVideos);
  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);
  const videos = Array.from({ length: 6 });

    useEffect(() => {
      dispatch(getAllYogaVideos())
    }, [dispatch])

    // Parallax scroll effect
    useEffect(() => {
      const handleScroll = () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.video-card');
        
        parallaxElements.forEach((element, index) => {
          const rate = scrolled * -0.3; // Negative value for backward movement
          element.style.transform = `translateY(${rate}px)`;
        });
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, [])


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
    <>
      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
              <div className="my-4 d-flex justify-content-between">
                <p className="fw-semibold fs-5 mb-0"><span data-translate data-original="Live Video List">Live Video List</span></p>
                <Link
                  to="/student/yoga/history"
                  className="btn text-white border-0 px-3 py-2"
                  style={{
                    fontSize: "14px",
                    background:
                      "linear-gradient(180deg, rgba(216,81,1,1) 35%, rgba(255,154,30,1) 100%)",
                  }}
                >
                  <i className="fa-regular fa-clock me-1"></i><span data-translate data-original="History">History</span>
                </Link>
              </div>

              <div className="row g-4">
                  {loading ? (
    // ✅ Show loader while fetching
    <div className="d-flex justify-content-center align-items-center" style={{ height: "300px" }}>
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  ) : error ? (
    // ✅ Show error if request fails
    <div className="text-danger text-center">Failed to load videos. Please try again.</div>
  ) : (
    // ✅ Show video cards after loading
    yogaVideos?.map((video, index) => (
      <div className="col-12 col-md-6 col-lg-6 col-xl-4" key={index}>
        <div className="video-card rounded-4 overflow-hidden">
          <div className="video-thumbnail">
            <img
              src={video?.thumbnail || "https://images.unsplash.com/photo-1593642634367-d91a135587b5"}
              alt="video thumbnail"
              className="video-blur"
            />
            <div className="video-dark-overlay"></div>
            <div className="play-button-wrapper d-flex align-items-center justify-content-center">
              <Link
                to="/wellness/yoga/video"
                state={{ video }}
                className="play-button waves-circle d-flex align-items-center justify-content-center rounded-circle position-relative text-decoration-none"
              >
                <div className="waves wave-1"></div>
                <div className="waves wave-2"></div>
                <div className="waves wave-3"></div>
                <i className="fa-solid fa-play text-white fs-5 position-relative"></i>
              </Link>
            </div>
            <div className="video-text-overlay text-white p-3">
              <div className="d-flex justify-content-between align-items-end">
                <div>
                  <h6 className="fw-bold mb-1 mb-md-1">
                    <span data-translate data-original={video?.yoga_video_title_original}>
                      {video?.yoga_video_title || "Yoga Session"}
                    </span>
                  </h6>
                  <p
                    className="text-white-50 small mb-0"
                    style={{
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    <span data-translate data-original={video?.description_original}>
                      {video?.description || "Yoga Session"}
                    </span>
                  </p>
                </div>
                <div className="text-white small fw-semibold mt-1 ms-3">
                  {video?.video_time_duration || "29:03"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ))
  )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style>{`
        .video-card {
          aspect-ratio: 16 / 9;
          background-color: transparent;
          transition: transform 0.1s ease-out;
          will-change: transform;
        }

        .video-thumbnail {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .video-blur {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: blur(2px);
          transform: scale(1.02);
          z-index: 1;
        }

        .video-dark-overlay {
          position: absolute;
          top: 0;
          left: 0;
          z-index: 2;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.35);
          pointer-events: none;
        }

        .play-button-wrapper {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 3;
        }

        .play-button {
          width: 3.5rem;
          height: 3.5rem;
          background-color: rgba(0, 0, 0, 0.45);
          backdrop-filter: blur(6px);
          cursor: pointer;
          transition: transform 0.3s ease;
          position: relative;
          overflow: visible;
        }

        .play-button:hover {
        //   transform: scale(1.08);
                  background-color: rgba(0, 0, 0, 0.45);

        }

        .waves {
          position: absolute;
          width: 100px;
          height: 100px;
          background: rgba(255, 255, 255, 0.2);
          opacity: 0;
          border-radius: 100%;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%) scale(0.2);
          animation: rippleEffect 3s ease-in-out infinite;
          z-index: 1;
        }

        .wave-1 { animation-delay: 0s; }
        .wave-2 { animation-delay: 1s; }
        .wave-3 { animation-delay: 2s; }

        @keyframes rippleEffect {
          0% { transform: translate(-50%, -50%) scale(0.2); opacity: 0; }
          50% { opacity: 0.9; }
          100% { transform: translate(-50%, -50%) scale(1.2); opacity: 0; }
        }

        .video-text-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  z-index: 3;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.65), transparent 60%);
}

.video-text-overlay h6 {
  font-size: 0.9rem;
}

.video-text-overlay p {
  font-size: 0.75rem;
}

.video-text-overlay .text-white.small {
  white-space: nowrap;
}


        @media (max-width: 768px) {
          .play-button {
            width: 3rem;
            height: 3rem;
          }
        }

        @media (max-width: 576px) {
          .play-button {
            width: 2.6rem;
            height: 2.6rem;
          }
        }
      `}</style>
    </>
  );
};

export default Yoga_screen_One;