import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useDispatch, useSelector } from "react-redux";

const Skill_Develop_Live_Class = () => {
    const dispatch = useDispatch();
    const[translate,setTranslate]=useState(false);
    const { langCode, langName,translations } = useSelector(
      (state) => state.language
    );

     useEffect(() => {
            document.querySelectorAll('[data-translate]').forEach(el => {
              if (!el.hasAttribute("data-original")) {
                el.setAttribute("data-original", el.textContent.trim());
              }
            });
          }, []);
         
          const textArray = Array.from(document.querySelectorAll("[data-translate]")).map(el => ({
            original: el.getAttribute("data-original"),
            translated: el.getAttribute("data-original")
          }));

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
             }, [translations]);
            
            
            useEffect(() => {
                 if (textArray && textArray.length > 0) {
                   dispatch(changeLanguageAsync({
                     langCode: localStorage.getItem("langCode"),
                     langName: localStorage.getItem("langName"),
                     translationArray: textArray
                   }));
                 }
               return () => clearTimeout(timer);
             }, [dispatch]);

    return (
        <div className="dashboard">
            <Navbar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
                        {/* <a href="/tuition/self-learning/subject" className="text-decoration-none text-black" style={{color: '#170645', fontSize: '16px' }}><i className="fa-solid fa-arrow-left me-2"></i>
                            Back</a> */}
                        <div className="d-flex justify-content-between mt-3 fs-6">
                            <span className="align-content-center fw-semibold fs-5">  <span data-translate>Live Class</span> </span>
                            {/* <a href="/tuition/self-learning/subject/pdf/video" className="btn px-4 py-2" style={{ background: '#170645', color: '#fff', fontSize: '14px' }}>Recorded Video</a> */}

                        </div>
                        <div className="my-4">
                            <table>
                                <tr>
                                    <th style={{ borderTopLeftRadius: '10px' }}>18 <span data-translate>Jan</span> 2025</th>

                                    <th><span data-translate>Classes</span></th>
                                    <th></th>
                                    <th></th>
                                    <th></th>
                                    <th style={{ borderTopRightRadius: '10px' }}></th>
                                </tr>
                                <tr>
                                    <td class="highlight"><b>08:00 am</b></td>

                                    <td colspan="3" className="table-bg"><span className="fw-semibold text-uppercase"><span data-translate>Computer Technology</span></span> <br />
                                         <span data-translate>Course : Web Development Basics</span>
                                    </td>
                                    <td className="table-bg"> <span data-translate>Duration</span> : 1 <span data-translate>hours</span></td>
                                    <td className="table-bg">                                    <a href="#" className="btn px-4 py-2" style={{ background: '#170645', color: '#fff', fontSize: '14px' }}><span data-translate>Join Class</span></a>
                                    </td>
                                </tr>
                                <tr>
                                    <td class="highlight"><b>09:00 am</b></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                </tr>
                                <tr>
                                    <td class="highlight"><b>10:00 am</b></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                </tr>
                                <tr>
                                    <td class="highlight"><b>11:00 am</b></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                </tr>
                                <tr>
                                    <td class="highlight"><b>12:00 am</b></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                </tr>
                                <tr>
                                    <td class="highlight"><b>01:00 pm</b></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                </tr>
                                <tr>
                                    <td class="highlight"><b>02:00 pm</b></td>

                                    <td colspan="3" className="table-bg"><span className="fw-semibold text-uppercase"> <span data-translate>Computer Technology</span></span> <br />
                                         <span data-translate>Course : Web Development Basics</span>
                                    </td>
                                    <td className="table-bg"><span data-translate>Duration : 30 Minutes</span></td>
                                    <td className="table-bg">                                    <a href="#" className="btn px-4 py-2" style={{ background: '#170645', color: '#fff', fontSize: '14px' }}><span data-translate>Join Class</span></a>
                                    </td>                                </tr>
                                <tr>
                                    <td class="highlight"><b>03:00 pm</b></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                    <td className="table-bg"></td>
                                </tr>
                                <tr>
                                    <td class="highlight"><b>04:00 pm</b></td>

                                    <td colspan="3" className="table-bg"><span className="fw-semibold text-uppercase"><span data-translate>Soft Skills</span></span> <br />
                                        <span data-translate>Course : Communication Skills</span>
                                    </td>
                                    <td className="table-bg">  <span data-translate>Duration</span> : 1  <span data-translate>hour</span></td>
                                    <td className="table-bg">                                    <a href="#" className="btn px-4 py-2" style={{ background: '#170645', color: '#fff', fontSize: '14px' }}><span data-translate>Join Class</span></a>
                                    </td>                                </tr>

                            </table>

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

            <style>
                {`
          
 table {
            border-collapse: collapse;
            width:100%;
            border-radius:20px !important;
            background-color: #fff;
            // border:1px solid  rgb(195, 203, 211);
            // box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
th{
background:#170645 !important;
color:#fff !important;
}
        th,
        td {
        
            padding: 20px !important;
            text-align: start;
            border-bottom:1px solid rgb(195, 203, 211) !important;
        }

        th {
            background-color: #f2f2f2;
            color: #343a40;
        }

        .highlight {
            background-color: #170645 !important;
            color:#fff;
            font-weight:400 !important;
        }

        .table-bg {
            background-color: #f0f0f0 !important;
        }
    `}
            </style>
        </div>
    );

};
export default Skill_Develop_Live_Class;