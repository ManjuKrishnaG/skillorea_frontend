import React, { useEffect, useState } from "react";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";
import { get_Student_subject_list_api } from "../../../api_services/apiService.js";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Button, Modal } from "react-bootstrap";
import { useUserActivityContext } from "../../../hooks/userActivityContext.jsx";
import { useAuth } from "../../../hooks/AuthContext.jsx";



const Assessment = () => {
    const location = useLocation();
        const { user } = useAuth()
    
    const dispatch=useDispatch();
    const { langCode, langName, translations } = useSelector(
       (state) => state.language
     );
    const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext()

     useEffect(() => {
         document.querySelectorAll('[data-translate]').forEach(el => {
           if (!el.hasAttribute("data-original")) {
             el.setAttribute("data-original", el.textContent.trim());
           }
         });
       }, []);
  
    const [subjects, setSubjects] = useState([]);

    const [showModal, setShowModal] = useState(false);
    
         
     
         

    useEffect(() => {
        // Check if the current time falls outside the allowed range
        const checkTime = () => {
            const now = new Date();
            const hours = now.getHours();
            const minutes = now.getMinutes();


            // Define time ranges in 24-hour format
            const isMorning = (hours >= 5 && hours < 7);
            const isAfternoon = (hours === 15 || hours === 16 || (hours === 17 && minutes === 0));
            const isEvening = (hours === 18 || (hours === 19 && minutes < 60) || hours === 20);


            // Show modal if not within the allowed time ranges
            if (!(isMorning || isAfternoon || isEvening)) {
                setShowModal(true);
            } else {
                setShowModal(false);
            }
        };

        checkTime();
    }, []); // Run on initial load





    const handleClose = () => {
        setShowModal(false);
    };


    useEffect(() => {
        const fetchStudentSubjects = async () => {
            try {
                // Retrieve data from localStorage
                const boardId = user.student_board_id
                const gradeId = user.student_grade_id
 
                 // Prepare the payload
                 const studentData = {
                     boardId: boardId,
                     gradeId: gradeId,
                 };

                // Call the API
                const response = await get_Student_subject_list_api(studentData);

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
          }, [translations,]);
     
         
          const [textArray, setTextArray] = useState([]);
       
          useEffect(() => {
            if (subjects && subjects.length > 0) {
              // Delay a bit to ensure the DOM has updated with the subject content
              setTimeout(() => {
                const elements = document.querySelectorAll("[data-translate]");
                const arr = Array.from(elements).map((el) => ({
                  original: el.getAttribute("data-original") || el.textContent.trim(),
                  translated: el.getAttribute("data-original") || el.textContent.trim(),
                }));
                setTextArray(arr);
              }, 50);
            }
          }, [subjects,langCode]);
         
     
    return (
        <>
            {/*      
            {showModal && (
                <div
                    className="modal fade show d-flex align-items-center justify-content-center"
                    tabIndex="-1"
                    style={{ backgroundColor: 'rgba(0,0,0,0.5)', height: '100vh' }}
                >
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Access Denied</h5>
                            </div>
                            <div className="modal-body">
                                <p>You can only access this page between 5:00 AM - 7:00 AM or 6:00 PM - 9:00 PM.</p>
                            </div>
                            <div className="modal-footer d-flex justify-content-center">
                                <button
                                    className="btn btn-custom"
                                    onClick={() => (window.location.href = '/dashboard')}
                                >
                                    Go Home
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )} */}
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
                            <div className="my-4">
                                <p className="fw-semibold fs-5"><span data-translate>Subjects</span></p>
                            </div>
                            <div className="container">
                                {/* <div className="row p-3"> */}
                                <div className="row gy-3 gx-5">
                                    {/* <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2' }}>
                                            <a href="/academy/syllabus/term-2" className="text-decoration-none text-dark">   <img src="https://m.media-amazon.com/images/I/910MIfrnq5L._AC_UF1000,1000_QL80_.jpg" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Chemistry</p>
                                                </div>
                                                </a>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2' }}>
                                            <a href="/academy/syllabus/term-2" className="text-decoration-none text-dark">   <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnZnGXSQwf-Y5cD10QtzhqHrOjmHskFpoa9g&s" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Tamil</p>
                                                </div></a>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2' }}>
                                            <a href="/academy/syllabus/term-2" className="text-decoration-none text-dark">  <img src="https://s3-alpha-sig.figma.com/img/3ff4/0f4f/73b09746e359c1286d4be0abf3f121cd?Expires=1737331200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=Qljri1PT-GM15Jo6ZOX7mD-bSfPYTRiAqchpQyMeJkfwBs-fVLeuvBslxnprqGnUCbYq2nF9YNwsYrHXce~o3B7vsVen~oK9rcgJUVmZDKuguzfc8rvTNmD0zpurAaxvZEq5uptBUwU0-dUjxebMoq-Cgf-mzZw59kGK3oYuBICymtT2LtAAPFD2syNUse-XxdY8e01kdA1G0AOYNdYVkZtItZlLB-O7KYFFQ7nHSLqYavF~wsn4wAXPKJlOgY34at-gOY6WQ8IEkCxjcXCUHXiQgUQNy6egLWqruG0RDMTiL8qg2eZIlrIMW4sDwuoslIZ-~~X~3E35gWQH~sQivQ__" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">English</p>
                                                </div></a>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2' }}>
                                            <a href="/academy/syllabus/term-2" className="text-decoration-none text-dark">  <img src="https://s3-alpha-sig.figma.com/img/b53f/6961/07628a0903016411887f1dec38ae9252?Expires=1737331200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=H8JmRvSja99u8jr~gZQhiyuFHElevbO885xYW-OO3YxYKrooaRKmKlL2gN36WRRRzjtNV~X2dje1fxexHQnzfDLGfz9sebqL37f9WObFQvpSqCuDhDG7gR4ry~jKTrZPFhI-x6IUy141DmJ8Md6iA9ipsO-xyHepdR9cBZ9~~fSsl8m6RVipQOzBA0sISJbAeHTfBkgWW4JXhVKOB8swGUMXItOMw7XSq7O0Ptkxi8aeV2W~tJZw1Pw26Do-0MbIlSrI4YeeW8id4LgYNj0Vt-OkHlfGSa2FME9Ip6Y2gLCpuZxEp1nwMpNlPJzlK~XVq37kzRNc1Ribsy8SSIIsvA__" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Mathematics</p>
                                                </div></a>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2' }}>
                                            <a href="/academy/syllabus/term-2" className="text-decoration-none text-dark">   <img src="https://s3-alpha-sig.figma.com/img/b53f/6961/07628a0903016411887f1dec38ae9252?Expires=1737331200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=H8JmRvSja99u8jr~gZQhiyuFHElevbO885xYW-OO3YxYKrooaRKmKlL2gN36WRRRzjtNV~X2dje1fxexHQnzfDLGfz9sebqL37f9WObFQvpSqCuDhDG7gR4ry~jKTrZPFhI-x6IUy141DmJ8Md6iA9ipsO-xyHepdR9cBZ9~~fSsl8m6RVipQOzBA0sISJbAeHTfBkgWW4JXhVKOB8swGUMXItOMw7XSq7O0Ptkxi8aeV2W~tJZw1Pw26Do-0MbIlSrI4YeeW8id4LgYNj0Vt-OkHlfGSa2FME9Ip6Y2gLCpuZxEp1nwMpNlPJzlK~XVq37kzRNc1Ribsy8SSIIsvA__" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Mathematics</p>
                                                </div></a>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2' }}>
                                            <a href="/academy/syllabus/term-2" className="text-decoration-none text-dark">  <img src="https://s3-alpha-sig.figma.com/img/b53f/6961/07628a0903016411887f1dec38ae9252?Expires=1737331200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=H8JmRvSja99u8jr~gZQhiyuFHElevbO885xYW-OO3YxYKrooaRKmKlL2gN36WRRRzjtNV~X2dje1fxexHQnzfDLGfz9sebqL37f9WObFQvpSqCuDhDG7gR4ry~jKTrZPFhI-x6IUy141DmJ8Md6iA9ipsO-xyHepdR9cBZ9~~fSsl8m6RVipQOzBA0sISJbAeHTfBkgWW4JXhVKOB8swGUMXItOMw7XSq7O0Ptkxi8aeV2W~tJZw1Pw26Do-0MbIlSrI4YeeW8id4LgYNj0Vt-OkHlfGSa2FME9Ip6Y2gLCpuZxEp1nwMpNlPJzlK~XVq37kzRNc1Ribsy8SSIIsvA__" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Mathematics</p>
                                                </div></a>
                                            </div>
                                        </div> */}
                                    {subjects.map((subject) => (
                                        <div key={subject._id} className="col-xl-2 col-lg-3 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: "#f0f0f2",cursor: 'pointer' }}>
                                                {/* <a href={`/academy/syllabus/term-1/${subject._id}`} className="text-decoration-none text-dark"> */}
                                                <a href={`/academy/assessment-subject/${subject.title}/${subject._id}`} className="text-decoration-none text-dark">
                                                    <img
                                                        src={subject.fileUploadImg}
                                                        alt={subject.title}
                                                        className="img-fluid rounded-2 book-width-height"
                                                        style={{ objectFit: "cover" }}
                                                    />
                                                    <div className="card-section pt-2">
                                                        <p className="text-center mb-0 small fw-semibold" data-original={subject.title}  data-translate>{subject.title}</p>
                                                    </div>
                                                </a>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                {/* <div className="row p-3 mt-3">
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2' }}>
                                               <a href="/academy/syllabus/term-2" className="text-decoration-none text-dark"> <img src="https://m.media-amazon.com/images/I/910MIfrnq5L._AC_UF1000,1000_QL80_.jpg" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Chemistry</p>
                                                </div></a>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2' }}>
                                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnZnGXSQwf-Y5cD10QtzhqHrOjmHskFpoa9g&s" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Tamil</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2' }}>
                                            <a href="/academy/syllabus/term-2" className="text-decoration-none text-dark">  <img src="https://s3-alpha-sig.figma.com/img/3ff4/0f4f/73b09746e359c1286d4be0abf3f121cd?Expires=1737331200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=Qljri1PT-GM15Jo6ZOX7mD-bSfPYTRiAqchpQyMeJkfwBs-fVLeuvBslxnprqGnUCbYq2nF9YNwsYrHXce~o3B7vsVen~oK9rcgJUVmZDKuguzfc8rvTNmD0zpurAaxvZEq5uptBUwU0-dUjxebMoq-Cgf-mzZw59kGK3oYuBICymtT2LtAAPFD2syNUse-XxdY8e01kdA1G0AOYNdYVkZtItZlLB-O7KYFFQ7nHSLqYavF~wsn4wAXPKJlOgY34at-gOY6WQ8IEkCxjcXCUHXiQgUQNy6egLWqruG0RDMTiL8qg2eZIlrIMW4sDwuoslIZ-~~X~3E35gWQH~sQivQ__" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">English</p>
                                                </div></a>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2' }}>
                                            <a href="/academy/syllabus/term-2" className="text-decoration-none text-dark">  <img src="https://s3-alpha-sig.figma.com/img/b53f/6961/07628a0903016411887f1dec38ae9252?Expires=1737331200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=H8JmRvSja99u8jr~gZQhiyuFHElevbO885xYW-OO3YxYKrooaRKmKlL2gN36WRRRzjtNV~X2dje1fxexHQnzfDLGfz9sebqL37f9WObFQvpSqCuDhDG7gR4ry~jKTrZPFhI-x6IUy141DmJ8Md6iA9ipsO-xyHepdR9cBZ9~~fSsl8m6RVipQOzBA0sISJbAeHTfBkgWW4JXhVKOB8swGUMXItOMw7XSq7O0Ptkxi8aeV2W~tJZw1Pw26Do-0MbIlSrI4YeeW8id4LgYNj0Vt-OkHlfGSa2FME9Ip6Y2gLCpuZxEp1nwMpNlPJzlK~XVq37kzRNc1Ribsy8SSIIsvA__" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Mathematics</p>
                                                </div></a>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2' }}>
                                            <a href="/academy/syllabus/term-2" className="text-decoration-none text-dark">  <img src="https://s3-alpha-sig.figma.com/img/b53f/6961/07628a0903016411887f1dec38ae9252?Expires=1737331200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=H8JmRvSja99u8jr~gZQhiyuFHElevbO885xYW-OO3YxYKrooaRKmKlL2gN36WRRRzjtNV~X2dje1fxexHQnzfDLGfz9sebqL37f9WObFQvpSqCuDhDG7gR4ry~jKTrZPFhI-x6IUy141DmJ8Md6iA9ipsO-xyHepdR9cBZ9~~fSsl8m6RVipQOzBA0sISJbAeHTfBkgWW4JXhVKOB8swGUMXItOMw7XSq7O0Ptkxi8aeV2W~tJZw1Pw26Do-0MbIlSrI4YeeW8id4LgYNj0Vt-OkHlfGSa2FME9Ip6Y2gLCpuZxEp1nwMpNlPJzlK~XVq37kzRNc1Ribsy8SSIIsvA__" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Mathematics</p>
                                                </div></a>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-lg-2 col-md-4">
                                            <div className="card p-3 border-0" style={{ backgroundColor: '#f0f0f2' }}>
                                            <a href="/academy/syllabus/term-2" className="text-decoration-none text-dark">    <img src="https://s3-alpha-sig.figma.com/img/b53f/6961/07628a0903016411887f1dec38ae9252?Expires=1737331200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=H8JmRvSja99u8jr~gZQhiyuFHElevbO885xYW-OO3YxYKrooaRKmKlL2gN36WRRRzjtNV~X2dje1fxexHQnzfDLGfz9sebqL37f9WObFQvpSqCuDhDG7gR4ry~jKTrZPFhI-x6IUy141DmJ8Md6iA9ipsO-xyHepdR9cBZ9~~fSsl8m6RVipQOzBA0sISJbAeHTfBkgWW4JXhVKOB8swGUMXItOMw7XSq7O0Ptkxi8aeV2W~tJZw1Pw26Do-0MbIlSrI4YeeW8id4LgYNj0Vt-OkHlfGSa2FME9Ip6Y2gLCpuZxEp1nwMpNlPJzlK~XVq37kzRNc1Ribsy8SSIIsvA__" className="img-fluid rounded-2 book-width-height" style={{ objectFit: 'cover' }} />
                                                <div className="card-section pt-2">
                                                    <p className="text-center mb-0 small fw-semibold">Mathematics</p>
                                                </div></a> 
                                            </div>
                                        </div>
                                    </div> */}

                            </div>


                        </div>
                        {/* <a href="chatbot.html" class="chatbot-icon" title="Chat with us!">🤖

                    </a>
                    <button class="live-support-btn" onclick="window.location.href='live-support.html'">
                     
                        <i class="fas fa-headset"></i>
                    </button> */}
                        {/* <label for="chatbotToggle" class="chatbot-icon" title="Chat with us!">🤖</label>

                        <input type="checkbox" id="chatbotToggle" class="chatbot-checkbox" />

                        <div class="chatbot-interface">
                            <div class="chatbot-header">
                                <span className="fw-semibold">Chatbot</span>
                                <label for="chatbotToggle" class="close-chat">✖</label>
                            </div>
                            <div class="chatbot-body">
                                <div class="chatbot-message bot-message small">Hi! How may I help you?</div>
                                <div class="chatbot-message my-message small">yes!</div>
                            </div>
                            <div class="chatbot-footer">
                                <input type="text" class="chatbot-input" placeholder="Type your message here..." />
                                <button class="send-button">➤</button>
                            </div>
                        </div> */}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Assessment;
