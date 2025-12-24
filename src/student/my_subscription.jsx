import React, { useEffect, useState } from "react";
import Navbar from "../layouts/navbar.jsx";
import Sidebar from "../layouts/sidebar.jsx";
import "../styles/dashboard.css";

// import logo from "../../assets/images/logos/dashboard-logo-blue.png";
// import logo from "../assets/images/logos/dashboard-logo-blue.png";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { changeLanguageAsync } from "../redux/student/languageSlice.js";
import { useAuth } from "../hooks/AuthContext.jsx";
import { use } from "react";



const My_Subscription = () => {
  const {user} =useAuth();
    let logo
    const dispatch = useDispatch();
    const location = useLocation();
    const {  translations } = useSelector((state) => state.language);
    const [textArray, setTextArray] = useState([]);

    // 1. Set data-original on all elements with data-translate on mount.
    useEffect(() => {
        const elements = document.querySelectorAll('[data-translate]');
        elements.forEach((el) => {
            if (!el.hasAttribute("data-original")) {
                el.setAttribute("data-original", el.textContent.trim());
            }
        });
    }, []);

   

    // 3. Build textArray from DOM elements after location changes (i.e. when dynamic content is rendered).
    useEffect(() => {
        const timer = setTimeout(() => {
            const elements = document.querySelectorAll("[data-translate]");
            const arr = Array.from(elements).map((el) => ({
                original: el.getAttribute("data-original") || el.textContent.trim(),
                translated: el.getAttribute("data-original") || el.textContent.trim(),
            }));
            setTextArray(arr);
        }, 50); // 50ms delay to let DOM update
        return () => clearTimeout(timer);
    }, [location.pathname]);

    // 4. When translations update, update the DOM elements accordingly.
    useEffect(() => {
        if (translations) {
            const timer = setTimeout(() => {
                const elements = document.querySelectorAll("[data-translate]");
                // Ensure translations is an array
                const translationsArray = Array.isArray(translations)
                    ? translations
                    : Object.values(translations || {});
                elements.forEach((element) => {
                    const originalText = element.getAttribute("data-original") || element.innerText.trim();
                    const translationEntry = translationsArray.find(
                        (t) => (t.original || "").trim().toLowerCase() === originalText.toLowerCase()
                    );
                    if (translationEntry) {
                        element.innerText = translationEntry.translated;
                    }
                });
            }, 50);
            return () => clearTimeout(timer);
        }
    }, [translations]);

    // 5. Dispatch changeLanguageAsync when textArray is populated and location changes.
    useEffect(() => {
        if(!user || !user.langCode) return; 
        const timer = setTimeout(() => {
            if (textArray && textArray.length > 0) {
                dispatch(changeLanguageAsync({
                    langCode: user.langCode,
                    langName: user.langName,
                    translationArray: textArray
                }));
            }
        }, 50);
        return () => clearTimeout(timer);
    }, [dispatch,textArray, user]);

    return (
        <>
            <style>
                {`
                .title {
    text-align: center;
    margin: 10px auto 50px auto;
    z-index: 1;
    margin-top: 100px;
}

h2 {
     margin-top: 20px;
}

h3 {
    margin-top: 40px;
}

p {
    margin: 20px 30px;
    font-size: 16px;
}

small {
    font-size: 12px;
    color: gray;
}

.small-colored {
    color: #170645;
}

 body::before,
 body::after {
    content:"";
    display: block;
    width: 0;
    height: 0;
    position: absolute;
    z-index: -1;
  }

  body::before {
    border-top: 30vw solid #170645;
    border-right: 30vw solid transparent;
    top:0;
    left:0;
  }
body::after {
    border-bottom: 30vw solid black;
    border-left: 30vw solid transparent;
    right: 0;
    margin-top: -50px;
  }

.container {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    z-index: 1;
}

.offers {
    position: relative;
    text-align: center;
    background: #fff;
    padding: 1%;
    margin: 10px;
    width: 300px;
    height: auto;
    top: 0;
    border: 1px solid #eaeaea;
    z-index: 1;
    -webkit-transition: all 0.5s ease-in-out;
    -moz-transition: all 0.5s ease-in-out;
    -o-transition: all 0.5s ease-in-out;
    transition: all 0.5s ease-in-out; 
}

.offers:hover {
    position: relative;
    top: -20px;
    box-shadow: 0px 14px 6px 0px #0000004d;
}

.offers:nth-child(2) {
    border-top: 2px solid #170645;
    box-shadow: 0 0 10px 0px #0000001c;
}

.offers:nth-child(2) h3{
    margin-top: 20px;
}

.offers:nth-child(2):hover {
    box-shadow: 0px 14px 6px 0px #0000004d;
}

button {
    font-size: 15px;
    font-weight: 500;
    background: #170645;
    color: #fff;
    margin: 30px auto 20px auto;
    padding: 4% 8%;
    border: 0;
    border-radius: 5px;
    transition-duration: 0.5s;
}

button:hover {
     background: #170645;
}
`}
            </style>


            <div id="page-content-wrapper" class="d-flex justify-content-center" style={{ height: '100vh' }}>
                <div className="container-fluid">
                    <div className="d-flex justify-content-center w-100">
                        <img src={logo || ""} alt="" className="w-25" />
                    </div>

                    <div className="my-4">
                        <div className="d-flex justify-content-end w-100">
                            {/* <a href="/login" className="small text-dark text-decoration-none">
                                <i className="fa-solid fa-arrow-left me-2 small"></i>Back
                            </a> */}
                            {/* <div className="text-center"><a href="/login"
                                className="btn px-4 me-2 py-2"
                                style={{
                                    background: "#170645",
                                    color: "#fff",
                                    fontSize: "14px",
                                }}

                            >
                                Login
                            </a>
                            </div> */}
                        </div>
                    </div>
                    <div class="container">
                        <div class="offers">
                            <h2><span data-translate>Silver</span></h2>
                            <h3 class="price">₹50</h3>
                            <small><span data-translate>3 Months</span> </small>
                            <p><span data-translate>All Access Available</span></p>

                            <button><span data-translate>Subscribe Now</span></button>
                        </div>
                        <div class="offers">
                            <h2><span data-translate>Gold</span></h2>
                            <small class="small-colored"><span data-translate>Best offer!</span></small>
                            <h3 class="price">₹80</h3>
                            <small><span data-translate>6 Months</span></small>
                            <p><span data-translate>All Access Available</span></p>
                            <button><span data-translate>Subscribe Now</span></button>
                        </div>
                        <div class="offers">
                            <h2><span data-translate>Platinum</span></h2>
                            <h3 class="price">₹200</h3>
                            <small><span data-translate>1year</span></small>
                            <p><span data-translate>All Access Available</span></p>

                            <button><span data-translate>Subscribe Now</span></button>
                        </div>

                    </div>
                    <div className="mt-4 text-center">
                        <Link to="/student/profile" className="btn small px-4 py-2 text-decoration-none" style={{
                            background: "#170645",
                            color: "#fff",
                            fontSize: "14px",
                        }}>
                            <i className="fa-solid fa-arrow-left me-2 small"></i>
                            <span data-translate data-original="Back">Back</span>
                            
                        </Link>
                    </div>
                </div>
                {/* <label for="chatbotToggle" class="chatbot-icon" title="Chat with us!">🤖</label> */}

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
                </div>
            </div>

        </>
    );
};

export default My_Subscription;
