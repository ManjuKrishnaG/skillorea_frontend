import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import { useDispatch, useSelector } from "react-redux";
import { courseHistory } from "../../redux/super_admin/skill_developmentSlice.js";
import { Link, useNavigate } from "react-router-dom";
import { FaSpinner } from "react-icons/fa";
import { useAuth } from "../../hooks/AuthContext.jsx";

const MyLearning = () => {
    const { user } = useAuth();
      const { translations } = useSelector((state) => state.language);
    const [isToggled, setIsToggled] = useState(false);
    const [activeTab, setActiveTab] = useState("ongoing");
    const { courses, coursesError, coursesLoading } = useSelector((state) => state.skills)
    const navigate = useNavigate()
    const [courseList, setCourseList] = useState({})

    const dispatch = useDispatch()
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };



    useEffect(() => {
        const listCourses = async () => {
            const response = await dispatch(courseHistory())
            if (courseHistory.fulfilled.match(response)) {
                const { data, statusCode } = response.payload
                let ongoing = data.filter(course => course.totalProgress < 100)
                let completed = data.filter(course => course.totalProgress === 100)
                console.log("Course status", ongoing, completed)
                setCourseList({
                    ongoing: ongoing,
                    completed: completed
                })

            }
        }
        listCourses()
    }, [])

    useEffect(() => {
        console.log(courseList)
    }, [courseList])



    const handleAssessmentClick = (id, skillTitle) => {
        const url = `/skills/test_screen/${id}?title=${skillTitle || ""}`;

        const win = window.open(
            url,
            '_blank',
            `toolbar=0,location=0,menubar=0,status=0,scrollbars=0,resizable=1,width=${screen.availWidth},height=${screen.availHeight},left=0,top=0`
        );


        // handleClose();
        const checkClosed = setInterval(() => {
            if (win.closed) {
                clearInterval(checkClosed);
                window.location.href = `/skills/preview/${id}`;
            }
        }, 1000);
    };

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
        <div className="dashboard">
            <Navbar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h6 className="fw-bold"><span data-translate data-original="My Learning">My Learning</span></h6>
                            <div className="text-center"><Link to="/skills/self_learn"
                                className=" px-3 text-decoration-none"
                                style={{
                                    background: "",
                                    color: "#000",
                                    fontSize: "14px",
                                }}

                            ><i class="fa-solid fa-arrow-left text-dark me-2"></i><span data-translate data-original="Back">Back</span>
                            </Link>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="d-flex gap-2 mb-4">
                            <button data-translate data-original="In Process"
                                className="btn"
                                style={{
                                    backgroundColor: activeTab === "ongoing" ? "#0b0b73" : "#fff",
                                    color: activeTab === "ongoing" ? "#fff" : "#0b0b73",
                                    border: "1px solid #0b0b73",
                                    fontWeight: "500",
                                    fontSize: '13px'
                                }}
                                onClick={() => setActiveTab("ongoing")}
                                onMouseOver={(e) => {
                                    if (activeTab !== "ongoing") e.target.style.backgroundColor = "#fff";
                                }}
                                onMouseOut={(e) => {
                                    if (activeTab !== "ongoing") e.target.style.backgroundColor = "#fff";
                                }}
                            >
                                {/* <span data-translate data-original="In Process">In Process</span> */}
                                In Process
                                
                            </button>

                            <button
                            data-translate data-original="Completed"
                                className="btn"
                                style={{
                                    backgroundColor: activeTab === "completed" ? "#0b0b73" : "#fff",
                                    color: activeTab === "completed" ? "#fff" : "#0b0b73",
                                    border: "1px solid #0b0b73",
                                    fontWeight: "500",
                                    fontSize: '13px'
                                }}
                                onClick={() => setActiveTab("completed")}
                                onMouseOver={(e) => {
                                    if (activeTab !== "completed") e.target.style.backgroundColor = "#fff";
                                }}
                                onMouseOut={(e) => {
                                    if (activeTab !== "completed") e.target.style.backgroundColor = "#fff";
                                }}
                            >
                                
                                Completed
                            </button>
                        </div>


                        {/* Learning Cards */}
                        {coursesLoading ? (
                            <FaSpinner className="animate-spin mx-2" />
                        ) : coursesError ? (
                            <p>{coursesError}</p>
                        ) : courseList && courseList[activeTab] && courseList[activeTab].length > 0 ? (
                            courseList[activeTab].map((item, index) => (
                                <div
                                    key={index}
                                    className="p-3 rounded-4 mb-3 d-flex justify-content-between align-items-center"
                                    style={{
                                        background: "linear-gradient(135deg, #f7f8fc, #e6ecf7)",
                                        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.03)",
                                    }}
                                >
                                    <div>
                                      
                                        <h6 className="fw-semibold mb-1">{item.skillName}</h6>
                                          {item.audioProgress?.completedAudios > 0 &&   <p className="mb-2" style={{ fontSize: "13px", color: "#6c757d" }}>
                                            Audio {item.audioProgress?.completedAudios} of {item.audioProgress?.totalAudios} • {item.audioProgress?.completedPercentage}% Complete
                                        </p> }

                                        {item.pdfProgress?.completedPdfs > 0 &&  <p className="mb-2" style={{ fontSize: "13px", color: "#6c757d" }}>
                                            PDF {item.pdfProgress?.completedPdfs} of {item.pdfProgress?.totalPdfs} • {item.pdfProgress?.completedPercentage}% Complete
                                        </p>}
                                        {item.videoProgress?.completedVideos > 0 &&  <p className="mb-2" style={{ fontSize: "13px", color: "#6c757d" }}>
                                            Video {item.videoProgress?.completedVideos} of {item.videoProgress?.totalVideos} • {item.videoProgress?.completedPercentage}% Complete
                                        </p>}
                                        <div

                                        
                                            className="progress"
                                            style={{
                                                height: "8px",
                                                borderRadius: "10px",
                                                width: "200px",
                                                overflow: "hidden",
                                            }}
                                        >
                                            <div
                                                className="progress-bar progress-bar-striped progress-bar-animated"
                                                role="progressbar"
                                                style={{
                                                    width: `${item.totalProgress}%`,
                                                    backgroundColor: "#28a745",
                                                    transition: "width 0.6s ease",
                                                }}
                                            ></div>
                                        </div>
                                    </div>

                                    <div className="d-flex align-items-center justify-content-between border mt-3 p-2 rounded-3 bg-white shadow-sm">
                                        <button
                                            className="btn px-3 py-2 fw-semibold rounded-2 text-white"
                                            style={{
                                                backgroundColor: "#0b0b73",
                                                fontSize: "13px",
                                                whiteSpace: "nowrap",
                                            }}
                                            onClick={() => {
                                                if (activeTab === "completed" && item.courseCompleted) {
                                                    navigate(`/skills/preview/read/test/certificate/${item.skillId}`);
                                                } else if (activeTab === "completed") {
                                                    handleAssessmentClick(item.skillId, item.skillName);
                                                } else {
                                                    navigate(`/skills/preview/${item.skillId}`);
                                                }
                                            }}
                                        >
                                            {activeTab === "completed" && item.courseCompleted
                                                ? "Claim Certificate"
                                                : activeTab === "completed"
                                                    ? "Take Test"
                                                    : "Resume"}
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p><span data-translate data-original="No courses">No courses</span></p>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyLearning;
