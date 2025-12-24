import React, { useEffect, useState } from "react";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";
import { get_Student_subject_list_api } from "../../../api_services/apiService.js";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useUserActivityContext } from "../../../hooks/userActivityContext.jsx";
import { Button, Modal } from "react-bootstrap";
import { useAuth } from "../../../hooks/AuthContext.jsx";
import { toastSuccess } from "../../../utils/toastUtils.js";
import {
  get_stuent_subject,
  setSubjectId,
} from "../../../redux/student/testSlice.js";

import Badge from 'react-bootstrap/Badge';
import {setEncryptedSubjectId } from "../../../redux/student/encryptedSubjectSlice.js";
import BoxLoader from "../../../components/Loader/BoxLoader.jsx";


const Syllabus = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const dispatch = useDispatch();
  const { langCode, langName, translations } = useSelector(
    (state) => state.language
  );
  //  const{data,loading,error}=useSelector(state=>state.test)
  const { showActivityModal, countdown, closeActivityModal } =
    useUserActivityContext();

  useEffect(() => {
    document.querySelectorAll("[data-translate]").forEach((el) => {
      if (!el.hasAttribute("data-original")) {
        el.setAttribute("data-original", el.textContent.trim());
      }
    });
  }, []);

  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchStudentSubjects = async () => {
      try {
        const boardId = user.student_board_id;
        const gradeId = user.student_grade_id;
        const streamId = user.student_stream_id;
        const groupId = user.student_group_id;

        // Prepare the payload
        const studentData = {
          boardId: boardId,
          gradeId: gradeId,
          streamId: streamId,
          groupId: groupId,
        };

        // Call the API
        const response = await get_Student_subject_list_api(studentData);
        console.log("response",response)
        // Handle response
        if (response.statusCode === 201) {
          setSubjects(response.data);
        } else if (response.statusCode === 400) {
          console.error("Bad Request: Check the sent data.");
        } else if (response.statusCode === 500) {
          console.error("Server Error: Try again later.");
        } else {
          console.error("Unexpected status:", response.status);
        }
      } catch (error) {
        console.error("Error fetching student subjects:", error);
      } finally {
        setLoading(false);
      }
    };

    // Trigger API call on component mount
    fetchStudentSubjects();
  }, [user]);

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

  return (
    <>
      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="row container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
              <div className="col-6 my-4">
                <p className="fw-semibold fs-5">
                  <span data-translate>Subjects</span>
                </p>
              </div>

              <div className="col-6 mb-3 d-flex align-items-center justify-content-end gap-2">
                {/* <label className="fw-semibold">Attachments:</label> */}
                {/* <div className="border p-2">123</div> */}
              </div>
              <div className="container-fluid">
                {/* <div className="row p-3"> */}
                <div className="row g-3">
                  {loading ? (
                    <>
                      <BoxLoader title={"Subjects Laoding..."} />
                    </>
                  ) : (
                    <>
                      {subjects?.map((subject) => (
                        <div
                          key={subject._id}
                          className="col-xl-2 col-lg-3 col-md-4 px-2"
                          onClick={() => {
                            // dispatch(setSubjectId(subject._id));
                            dispatch(setEncryptedSubjectId(subject._id));
                            navigate(
                              "/academy/syllabus/assessment/term-content",
                              { state: { subjectId: subject._id, url : "/academy/syllabus/assessment/term-content" } }
                            );
                          }}
                        >
                          <div className="card p-2 book-wrapper rounded-4">
                            <img
                              src={subject.fileUploadImg}
                              alt={subject.title}
                              className="img-fluid rounded-2 book-width-height rounded-4"
                              style={{ objectFit: "cover" }}
                              onClick={() =>
                                dispatch(setSubjectId(subject._id))
                              }
                            />
                            <div className="card-section pt-2">
                              <p
                                className="text-start mb-0 small fw-semibold text-ellipsis"
                                data-original={subject.titleOriginal}
                                {...(subject.titleOriginal !== "தமிழ்"
                                  ? { "data-translate": true }
                                  : {})}
                              >
                                {subject.title}
                              </p>
                              <div className="d-flex align-items-center">
                                {/* <div className="me-3 fw-medium text-dark">
                                  <span text="dark" className="rounded-pill" style={{
                                    backgroundColor:'#F3F5F7',
                                      fontSize:"10px",
                                      padding:'5px'
                                    }}>Chapter 1 of 8</span>
                                </div>
                                <div className="flex-grow-1 mt-1">
                                  <div
                                    style={{
                                      color: "#34C759",
                                      fontSize:"10px"
                                    }}
                                    className="fw-semibold"
                                  >
                                    35% Completed
                                  </div>
                                </div> */}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal
        show={showActivityModal}
        onHide={closeActivityModal}
        backdrop="static"
        centered
      >
        <Modal.Header>
          <Modal.Title>Inactive Warning</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          No actions detected. You will be logged out in{" "}
          <strong>{countdown} seconds</strong>.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={closeActivityModal}>
            Stay Logged In
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Syllabus;
