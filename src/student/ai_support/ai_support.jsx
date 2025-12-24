import React, { useEffect, useRef, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import Ai_Sup_Img from "../../assets/images/dashboard/ai_support.png";
import { useDispatch, useSelector } from "react-redux";
import { Button, Modal } from "react-bootstrap";
import { useUserActivityContext } from "../../hooks/userActivityContext.jsx";
import axios from "axios";
import { changeLanguageAsync } from "../../redux/student/languageSlice.js";
// import { OrbitControls, PerspectiveCamera, useAnimations, useGLTF } from "@react-three/drei";
// import { Canvas } from "@react-three/fiber";
// import * as THREE from "three";
import { useAuth } from "../../hooks/AuthContext.jsx";

const Ai_Support = () => {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const [translate, setTranslate] = useState(false);
  const audioRef = useRef(null);
  const [voice, setVoice] = useState('vijay');
  const chatContainerRef = useRef(null);
  const timeoutRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [currentAudioUrl, setCurrentAudioUrl] = useState(null);
  const [canSendMessage, setCanSendMessage] = useState(true);
  
  // Audio management - single audio playback
  const currentAudioRef = useRef(null);
  const [playingMessageId, setPlayingMessageId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const { langCode, langName, translations } = useSelector(
    (state) => state.language
  );
  const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext();

  const [text, setText] = useState('');
  const [recognition, setRecognition] = useState(null);
  const [textMessage, setTextMessage] = useState('');

  useEffect(() => {
    document.querySelectorAll('[data-translate]').forEach(el => {
      if (!el.hasAttribute("data-original")) {
        el.setAttribute("data-original", el.textContent.trim());
      }
    });
  }, []);

  // Stop current audio and play new one
  const playAudio = (audioUrl, messageId) => {
    // Stop any currently playing audio
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current = null;
      setIsPlaying(false);
      setPlayingMessageId(null);
    }
    
    // Play new audio
    const audioElement = new Audio(audioUrl);
    currentAudioRef.current = audioElement;
    setCurrentAudioUrl(audioUrl);
    setPlayingMessageId(messageId);
    setIsPlaying(true);
    
    audioElement.onended = () => {
      currentAudioRef.current = null;
      setIsPlaying(false);
      setPlayingMessageId(null);
    };
    
    audioElement.onerror = () => {
      currentAudioRef.current = null;
      setIsPlaying(false);
      setPlayingMessageId(null);
    };
    
    audioElement.play().catch(error => {
      currentAudioRef.current = null;
      setIsPlaying(false);
      setPlayingMessageId(null);
    });
  };

  // Stop audio function
  const stopAudio = () => {
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current = null;
      setIsPlaying(false);
      setPlayingMessageId(null);
    }
  };

  // Handle speaker icon click
  const handleSpeakerClick = (audioUrl, messageId) => {
    if (playingMessageId === messageId && isPlaying) {
      stopAudio();
    } else {
      playAudio(audioUrl, messageId);
    }
  };

  // Voice Recognition
  useEffect(() => {
    if (!('SpeechRecognition' in window) && !('webkitSpeechRecognition' in window)) {
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognitionInstance = new SpeechRecognition();

    recognitionInstance.continuous = false;
    recognitionInstance.lang = 'en-US';
    recognitionInstance.interimResults = false;

    recognitionInstance.onstart = () => {
      setIsListening(true);
    };

    recognitionInstance.onresult = (event) => {
      const recognizedText = event.results[0][0].transcript;
      setText(recognizedText);
      setTextMessage(recognizedText);
      setIsListening(false);

      const userMessage = {
        id: Date.now(),
        type: 'user',
        text: recognizedText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, userMessage]);
    };

    recognitionInstance.onerror = (event) => {
      setIsListening(false);
    };

    recognitionInstance.onend = () => {
      setIsListening(false);
    };

    window.recognitionInstance = recognitionInstance;
    setRecognition(recognitionInstance);
  }, []);

  // Handle voice input with useEffect
  useEffect(() => {
    const handleVoiceInput = async () => {
      if (!text || text.trim().length === 0 || !canSendMessage) return;

      setIsThinking(true);
      setCanSendMessage(false);

      try {
        const response = await axios.post(
          "https://www.skilloreaai.ktig.info/chat/text",
          {
            message: text,
            voice: voice
          }
        );

        setIsThinking(false);
        setCanSendMessage(true);

        const data = response.data;
        const messageId = Date.now();

        const botResponse = {
          id: messageId,
          type: 'bot',
          text: data.text || "I'm not sure how to respond to that.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          audioUrl: data.audio ? `https://www.skilloreaai.ktig.info${data.audio}` : null
        };

        setMessages(prevMessages => [...prevMessages, botResponse]);

        if (data.audio) {
          const audioUrl = `https://www.skilloreaai.ktig.info${data.audio}`;
          setTimeout(() => {
            playAudio(audioUrl, messageId);
          }, 100);
        }

      } catch (error) {
        setIsThinking(false);
        setCanSendMessage(true);

        const errorMessage = {
          id: Date.now(),
          type: 'bot',
          text: "Sorry, I couldn't process your request. Please try again.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          audioUrl: null
        };
        setMessages(prevMessages => [...prevMessages, errorMessage]);
      }
    };

    if (text && text.trim().length > 0 && !isListening && canSendMessage) {
      handleVoiceInput();
    }
  }, [text, isListening, voice, canSendMessage]);

  const startRecognition = () => {
    if (!canSendMessage) return;
    
    if (window.recognitionInstance) {
      try {
        window.recognitionInstance.start();
      } catch (error) {
      }
      return;
    }

    if (recognition) {
      try {
        recognition.start();
      } catch (error) {
        try {
          recognition.stop();
          setTimeout(() => {
            recognition.start();
          }, 100);
        } catch (secondError) {
        }
      }
    }
  };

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
  }, [dispatch]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleTextSubmit = async () => {
    if (!textMessage || textMessage.trim().length === 0 || !canSendMessage) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: textMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, userMessage]);

    setTextMessage("");
    setIsThinking(true);
    setCanSendMessage(false);

    try {
      const response = await axios.post(
        "https://www.skilloreaai.ktig.info/chat/text",
        { message: textMessage, voice: voice },
        {
          headers: { "Content-Type": "application/json" }
        }
      );

      setIsThinking(false);
      setCanSendMessage(true);

      const messageId = Date.now();
      let botResponse = {
        id: messageId,
        type: 'bot',
        text: response.data.text || "I'm not sure how to respond to that.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        audioUrl: response.data.audio ? `https://www.skilloreaai.ktig.info${response.data.audio}` : null
      };

      setMessages(prevMessages => [...prevMessages, botResponse]);

      if (response.data.audio) {
        const audioUrl = `https://www.skilloreaai.ktig.info${response.data.audio}`;
        setCurrentAudioUrl(audioUrl);
        setTimeout(() => {
          playAudio(audioUrl, messageId);
        }, 100);
      }

    } catch (error) {
      setIsThinking(false);
      setCanSendMessage(true);

      const errorMessage = {
        id: Date.now(),
        type: 'bot',
        text: "Sorry, I couldn't process your request. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        audioUrl: null
      };
      setMessages(prevMessages => [...prevMessages, errorMessage]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && canSendMessage) {
      handleTextSubmit();
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(
      () => {
      },
      (err) => {
      }
    );
  };

  const downloadAudio = (audioUrl) => {
    if (!audioUrl) return;

    const anchor = document.createElement('a');
    anchor.href = audioUrl;
    anchor.download = `ai-response-${new Date().getTime()}.mp3`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const [activeIndex, setActiveIndex] = useState(0);

  const character = [
    {
      name: "vijay",
      image: "https://i.pinimg.com/736x/39/56/34/3956343feab920b59d7e58c7940b7d03.jpg"
    },
    // {
    //   name: "jaya",
    //   image: "https://ichef.bbci.co.uk/ace/standard/976/cpsprodpb/15275/production/_91454668_gettyimages-533655758-1.jpg"
    // },
    // {
    //   name: "kalaingar",
    //   image: "https://upload.wikimedia.org/wikipedia/commons/2/25/M._Karunanidhi_.jpg"
    // },
    // {
    //   name: "edapadi",
    //   image: "https://media.assettype.com/kamadenu/2023-03/a2a88369-07f8-4677-92eb-fac9f17d3abc/edappadi_k_palaniswam_transparent_png_picture_11592455607mtg5ocj5gyj8kkgfkqrxwqigzbywvhnmwvp1scib0qc.png?rect=0%2C42%2C480%2C252&w=1200&ar=40:21&auto=format%2Ccompress&ogImage=true&mode=crop&enlarge=true&overlay=false&overlay_position=bottom&overlay_width=100"
    // },
  ]

  const characterStyle = {
    width: "100px",
    height: "100px",
    borderRadius: "20%",
    overflow: "hidden",
    border: "2px solid gray",
    transition: "all 0.3s ease-in-out",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #f0f0f0, #dcdcdc)",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
  };

  const activeStyle = {
    border: "4px solid #170645",
    boxShadow: "0 0 10px #170645",
    transform: "scale(1.1)",
  };

  const imgStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "20%",
  };

  const addResponsiveStyles = () => {
    const styleTag = document.createElement("style");
    styleTag.innerHTML = `
      @media (min-width: 768px) {
        .character { width: 200px; height: 200px; }
      }
      @media (min-width: 1024px) {
        .character { width: 220px; height: 220px; }
      }
    `;
    document.head.appendChild(styleTag);
  };

  addResponsiveStyles();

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
              <div className="my-4">
              </div>
              <div className="d-flex justify-content-cente">
              </div>

              <div className="container">
                <div className="text-center">
                  <p className="mb-2 fs-5 fw-semibold">
                    <span data-translate data-original="Rea AI Support">Rea AI Support</span>
                  </p>
                </div>
              </div>
              
              <div className="chat-main-container">
                <div className="chat-container-1 mt-1" ref={chatContainerRef} style={{ overflowY: "auto", maxHeight: "480px" }}>
                  {messages.length > 0 ? (
                    messages.map((message, index) => (
                      <div key={message.id || index} className={`message-container ${message.type === "user" ? "justify-content-end" : ""}`}>
                        {message.type === "bot" && (
                          <div className="bot-container" style={{ zIndex: "999" }}>
                            <img src={Ai_Sup_Img} alt="AI" className="ai-avatar" />
                            <div className="bot-message">
                              <div>{message.text}</div>
                              <div className="d-flex justify-content-between align-items-center">
                                <div className="message-time">{message.timestamp}</div>
                                <div className="message-actions">
                                  {message.audioUrl && (
                                    <button 
                                      className={`action-btn speaker-btn ${playingMessageId === message.id && isPlaying ? 'playing' : ''}`}
                                      onClick={() => handleSpeakerClick(message.audioUrl, message.id)}
                                      title={playingMessageId === message.id && isPlaying ? "Stop audio" : "Play audio"}
                                    >
                                      <i className={`fa-solid ${playingMessageId === message.id && isPlaying ? 'fa-stop-circle' : 'fa-volume-up'}`}></i>
                                    </button>
                                  )}
                                  <button className="action-btn" onClick={() => copyToClipboard(message.text)} title="Copy text">
                                    <i className="fa-regular fa-copy"></i>
                                  </button>
                                  {message.audioUrl && (
                                    <button className="action-btn" onClick={() => downloadAudio(message.audioUrl)} title="Download audio">
                                      <i className="fa-solid fa-download"></i>
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                        {message.type === "user" && (
                          <div className="user-message">
                            <div>{message.text}</div>
                            <div className="d-flex justify-content-between align-items-center">
                              <div className="message-time">{message.timestamp}</div>
                              <div className="message-actions user-message-actions">
                                <button className="action-btn" onClick={() => copyToClipboard(message.text)} title="Copy text">
                                  <i className="fa-regular fa-copy"></i>
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-muted py-5">
                    </div>
                  )}

                  {isThinking && (
                    <div className="message-container">
                      <div className="bot-container" style={{ zIndex: "999" }}>
                        <img src={Ai_Sup_Img} alt="AI" className="ai-avatar" />
                        <div className="bot-message thinking-message">
                          <div className="thinking-indicator">
                            <span className="thinking-dot"></span>
                            <span className="thinking-dot"></span>
                            <span className="thinking-dot"></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="chat-input-container-fluid mt-5 mt-md-4 mb-0 mb-md-5">
                    <div className="input-container">
                      <input
                        type="text"
                        placeholder={canSendMessage ? "Type your question here..." : "Please wait for response..."}
                        value={textMessage}
                        onChange={(e) => setTextMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        disabled={!canSendMessage}
                      />
                      <button
                        className={`mic-button ${isListening ? 'mic-active' : ''}`}
                        onClick={startRecognition}
                        disabled={!canSendMessage}
                      >
                        <i className={`fa-solid fa-microphone ${isListening ? 'text-danger' : ''}`}></i>
                      </button>
                    </div>
                    <button
                      className="send-button"
                      onClick={handleTextSubmit}
                      disabled={!canSendMessage || !textMessage.trim()}
                      style={{ opacity: canSendMessage ? 1 : 0.5 }}
                    >
                      <i className="fa-solid fa-paper-plane"></i>
                    </button>
                  </div>
                </div>
              </div>

              <audio ref={audioRef} className="" />
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
.chat-main-container {
  display: flex;
  flex-direction: column;
  padding: 20px;
  background-color: #fff;
}

.chat-header {
  text-align: center;
  font-size: 1.5rem;
  font-weight: 600;
  color: #170645;
  margin-bottom: 20px;
  padding-bottom: 10px;
}

.chat-container-1 {
  width: 100%;
  overflow-y: auto;
  padding: 0;
  margin-bottom: 20px;
  border-radius: 10px;
  background-color: #fff;
  border: 1px solid rgb(231, 231, 231);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.message-container {
  display: flex;
  margin: 15px 20px;
}

.message-container.justify-content-end {
  justify-content: flex-end;
}

.user-message {
  background-color: #170645;
  color: white;
  border-radius: 18px;
  border-bottom-right-radius: 4px;
  padding: 12px 15px;
  max-width: 80%;
  margin-left: auto;
  position: relative;
}

.bot-container {
  display: flex;
  align-items: flex-start;
}

.ai-avatar {
  width: 30px;
  height: 30px;
  margin-right: 10px;
  border-radius: 50%;
}

.bot-message {
  background-color: #f5f5f5;
  color: #333;
  border-radius: 18px;
  border-bottom-left-radius: 4px;
  padding: 12px 15px;
  max-width: 80%;
  position: relative;
}

.message-time {
  font-size: 0.75rem;
  color: rgba(0, 0, 0, 0.5);
}

.user-message .message-time {
  color: rgba(255, 255, 255, 0.7);
}

.message-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.user-message-actions {
  gap: 8px;
}

.action-btn {
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  font-size: 0.9rem;
  padding: 4px 6px;
  border-radius: 4px;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.speaker-btn {
  color: #170645;
  font-size: 1rem;
  position: relative;
}

.speaker-btn:hover {
  color: #0e0329;
  transform: scale(1.1);
}

.speaker-btn.playing {
  color: #dc3545;
  animation: pulse 1s infinite;
}

.speaker-btn.playing i {
  color: #dc3545;
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

.user-message .action-btn {
  color: #fff;
  opacity: 0.8;
}

.action-btn:hover {
  background-color: rgba(0, 0, 0, 0.05);
  color: #170645;
}

.user-message .action-btn:hover {
  background-color: rgba(255, 255, 255, 0.1);
  color: #fff;
  opacity: 1;
}

.thinking-message {
  background-color: #f5f5f5;
  padding: 12px 15px;
  display: flex;
  align-items: center;
  min-width: 60px;
  min-height: 40px;
}

.thinking-indicator {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.thinking-dot {
  width: 8px;
  height: 8px;
  background-color: #170645;
  border-radius: 50%;
  animation: thinking-animation 1.4s infinite ease-in-out both;
}

.thinking-dot:nth-child(1) {
  animation-delay: -0.32s;
}

.thinking-dot:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes thinking-animation {
  0%, 80%, 100% {
    transform: scale(0.6);
    opacity: 0.6;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.text-center.text-muted.py-5 {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #666;
}

.chat-input-container {
  display: flex;
  margin-top: auto;
  padding: 10px 0;
}

.input-container {
  display: flex;
  align-items: center;
  width: 100%;
  border-radius: 30px;
  background-color: white;
  padding: 8px 8px 8px 20px;
}

.input-container input {
  border: none;
  outline: none;
  flex-grow: 1;
  padding: 10px 10px;
  font-size: 1rem;
}

.input-container input:disabled {
  background-color: #f5f5f5;
  cursor: not-allowed;
}
  
input:focus {
  border-color: #20004a;
  box-shadow: none !important;
}

.mic-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 10px;
  border-radius: 50%;
  color: #170645;
}

.mic-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.mic-active {
  color: #dc3545;
}

.send-button {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background-color: #170645;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 10px;
  margin-top: 10px;
  cursor: pointer;
}

.send-button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.send-button:hover {
  background-color: #0e0329;
}

@media (max-width: 768px) {
  .chat-container-1 {
    height: calc(100vh - 200px);
  }
  
  .user-message, .bot-message {
    max-width: 85%;
  }
  
  .message-actions {
    opacity: 0.8;
  }
}
`}
      </style>
    </>
  );
};

export default Ai_Support;