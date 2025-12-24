import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../../layouts/navbar.jsx";
import Std_Sidebar from "../../layouts/std_sidebar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import { 
  get_pdf_data_list, 
  mark_read_pdf_data, 
  skill_development_video_list_data 
} from "../../redux/super_admin/skill_developmentSlice.js";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { toastSuccess, toastError } from "../../utils/toastUtils.js";
import "../../styles/dashboard.css";
import { FaSpinner } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const Self_Develop_Video_List = () => {
  const {t}=useTranslation();
  // Redux state
  const { translations } = useSelector((state) => state.language);
  const dispatch = useDispatch();
  const { loading, error, videoContent, assessment_status, viewCertificate } = useSelector(
    (state) => state.skills 
    // update key if your slice name is different
  );

  console.log("videos", videoContent)
  // Router hooks
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = location.state || {};
  
  // Auth context
  const { user } = useAuth();
  
  // Component state
  const [skillTitle, setSkillTitle] = useState("");
  const [selectedPdf, setSelectedPdf] = useState(null);
  const [viewMode, setViewMode] = useState('accordion');


  useEffect(() => {
    let fetched = false
    if (!videoContent || fetched) return
      Array.isArray(videoContent) && videoContent.map((skill, i) => {
        setSkillTitle(skill.title)
        fetched = true
      })
  }, [videoContent])
    // Fetch skill development video list data
    // const getSkillDevelopmentVideoListData = async (skillId) => {
    //   if (!skillId || !user) return;
      
    //   try {
    //     // setSkillDevVideoLoading(true);
    //     const formdata = new FormData();
    //     formdata.append("skillId", skillId);
    //     formdata.append("studentId", user._id);
        
    //     const response = await dispatch(skill_development_video_list_data({ formdata }));
        
    //     if (response.error) {
    //       toastError("Failed to fetch video data");
    //     }
    //   } catch (error) {
    //     console.error("Error fetching video data:", error);
    //     toastError("An error occurred while fetching video data");
    //   } finally {
    //     setSkillDevVideoLoading(false);
    //   }
    // };
 

  const get_skill_development_video_list_data = async (skill_id) => {
  const payload = {
    "skill_id": skill_id,           // ✅ snake_case
    "student_id": user?._id,        // ✅ snake_case
  };
  await dispatch(skill_development_video_list_data(payload));
};






  // Handle assessment click
  const handleAssessmentClick = () => {
     const url = `/skills/test_screen/${id}?title=${skillTitle || ""}`;

        const win = window.open(
            url,
            '_blank',
            `toolbar=0,location=0,menubar=0,status=0,scrollbars=0,resizable=1,width=${screen.availWidth},height=${screen.availHeight},left=0,top=0`
        );


        handleClose();
        const checkClosed = setInterval(() => {
            if (win.closed) {
                clearInterval(checkClosed);
                window.location.href = `/skills/preview/${id}`;
            }
        }, 1000);
  };


 

  // Back button component
  const BackButton = ({ onClick, label = "Back" }) => (
    <a
      href="#"
      className="text-decoration-none text-black"
      style={{ color: '#170645', fontSize: '14px' }}
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
    >
      <i className="fa-solid fa-arrow-left me-2"></i>
      <span data-translate data-original={label}>{label}</span>
    </a>
  );


  // Redirect if no ID provided
  useEffect(() => {
    if (!id) {
      navigate('/skills/self_learn');
      return;
    }
  }, [id, navigate]);

  // Fetch skill development video list data
  useEffect(() => {
    if (id && user) {
      get_skill_development_video_list_data(id);
    }
  }, [id, user]);



  // Handle translations
  useEffect(() => {
    if (translations) {
      const translateElements = () => {
        document.querySelectorAll("[data-translate]").forEach((element) => {
          const originalText = element.getAttribute("data-original") || element.innerText.trim();
          const translationsArray = Array.isArray(translations) 
            ? translations 
            : Object.values(translations || {});
          
          const translationEntry = translationsArray.find(
            (t) => t.original.trim().toLowerCase() === originalText.trim().toLowerCase()
          );
          
          if (translationEntry) {
            element.innerText = translationEntry.translated;
          }
        });
      };
      
      setTimeout(translateElements, 50);
    }
  }, [translations]);


  // console.log("skillPdfDetailLi1122st", videoContent[0].title );
console.log("videoContent", videoContent)

  return (
    <div className="dashboard">
      <Navbar />
      <div id="wrapper">
        {/* <Std_Sidebar /> */}
        <Sidebar />
       
          <div id="page-content-wrapper">
            <div className="container-fluid mt-3">
                
  
    
        {/* Back Navigation */}
        <div className="mb-4">
          {viewMode === 'accordion' && (
            <BackButton
              onClick={() => navigate(`/skills/preview/${id}`)}
              label={t("skilldevelopment.back")}
            />
          )}          
        </div>
        {loading ? (
            <>
              <FaSpinner className="animate-spin mx-2" />
              Processing...
            </>
        ) : error ? (
            <p>Error: {error}</p>
        ) : videoContent ? (
          <>
            {/* Accordion View */}
            {/* Dynamic Accordion View */}
          
{viewMode === 'accordion' && (
  <div className="accordion scrollable-section-1" id="accordionExample">
    {Array.isArray(videoContent) && videoContent.length > 0 ? (
      videoContent.map((skill, skillIndex) => (
        <div className="accordion-item" key={skill.id || skillIndex}>
          <h2 className="accordion-header" id={`heading${skillIndex}`}>
            <button
              className={`accordion-button ${skillIndex === 0 ? '' : 'collapsed'}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target={`#collapse${skillIndex}`}
              aria-expanded={skillIndex === 0 ? "true" : "false"}
              aria-controls={`collapse${skillIndex}`}
            >
              <span >{t('skilldevelopment.topics')}</span>
              {skill.title && (
                <span className="ms-2">- {skill.title}</span>
              )}
            </button>
          </h2>
          <div
            id={`collapse${skillIndex}`}
            className={`accordion-collapse collapse ${skillIndex === 0 ? 'show' : ''}`}
            aria-labelledby={`heading${skillIndex}`}
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              <div className="mb-3">
                {/* <h5 className="text-primary">{skill.title}</h5> */}
                {skill.subtitleVideos && skill.subtitleVideos.length > 0 ? (
                  skill.subtitleVideos.map((v, index) => (
                    <div
                      className="bg-light p-3 mb-2 rounded-3"
                      key={v._id || index}
                      onClick={() =>
                        navigate("/student/skills/video", {
                          state: { skill_id : id, sub_video_data: v, video_data: skill, index : skillIndex, currentVideoIndex: index, },
                        })
                      }
                      style={{ cursor: "pointer" }}
                    >
                      <div className="text-decoration-none small text-dark">
                        <i
                          className={`far fa-check-circle me-2 ${
                            v.watch_status === 0 ? "text-muted" : ""
                          }`}
                          style={{
                            color: v.watch_status === 1 ? "#01D001" : "#6c757d",
                          }}
                        ></i>
                        <span data-translate data-original={v.subtitleTitle}>
                          {v.subtitleTitle}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-muted">No videos for this skill</div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))
    ) : (
      <div className="accordion-item">
        <div className="accordion-body">
          <div className="text-center text-muted p-3">
            <i className="fas fa-file-pdf fa-2x mb-2"></i>
            <div>No content found</div>
          </div>
        </div>
      </div>
    )}
  </div>
)}

            {/* start assesment */}
            {viewCertificate && 
            
            <div className="mt-3" onClick={() => navigate(`/skills/preview/read/test/certificate/${id}`)}>
                <div
                  className={`bg-light p-3 mb-2 rounded-3 cursor-pointer disabled`}
                  
                  style={{
                    color:"#01D001",
                    cursor: "pointer",
                    opacity: "1", 
                  }}
                >
                  
                  <i
                    className={`far fa-check-circle me-2`}
                  ></i>
                 <span data-translate data-original="Claim your certificate">Claim your certificate</span> 
                </div>
              </div>}


            {!viewCertificate && viewMode === 'accordion' &&  Array.isArray(videoContent) &&
                videoContent.some(skill => skill.subtitleVideos?.length > 0) && (
              <div className="mt-3">
                <div
                  className={`bg-light p-3 mb-2 rounded-3 ${assessment_status === true ? "cursor-pointer" : "disabled"}`}
                  onClick={assessment_status === true ? handleAssessmentClick : null
                  } // Click works only if assessment_status is 1
                  style={{
                    color: assessment_status === false ? "gray" : "#01D001",
                    cursor: assessment_status === true ? "pointer" : "not-allowed",
                    opacity: assessment_status === false ? 0.6 : 1, // Reduce opacity if disabled
                  }}
                >
                  
                  <i
                    className={`far fa-check-circle me-2 ${assessment_status === false ? "text-muted" : ""}`}
                  ></i>
                 <span >{t('skilldevelopment.finalassessmentcertificate')}</span> 
                </div>
              </div>
            )}
{/* end assesment */}
          </>
        ) : (
          " "
          // <p>No content available</p>
        )}

            </div>
          </div>
      </div>
    </div>
  );
};

export default Self_Develop_Video_List;