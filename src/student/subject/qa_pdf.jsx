import React, { useEffect } from "react";
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useUserActivityContext } from "../../hooks/userActivityContext.jsx";
import { Button, Modal } from "react-bootstrap";
import { useSelector } from "react-redux";
import PDFToImageViewer from "../../components/pdf/LoadPdf.jsx";

const QaPdf = () => {
  const { langCode, langName, translations } = useSelector(
    (state) => state.language
  );
  const navigate = useNavigate();
  const [isToggled, setIsToggled] = React.useState(false);
  const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext()

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const location = useLocation();

  const subject_id = location?.state?.subjectId || null
  const chapter_id = location?.state?.chapterId || null
  const test_id = location?.state?.testId || null



  const fileUrl = new URLSearchParams(location.search).get('fileUrl');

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
            <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
              {/* Header Section */}
              <div className="d-flex align-items-center justify-content-between">
                {/* Left: Back Button */}
                <div>
                  <button
                    onClick={() => navigate(-1)}
                    className="btn text-black"
                    style={{ fontSize: '14px', background: "none", border: "none" }}
                  >
                    <i className="fa-solid fa-arrow-left me-2"></i>
                    <span data-translate data-original="Back">
                      Back
                    </span>
                  </button>
                </div>

                {/* Center: Question Answers Title */}
                <div className="text-center flex-grow-1">
                  <h5 className="fw-bold mb-0">
                    <span data-translate data-original="Read Question & Answers">
                      Read Question & Answers

                    </span>
                  </h5>
                </div>

                {/* Right: Start Test Button */}
                {/* <div>
                                <div onClick={() => {
                                          navigate('/academy/assessment-subject/assessment_detail', { state: { chapterId: chapter_id, subjectId: subject_id, testId: test_id } })

                                    }}
                                   className="btn px-4 py-2" 
                                   style={{ background: '#170645', color: '#fff', fontSize: '14px' }}>
                                    Start Test
                                </div>
                            </div> */}
              </div>

              {/* PDF Viewer */}
              <div className="card bg-light my-4 p-2">
                <div style={{ height: '100vh' }}>
                  {fileUrl ? (
                    <iframe
                      src={`${fileUrl}#toolbar=0&navpanes=0`}
                      width="100%"
                      height="100%"
                      title="PDF Viewer"
                    />
                  ) : (
                    <p className="text-center">No PDF file found</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>


  );
};

export default QaPdf;
