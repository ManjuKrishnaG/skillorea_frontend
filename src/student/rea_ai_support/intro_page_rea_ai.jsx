import React, { useEffect, useRef, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Rea_Navbar from "../../layouts/rea_ai_navbar_intro.jsx";
// import Rea_Ai_Sidebar from "../../layouts/rea_ai_sidebar.jsx";
import "../../styles/dashboard.css";
import { Link, useNavigate } from "react-router-dom";
import { Container, Form, Button, Card } from "react-bootstrap";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { ai_get_subjects } from "../../redux/student/ai_support_slice.js";
import { FaSpinner } from "react-icons/fa";
import Modal from "react-bootstrap/Modal";
import MyVerticallyCenteredModal from "./reaInstructionModel.jsx";
import { test_instructions } from "../../api_services/apiService.js";

const Intro_Rea_Ai = () => {
  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);
  const dispatch = useDispatch();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [instructions, setInstructions] = useState([])



  const { subjectsLoading, subjects, subjectsError } = useSelector(
    (state) => state.aiSupport
  );
  const [subject, setSubject] = useState("");
  const [language, setLanguage] = useState("");

  useEffect(() => {
    if (!user) return;
    const formattedGradeName = user?.student_grade_name.match(/\d+/)?.[0];
    const formData = new FormData();
    formData.append("board_name", user?.student_board_name);
    formData.append("grade_name", formattedGradeName);
    dispatch(ai_get_subjects(formData));
  }, [user]);


  useEffect(() => {
    const instructionData = async () => {
      try {
        const datas = {
          instructionName: "reaChat"
        }
        const response = await test_instructions(datas);
        const data = response?.data?.content || [];
        console.log("data", data);
        setInstructions(data);
      } catch (error) {
        console.error("Error loading instructions:", error);
      }
    };

    instructionData();
  }, []); // Empty dependency array - runs only once on mount



  const [modalShow, setModalShow] = React.useState(false);
  return (
    <div className="dashboard vh-100 overflow-hidden position-relative">
      <Rea_Navbar
        toggleSidebar={() => setIsToggled && setIsToggled((prev) => !prev)}
      />

      <Link
        to="/dashboard"
        className="position-absolute start-0 m-3 text-decoration-none text-dark d-flex align-items-center small fw-semibold p-2 rounded-3"
        style={{
          zIndex: 10,
          top: "80px",
          background:
            "linear-gradient(160deg,rgba(244, 244, 255, 1) 23%, rgba(255, 246, 219, 1) 72% )",
        }}
      >
        <MdKeyboardArrowLeft size={16} className="me-1" />
        <span>Back to dashboard</span>
      </Link>

      <div
        className="d-flex align-items-center justify-content-center w-100 h-100"
        style={{
          backgroundImage: "url('/assets/images/background.png')",
          //   backgroundSize: "120px",
          backgroundRepeat: "repeat",
        }}
      >
        <div className="row justify-content-center w-100">
          <div className="col-11 col-sm-8 col-md-6 col-lg-5 col-xl-4">
            <div className="rea-ai-bg d-flex align-items-center justify-content-center">
              <Card
                className="shadow-lg px-5 py-4 border-0 rounded-4 w-100"
                style={{ zIndex: 2 }}
              >
                <div className="text-center mb-4">
                  <img
                    src="/assets/images/logos/new_logo.png"
                    alt="Skilloreaa Logo"
                    style={{ height: "45px" }}
                  />
                  <h5 className="mt-4 fw-bold" style={{ color: "#070759" }}>
                    Welcome to ReaAI
                  </h5>
                </div>

                <Form>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold small">
                      Your Subject
                    </Form.Label>
                    <Form.Select
                      className="fw-semibold small text-muted"
                      style={{ fontSize: "14px" }}
                      onClick={(e) => {
                        console.log(e.target.value);
                        setSubject(e.target.value);
                      }}
                    >
                      <option disabled className="fw-semibold small">
                        Select your subject
                      </option>

                      {subjects &&
                        subjects.subjectName?.map((sub, idx) => (
                          <option key={idx} className="fw-semibold small">
                            {subjectsLoading ? "Loading..." : sub}
                          </option>
                        ))}
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold small">
                      Output Language
                    </Form.Label>
                    <Form.Select
                      className="fw-semibold small text-muted"
                      style={{ fontSize: "14px" }}
                      onClick={(e) => {
                        console.log(e.target.value);
                        setLanguage(e.target.value);
                      }}
                    >
                      <option className="fw-semibold small">
                        Select your output language
                      </option>
                      <option className="fw-semibold small">English</option>
                      <option className="fw-semibold small">Tamil</option>
                      <option className="fw-semibold small">Hindi</option>
                      <option className="fw-semibold small">Malayalam</option>
                      <option className="fw-semibold small">Telugu</option>
                      <option className="fw-semibold small">Kannada</option>
                      <option className="fw-semibold small">Bengali</option>
                      <option className="fw-semibold small">Marathi</option>
                      <option className="fw-semibold small">Punjabi</option>
                      <option className="fw-semibold small">Gujarati</option>
                    </Form.Select>
                  </Form.Group>

                  <Button
                    className="w-100 rounded-3"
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
                    disabled={!language}
                    onClick={() => {
                      setModalShow(true);
                    }}
                  >
                    Start to chat
                  </Button>
                  <MyVerticallyCenteredModal
                    show={modalShow}
                    instructions={instructions}
                    language={language}
                    subject={subject}
                    onHide={() => setModalShow(false)}
                  />
                </Form>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intro_Rea_Ai;
