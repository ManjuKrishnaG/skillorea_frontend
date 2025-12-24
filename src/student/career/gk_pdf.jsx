import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useUserActivityContext } from "../../hooks/userActivityContext.jsx";
import { Button, Modal } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { get_pdf_data_list } from "../../redux/super_admin/skill_developmentSlice.js";
import { general_knowlwdge_pdf_show } from "../../redux/super_admin/generakKnowlegeSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { toastError } from "../../utils/toastUtils.js";
import { FaSpinner } from "react-icons/fa";
const GkPdf = () => {
      const { translations } = useSelector((state) => state.language);
    const navigate = useNavigate();
    const {id} = useParams();
    const dispatch = useDispatch();
    const [fileUrldata, setFileUrl]=useState([]);
    const [loading, setLoading ] = useState(false)

    useEffect(() => {
        if(!id) return
        get_pdf_data(id)
      }, [id])

      const get_pdf_data = async (id) => {
        setLoading(true)
        try {
           const payload = {
              general_knowledge:id
           }
           const response = await dispatch(general_knowlwdge_pdf_show(payload));
           console.log("respose", response)
           
           if(general_knowlwdge_pdf_show.fulfilled.match(response))
           {
                setFileUrl(response.payload.data[0].general_knowledge_pdf)
           }
          if(general_knowlwdge_pdf_show.rejected.match(response)){
            console.error("No pdf File found!")
          }     
          
        } catch (error) {
            console.error("Something went wrong")
        } finally {
          setLoading(false);
        }
      };  
    
    const [isToggled, setIsToggled] = React.useState(false);
        const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext()
    
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    const location = useLocation();
    // const fileUrl = new URLSearchParams(location.search).get('fileUrl');
    const fileUrl = fileUrldata;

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
                                   <span data-translate data-original="Back">Back</span> 
                                </button>
                            </div>

                            {/* Center: Question Answers Title */}
                            <div className="text-center flex-grow-1">
                                <h5 className="fw-bold mb-0"><span data-translate data-original="General Knowledge">General Knowledge</span></h5>
                            </div>

                        </div>

                        {/* PDF Viewer */}
      <div className="card bg-light my-4 p-2">
    <div style={{ height: '100vh', position: 'relative' }}>
        {loading ? (
            <FaSpinner className="animate-spin mx-2" />
        ) : fileUrl && fileUrl.length > 0 ? (
            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                <iframe
                    src={`${fileUrl}#toolbar=0&navpanes=0`}
                    width="100%"
                    height="100%"
                    title="PDF Viewer"
                    style={{ pointerEvents: 'none' }} // Disables all interactions
                />
                {/* Optional: Add an overlay to completely block interactions */}
                <div 
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'transparent',
                        zIndex: 1
                    }}
                />
            </div>
        ) : (
            <p className="text-center">
                <span data-translate data-original="No PDF file found">
                    No PDF file found
                </span>
            </p>
        )}
    </div>
</div>


                        {/* <div className="card bg-light my-4 p-2">
                            <div style={{ height: '100vh' }}>
                                { loading ? <FaSpinner className="animate-spin mx-2" /> : fileUrl && fileUrl.length > 0 ? (
                                    <iframe
                                        src={fileUrl}
                                        width="100%"
                                        height="100%"
                                        title="PDF Viewer"
                                    />
                                ) : (
                                    <p className="text-center"><span data-translate data-original="No PDF file found">No PDF file found</span></p>
                                )}
                            </div>
                        </div> */}
                    </div>
                </div>
            </div>
        </div>
        </>

      
    );
};

export default GkPdf;
