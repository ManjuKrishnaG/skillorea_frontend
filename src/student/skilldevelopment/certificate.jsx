// import React, { useEffect, useState, useRef } from "react";
// import Navbar from "../../layouts/navbar.jsx";
// import Sidebar from "../../layouts/sidebar.jsx";
// import "../../styles/dashboard.css";
// import { useDispatch } from "react-redux";
// import { skill_development_view_certificate } from "../../redux/super_admin/skill_developmentSlice.js";
// import { useParams } from "react-router-dom";
// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";

// const Certificate = () => {
//     const [ courseDetails, setCourseDetails ] = useState({
//         courseName : "",
//         studentName : "",
//         score : "",
//         duration : ""
//     });
//     const [error, setError] = useState(false);
//     const certificateRef = useRef(null);
//     const dispatch = useDispatch();
//     const { id } = useParams();

//     useEffect(() => {
//         const getCertificate = async () => {
//             const studentiId = localStorage.getItem("authId");
//             const formData = new FormData();
//             formData.append("studentId", studentiId);
//             formData.append("skillId", id);
//             const response = await dispatch(skill_development_view_certificate(formData)).unwrap();
//             if(response.statusCode === 200){
//                 setCourseDetails({
//                     courseName : response.data.skillId?.topic_title,
//                     studentName : response.data.studentId?.student_name,
//                     score : (response.data.obtainedMarks / response.data.totalMarks ) * 100,
//                     duration : response.data.skillId?.duration
//                 });
//             }else{
//                 setError(true);
//             }
//         };
//         if (id) {
//             getCertificate();
//         }
//     }, [dispatch, id]);

//     // Function to download certificate as PDF
//     const downloadCertificateAsPDF = () => {
//         const certificateElement = certificateRef.current;

//         if (!certificateElement) return;

//         html2canvas(certificateElement, {
//             scale: 2,
//             useCORS: true,
//             logging: false,
//             backgroundColor: '#ffffff'
//         }).then(canvas => {
//             const imgData = canvas.toDataURL('image/png');
//             const pdf = new jsPDF({
//                 orientation: 'landscape',
//                 unit: 'mm',
//                 format: 'a4'
//             });

//             const imgWidth = 297; // A4 landscape width in mm
//             const imgHeight = (canvas.height * imgWidth) / canvas.width;

//             pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
//             pdf.save("Certificate.pdf");
//         });
//     };

//     return (
//         <>
//         {error ? (
//             <div className="container py-5">
//                 <div className="text-center">
//                     <div className="alert alert-warning" role="alert">
//                         <i className="fas fa-exclamation-triangle me-2"></i>
//                         No certificate found.
//                     </div>
//                 </div>
//             </div>
//         ) : (
//             <div className="dashboard">
//                 <Navbar />
//                 <div id="wrapper" className="d-flex">
//                     <Sidebar />
//                     <div id="page-content-wrapper" className="container-fluid mt-3">
//                         <div className="mb-4 d-flex justify-content-between">
//                             <a href="/skills/preview/read/pdf" className="text-decoration-none text-black" style={{ fontSize: "14px" }}>
//                                 <i className="fa-solid fa-arrow-left me-2"></i> Back
//                             </a>

//                             {/* Download Button */}
//                             <button 
//                                 onClick={downloadCertificateAsPDF} 
//                                 className="btn btn-primary btn-sm"
//                             >
//                                 <i className="fa-solid fa-download me-2"></i> Download Certificate
//                             </button>
//                         </div>

//                         {/* Certificate Container */}
//                         <div className="certificate-container d-flex justify-content-center">
//                             <div 
//                                 ref={certificateRef} 
//                                 className="certificate position-relative bg-white text-center py-5 px-5 border rounded"
//                             >
//                                 <div className="water-mark-overlay"></div>

//                                 {/* Logo */}
//                                 <div className="mb-4">
//                                     <img src="/assets/images/logos/dashboard-logo-blue.png" className="img-fluid" alt="Logo" style={{ width: "250px" }} />
//                                 </div>

//                                 <h2 className="fw-bold mt-5" style={{color:'#170645'}}>Certificate of Completion</h2>
//                                 <p className="mt-3">This is to certify that</p>
//                                 <span className="fw-bold fs-4 text-uppercase mb-4"> {courseDetails.studentName}</span>

//                                 <p>has successfully completed the course</p>
//                                 <h4 className="fw-bold text-uppercase">{courseDetails.courseName}</h4>
//                                 <p className="mt-2">with an outstanding score of <strong>{courseDetails.score} %</strong></p>

//                                 {/* Course Duration */}
//                                 <p className="mt-4">Course Duration: <strong>{courseDetails.duration}</strong></p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Inline CSS */}
//                 <style>
//                     {`
//                         .certificate {
//                             width: 1000px !important;
//                             border: 20px solid #170645 !important;
//                         }
//                         input {
//                             outline: 0;
//                             border-width: 0 0 2px !important;
//                             border-color: blue;
//                             font-size:14px !important;
//                         }
//                         .input_bottom {
//                             font-size: 14px !important;
//                             font-weight: 600 !important;
//                         }
//                     `}
//                 </style>
//             </div>
//         )}
//         </>
//     );
// };

// export default Certificate;



import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { skill_development_view_certificate } from "../../redux/super_admin/skill_developmentSlice.js";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../hooks/AuthContext.jsx";

const Certificate_New = () => {
    const [courseDetails, setCourseDetails] = useState({
        courseName: "",
        studentName: "",
        score: "",
        duration: ""
    });

    const navigate = useNavigate()
    const [error, setError] = useState(false);
    const dispatch = useDispatch();
    const { id } = useParams();
    const { user } = useAuth()

    useEffect(() => {
        if(!user) return
        const getCertificate = async () => {
            const formData = new FormData();
            formData.append("studentId", user._id);
            formData.append("skillId", id);
            const response = await dispatch(skill_development_view_certificate(formData)).unwrap();
            console.log("responrdewslse", user)
            if (response.statusCode === 201) {
                setCourseDetails({
                    courseName: response.data.skillId?.topic_title,
                    studentName: user?.first_name,
                    score: (response.data.obtainedMarks / response.data.totalMarks) * 100,
                    duration: response.data.skillId?.duration
                });
            } else {
                setError(true);
            }
        };
        if (id) {
            getCertificate();
        }
    }, [dispatch, id, user]);
    return (
        <>
            {error ? (
                <div className="container py-5">
                    <div className="text-center">
                        <div className="alert alert-warning" role="alert">
                            <i className="fas fa-exclamation-triangle me-2"></i>
                            No certificate found.
                        </div>
                    </div>
                </div>
            ) : (
                <div className="dashboard">
                    <Navbar />
                    <div id="wrapper" className="d-flex">
                        <Sidebar />
                        <div id="page-content-wrapper" className="container-fluid mt-3">
                            <div className="mb-4 d-flex justify-content-between">
                                <span  onClick={() => navigate(-1)} className="text-decoration-none text-black" style={{ fontSize: "14px" , cursor : "pointer"}}>
                                    <i className="fa-solid fa-arrow-left me-2"></i> Back
                                </span>
                            </div>

                            <div className="certificate-container">
                                <div className="certificate">
                                    <div className="left-section">
                                        <div className="d-flex align-items-center">
                                            <div className="badge-container">
                                                <img src="/images/certificate/certificate_logo.png" alt="Logo" className="mt-5 badge-logo" />
                                            </div>
                                        </div>

                                        <div className="badge-container-1">
                                            <img src="/images/certificate/badge.png" alt="Authorized Certificate" style={{ position: 'relative', top: "100px" }} />
                                        </div>
                                    </div>

                                    <div className="right-section">
                                        <div className="watermark">
                                            <img src="/images/certificate/watermark.png" alt="Watermark" style={{ width: "100%" }} />
                                        </div>

                                        <h1 className="certificate-title">CERTIFICATE OF COMPLETION</h1>
                                        <p className="presentation-text">This Certificate is proudly presented to:</p>

                                        <div className=" text-center fs-4 my-4 fw-bold text-uppercase" style={{ color: '#3a7387' }}>{courseDetails.studentName}</div>


                                        <h4 className="fw-semibold text-uppercase text-center">{courseDetails.courseName}</h4>
                                        <p className="mt-2 text-center">with an outstanding score of <strong>{courseDetails.score} %</strong></p>


                                        {/* Course Duration */}
                                        <p className="text-center">Course Duration: <strong>1 Month</strong></p>
                                        <p className="certificate-text small text-muted">
                                        Congratulations on your exceptional achievement and dedication, showcasing your academic excellence and promising future success.
                                        </p>

                                        <div className="signatures">
                                            {/* <div className="signature">
                                        <div className="signature-line"></div>
                                        <div className="signature-title">Head of Department</div>
                                    </div> */}

                                            <div className="signature">
                                                <div className=""><img src="/assets/images/signature.jpg" alt="" style={{ width: '200px' }} />
                                                </div>
                                                <div className="signature-title">Director</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Inline CSS */}
                    <style>{`
            .certificate-container {
                max-width: 1000px;
                margin: 30px auto;
                box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
            }

            .certificate {
                display: flex;
                background-color: white;
                overflow: hidden;
            }

            .left-section {
                position: relative;
                color: white;
                display: flex;
                flex-direction: column;
                align-items: center;
            }

            .right-section {
                width: 68%;
                padding: 40px 50px;
                position: relative;
            }

            .watermark {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 80%;
                opacity: 0.1;
                z-index: 0;
            }

            .certificate-title {
                color: #3a7387;
                font-size: 2.2rem;
                font-weight: bold;
                margin-bottom: 50px;
                text-align: center;
                letter-spacing: 1px;
            }

            .recipient-name {
                border-bottom: 1px solid #ccc;
                padding: 10px 0;
                margin: 40px 0;
                height: 40px;
            }

            .certificate-text {
                color: #555;
                margin: 30px 0;
                line-height: 1.6;
            }

            .signatures {
                display: flex;
                justify-content: space-between;
                margin-top: 50px;
            }

            .signature {
                text-align: center;
                width: 45%;
            }

            .signature-line {
                border-top: 1px solid #333;
                margin-bottom: 10px;
            }

            .signature-title {
                color: #3a7387;
                font-size: 1.1rem;
            }

            .presentation-text {
                text-align: center;
                font-size: 1.1rem;
            }

            .badge-container {
                width: 300px;
                height: 350px;
                position: relative;
                background: repeating-linear-gradient(45deg, #2C5A66, #2C5A66 10px, #356B79 10px, #356B79 20px);
                color: white;
                text-align: center;
                padding: 20px;
                clip-path: polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%);
            }

            .badge-container-1 {
                width: 300px;
                height: 350px;
                position: relative;
                background: #223A3F;
                color: white;
                text-align: center;
                padding: 20px;
                clip-path: polygon(0 0, 50% 20%, 100% 0, 100% 100%, 0 100%);
            }

            .badge-text {
                font-size: 20px;
                font-weight: bold;
            }

            /* Media Query for responsive design */
            @media (max-width: 768px) {
                .certificate {
                    flex-direction: column;
                }

                .right-section {
                    width: 100%;
                    padding: 20px;
                }

                .left-section, .right-section {
                    align-items: center;
                }
            }
        `}</style>
                </div>
            )}

        </>
    );
};

export default Certificate_New;
