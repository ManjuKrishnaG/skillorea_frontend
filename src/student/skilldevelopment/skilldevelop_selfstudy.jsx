import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { get_Student_subject_list_api } from "../../api_services/apiService.js";
import { useDispatch, useSelector } from "react-redux";
import {
  courseHistory,
  listAllSkills,
  setListDone,
} from "../../redux/super_admin/skill_developmentSlice.js";
import { Link, useNavigate } from "react-router-dom";
import { FaSpinner } from "react-icons/fa";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { useTranslation } from "react-i18next";
import BoxLoader from "../../components/Loader/BoxLoader.jsx";

const Self_Develop_Self_Learn = () => {
  const{t}=useTranslation();
  const { user } = useAuth();
  const { translations } = useSelector((state) => state.language);

  const dispatch = useDispatch();
  const [isToggled, setIsToggled] = useState(false);
  const [skillsByType, setSkillsByType] = useState({});
  const [loading, setLoading] = useState(true);
  const { courses, coursesError, coursesLoading } = useSelector(
    (state) => state.skills
  );
  console.log("courses", courses);
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
  const navigate = useNavigate();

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

  // Function to format the skill type for display (convert snake_case to Title Case)
  const formatSkillType = (type) => {
    if (!type) return "";
    return type
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  useEffect(() => {
    dispatch(courseHistory());
  }, [dispatch, user]);

  useEffect(() => {
    dispatch(listAllSkills())
      .then((response) => {
        console.log("respofndmnse", response)
        if (response.payload && response.payload.skills) {
          // Use the skills object directly from the API response
          setSkillsByType(response.payload.skills);
          setLoading(false);
          dispatch(setListDone(true));
        }
      })
      .catch((error) => {
        console.error("Error fetching skills data:", error);
        setLoading(false);
      });
  }, [dispatch]);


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
  }, [translations, skillsByType]);

  useEffect(() => {
    document.querySelectorAll("[data-translate]").forEach((el) => {
      if (!el.hasAttribute("data-original")) {
        el.setAttribute("data-original", el.textContent.trim());
      }
    });
  }, []);

  return (
    <>
      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />

        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
              <div className="my-4">
                {/* <p className="fw-semibold fs-5"> <span data-translate>Self Learning</span></p> */}
                <p className="fw-semibold fs-5">
                  {" "}
                  <span data-translate>Skill Development</span>
                </p>
              </div>

              <div className="py-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="fw-bold mb-0">
                    <span data-translate data-original="Continue Learning">
                      Continue Learning
                    </span>
                  </h6>
                  <Link
                    to="/student/skill/self-learning/my-learning"
                    className="text-primary text-decoration-none"
                    style={{ fontSize: "14px" }}
                  >
                    <span data-translate data-original="View all learning">
                      View all learning
                    </span>
                  </Link>
                </div>

                <div className="learning-box p-3 rounded-4 ">
                  <div>
                    {coursesLoading ? (
                      <FaSpinner className="animate-spin mx-2" />
                    ) : coursesError ? (
                      t('skilldevelopment.nocourses')
                    ) : courses ? (
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h6 className="fw-semibold mb-1">
                            <span
                              data-translate
                              data-original={
                                courses[courses.length - 1]?.skillNameOriginal
                              }
                            >
                              {courses[courses.length - 1]?.skillName ||
                                "No Skill"}
                            </span>
                          </h6>
                       

                          {/* PDF */}

                          {courses[courses.length - 1]?.pdfProgress?.completedPdfs > 0 ? <>
                            <p
                              className="mb-2"
                              style={{ fontSize: "13px", color: "#6c757d" }}
                            >
                              <span data-original="PDF" data-translate>
                                PDF
                              </span>{" "}
                              {
                                courses[courses.length - 1]?.pdfProgress
                                  ?.completedPdfs
                              }{" "}
                              of{" "}
                              {
                                courses[courses.length - 1]?.pdfProgress
                                  ?.totalPdfs
                              }{" "}
                              •{" "}
                              {
                                courses[courses.length - 1]?.pdfProgress
                                  ?.completedPercentage
                              }
                              %{" "}
                              <span data-translate data-original="Complete">
                                Complete
                              </span>
                            </p>
                          </> : <></>}

                          {/* Video status */}
                        


                          <div
                            className="progress"
                            role="progressbar"
                            aria-label="Progress"
                            aria-valuenow={courses[courses.length - 1]?.totalProgress || 0}
                            aria-valuemin="0"
                            aria-valuemax="100"
                            style={{ width: "500px" }}
                          >
                            <div
                              className="progress-bar progress-bar-striped progress-bar-animated bg-success"
                              style={{
                                width: `${Number(courses[courses.length - 1]?.totalProgress) || 0
                                  }%`,
                                transition: "width 0.6s ease",
                              }}
                            ></div>
                          </div>
                        </div>

                        <div className="d-flex align-items-center gap-3 border py-2 px-2 rounded-1 bg-white shadow-sm">
                          {/* <span className="text-start" style={{ fontSize: "14px", color: "#333" }}>
                                                        Sustainability
                                                    </span> */}
                          <button
                            className="btn text-white px-4 py-2 fw-semibold rounded-2"
                            style={{
                              backgroundColor: "#070759",
                              fontSize: "14px",
                            }}
                            onClick={() => {
                              if (courses[0]?.courseCompleted) {
                                navigate(`/skills/preview/read/test/certificate/${courses[0]?.skillId}`);
                              } else if (courses[0]?.totalProgress === 100) {
                                handleAssessmentClick(courses[0]?.skillId, courses[0]?.skillName);

                              }
                              navigate(
                                `/skills/preview/${courses[0]?.skillId || ""}`
                              )
                            }}
                          >
                            <span
                              data-translate
                              data-original={
                                courses[0]?.courseCompleted
                                  ? "Claim Certificate"
                                  : courses[0]?.totalProgress === 100
                                    ? "Take Test"
                                    : "Resume"
                              }
                            >
                              {courses[0]?.courseCompleted
                                ? "Claim Certificate"
                                : courses[0]?.totalProgress === 100
                                  ? "Take Test"
                                  : "Resume"}
                            </span>

                          </button>
                        </div>
                      </div>
                    ) : (
                      "No Results"
                    )}
                  </div>
                </div>
              </div>
              <div className="mt-4">
                {loading ? (
                  <BoxLoader title={"Loading Skills"} />
                ) : Object.keys(skillsByType).length > 0 ? (
                  Object.entries(skillsByType).map(([skillType, skills]) => (
                    <div key={skillType} className="mb-4">
                      <p className="fw-semibold underline-text">
                        <span
                          data-translate
                          data-original={formatSkillType(skillType)}
                        >
                          {formatSkillType(skillType)}
                        </span>
                      </p>
                      <div className="row g-3">
                        {skills.map((skill) => (
                          <div
                            key={skill._id}
                            className="col-xl-3 col-lg-4 col-md-4 col-sm-6"
                          >
                            <div
                              className="card shadow-sm border-1 rounded-3 h-100 p-3"
                              // style={{
                              //   background:
                              //     "linear-gradient(174deg,rgba(242, 243, 255, 1) 32%, rgba(241, 241, 240, 1) 75%)",
                              // }}
                            >
                              <Link
                                to={`/skills/preview/${skill._id}`}
                                className="text-decoration-none text-dark d-flex flex-column h-100"
                              >
                                <img
                                  src={skill.cover_image}
                                  alt={`${skill.topic_title} Icon`}
                                  className=""
                                  style={{
                              height: "200px",
                              borderRadius: "17px",
                              objectFit: "cover",
                            }}
                                />
                                <div className="card-section pt-2 text-center mt-auto">
                                  <p
                                    className="mb-0 fw-semibold"
                                    style={{ fontSize: "13px" }}
                                  >
                                    <span
                                      data-translate
                                      data-original={skill.topic_titleOriginal}
                                    >
                                      {skill.topic_title}
                                    </span>
                                  </p>
                                  <p
                                    style={{
                                      color: "#170645",
                                      fontSize: "12px",
                                    }}
                                    className="mt-1"
                                  >
                                    <span
                                      data-translate
                                      data-original="Duration :"
                                    >
                                      Duration:
                                    </span>
                                    <span
                                      data-translate
                                      data-original={skill.durationOriginal}
                                    >
                                      {skill.duration}
                                    </span>
                                  </p>
                                </div>
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="row gy-3 gx-5">
                    <div
                      className="card p-2 border-0"
                      style={{ backgroundColor: "#f0f0f2", height: "300px" }}
                    >
                      <p className="text-center">No skills available</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>
        {`
                   .underline-text {
                        position: relative;
                        padding-bottom: 5px;
                        display: inline-block;
                        color: #170645;
                        font-size: 17px;
                   }

                   .underline-text::after {
                        position: absolute;
                        bottom: 0px;
                        content: " ";
                        width: 80%;
                        background: #170645;
                        height: 2px;
                        left: 10%;
                        right: 10%;
                   }
                `}
      </style>
    </>
  );
};

export default Self_Develop_Self_Learn;
