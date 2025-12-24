import React, { useEffect, useRef, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import Chat_Img from "../../assets/images/dashboard/Objects.png";
import { useUserActivityContext } from "../../hooks/userActivityContext.jsx";
import { Button, Modal } from "react-bootstrap";
import axios from "axios";
import { useSelector } from "react-redux";

const Chat_Bot = () => {
    const { translations } = useSelector((state) => state.language);
    const [isToggled, setIsToggled] = useState(false);
    const [messages, setMessages] = useState([]);
    const [userInput, setUserInput] = useState("");
    const [loading, setLoading] = useState(false);
    const chatContainerRef = useRef(null);
    const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext();

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    const handleUserInputChange = (e) => {
        setUserInput(e.target.value);
    };

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);

    const formatMessage = (text) => {
        const paragraphs = text.split('\n').filter(p => p.trim());

        return paragraphs.map((paragraph, idx) => {
            const boldText = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

            if (paragraph.match(/^\d+\./)) {
                return <div key={idx} className="list-item numbered" dangerouslySetInnerHTML={{ __html: boldText }} />;
            } else if (paragraph.match(/^\*/)) {
                return <div key={idx} className="list-item bullet" dangerouslySetInnerHTML={{ __html: boldText }} />;
            }

            return <div key={idx} className="paragraph" dangerouslySetInnerHTML={{ __html: boldText }} />;
        });
    };

    const seenCheckmark = (
        <svg width="16px" height="16px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M23.228 8.01785C23.6186 7.62741 23.6187 6.99424 23.2283 6.60363L22.5213 5.89638C22.1309 5.50577 21.4977 5.50563 21.1071 5.89607L10.0862 16.9122C9.69563 17.3027 9.6955 17.9359 10.0859 18.3265L10.7929 19.0337C11.1833 19.4243 11.8165 19.4245 12.2071 19.034L23.228 8.01785Z" fill="#008b02" />
            <path d="M17.2285 8.01777C17.619 7.62724 17.619 6.99408 17.2285 6.60356L16.5214 5.89645C16.1309 5.50592 15.4977 5.50592 15.1072 5.89645L5.54542 15.4582L2.76773 12.6805C2.37721 12.29 1.74404 12.29 1.35352 12.6805L0.646409 13.3876C0.255884 13.7782 0.255885 14.4113 0.646409 14.8019L4.83831 18.9938C5.22883 19.3843 5.862 19.3843 6.25252 18.9938L17.2285 8.01777Z" fill="#008b02" />
        </svg>
    );

    const sendMessage = async () => {
        if (!userInput.trim() || loading) return;

        const newMessage = { sender: "user", text: userInput };
        setMessages(prev => [...prev, newMessage]);
        setLoading(true);

        try {
            const response = await axios.post(
                "https://www.skilloreaai.ktig.info/generate", 
                { question: userInput },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    }
                }
            );
            
            if (response.data?.response) {
                setMessages(prev => [...prev, { 
                    sender: "bot", 
                    text: response.data.response 
                }]);
            } else {
                throw new Error("Invalid response format");
            }
        } catch (error) {
            console.error("Error sending message:", error);
            setMessages(prev => [...prev, { 
                sender: "bot", 
                text: "Sorry, I encountered an error. Please try again." 
            }]);
        } finally {
            setLoading(false);
            setUserInput("");
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter" && !loading) {
            sendMessage();
        }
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
            <style>
                {`
                    .image-container { text-align: center; margin-bottom: 2rem; }
                    .chat-bot { width: 100%; }
                    .suggested-questions {
                        text-align: center;
                        margin-bottom: 2rem;
                        height: 65vh;
                        overflow-y: auto;
                        padding: 1rem;
                        scrollbar-color: #170645 #f4f4ff !important;
                        scrollbar-width: thin !important;
                        scroll-behavior: smooth !important;
                    }
                    .question-buttons-1 {
                        display: flex;
                        flex-wrap: wrap;
                        justify-content: start;
                        gap: 1rem;
                        width: 700px !important;
                        text-align: start;
                    }
                    .question-buttons-2 {
                        display: flex;
                        flex-wrap: wrap;
                        justify-content: end;
                        gap: 1rem;
                    }
                    .chat-box {
                        max-width: 50%;
                        margin: 0.5rem;
                        position: relative;
                        font-size: 0.9rem;
                    }
                    .chat-box .paragraph {
                        margin-bottom: 1rem;
                        line-height: 1.6;
                    }
                    .chat-box .list-item {
                        margin-bottom: 0.75rem;
                        padding-left: 1.5rem;
                        position: relative;
                    }
                    .chat-box .list-item.numbered {
                        counter-increment: item;
                    }
                    .chat-box .list-item.numbered::before {
                        content: counter(item) ".";
                        position: absolute;
                        left: 0;
                        font-weight: bold;
                    }
                    .chat-box .list-item.bullet::before {
                        content: "•";
                        position: absolute;
                        left: 0.5rem;
                    }
                    .chat-box strong {
                        font-weight: 600;
                    }
                    .sender {
                        background-color: #f1f3f5;
                        margin-left: auto;
                        z-index:0;
                    }
                    .receiver {
                        background-color: #170645;
                        color: white;
                        margin-right: auto;
                    }
                    .status {
                        font-size: 0.8rem;
                        color: #666;
                        display: flex;
                        align-items: center;
                        justify-content: flex-end;
                        margin-top: 0.5rem;
                    }
                    .input-container {
                        display: flex;
                        align-items: center;
                        width: 100%;
                        max-width: 600px;
                        border: 1px solid #e9ecef;
                        border-radius: 25px;
                        background-color: #fff;
                        padding: 0rem 0.1rem;
                    }
                    .input-container input {
                        border: none !important;
                        outline: none;
                        flex-grow: 1;
                        padding: 0.5rem;
                    }
                    .input-container input:disabled {
                        background-color: #f5f5f5;
                        cursor: not-allowed;
                    }
                    input:focus {
                        border-color: none ;
                        box-shadow: none !important;
                        outline: none;
                    }
                    .fix-end {
                        position: relative;
                        bottom: -20px;
                        right: 20px;
                    }
                    .chat-bot-design {
                        width: 80px;
                    }
                    .time {
                        margin-right: 5px;
                        margin-left: 5px;
                        font-size: 0.75em;
                        color: #a9a9a9;
                    }
                    .loader {
                        background-color: #170645;
                        color: white;
                        padding: 0.5rem;
                        margin: 0.5rem;
                        max-width: 20%;
                        margin-right: auto;
                        font-size:15px;
                    }
                    .loader .receiver {
                        background-color: #170645;
                        color: white;
                        margin-right: auto;
                    }
                    ::-webkit-scrollbar {
                        width: 20px;
                    }
                    @media (max-width: 768px) {
                        .suggested-questions {
                            text-align: center;
                            margin-bottom: 2rem;
                            height: 50vh;
                            overflow-y: auto;
                            padding: 1rem;
                            scrollbar-color: #170645 #f4f4ff !important;
                            scrollbar-width: thin !important;
                            scroll-behavior: smooth !important;
                        }
                    }
                `}
            </style>

            <div className="dashboard">
                <Navbar toggleSidebar={toggleSidebar} />
                <div id="wrapper" className={isToggled ? "toggled" : ""}>
                    <Sidebar isToggled={isToggled} />
                    <div id="page-content-wrapper">
                        <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
                            <div className="chat-bot">
                                <div className="suggested-questions" ref={chatContainerRef}>
                                    <p className="d-flex justify-content-center">
                                        <img src={Chat_Img} alt="" className="img-fluid chat-bot-design" />
                                    </p>
                                    <p className="mb-3 text-center fs-5 small fw-semibold">
                                        <span data-translate data-original="What can I help with?">
                                            What can I help with?        
                                        </span>
                                    </p>
                                    {messages.map((message, index) => (
                                        <div key={index} className={`chat-box ${message.sender === "user" ? "sender" : "receiver"}`}>
                                            <p>{message.sender === "bot" ? formatMessage(message.text) : message.text}</p>
                                            <span className="status">
                                                seen &nbsp;{seenCheckmark}
                                            </span>
                                        </div>
                                    ))}
                                    {loading && <div className="loader chat-box receiver">Thinking...</div>}
                                </div>
                                <div className="d-flex justify-content-center fix-end">
                                    <div className="input-container">
                                        <input 
                                            type="text" 
                                            className="border-0" 
                                            placeholder="Type your question here..."
                                            value={userInput} 
                                            onChange={handleUserInputChange} 
                                            onKeyDown={handleKeyPress}
                                            disabled={loading}
                                        />
                                        <button 
                                            className="btn ms-3" 
                                            style={{ 
                                                backgroundColor: loading ? '#cccccc' : '#170645', 
                                                color: 'white', 
                                                borderRadius: '25px'
                                            }} 
                                            onClick={sendMessage}
                                            disabled={loading}
                                        >
                                            <i className="fa-solid fa-paper-plane"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Chat_Bot;