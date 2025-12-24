import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
} from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "../../layouts/rea_ai_navbar_intro.jsx";
import Rea_Ai_Sidebar from "../../layouts/rea_ai_sidebar.jsx";
import "../../styles/dashboard.css";
import { Copy, RefreshCcw, Volume2 } from "lucide-react";
import { FaMicrophone, FaStop } from "react-icons/fa";
import { BiSolidImageAdd } from "react-icons/bi";
import { IoIosSend, IoMdClose } from "react-icons/io";
import { LuThumbsUp, LuThumbsDown } from "react-icons/lu";
import { useLocation } from "react-router-dom";
import Sidebar from "../../layouts/sidebar.jsx";
import { RiMenuFold3Fill } from "react-icons/ri";
import {
  ai_transcript_text,
  rea_chat,
  rea_chat_history,
  rea_chat_session,
} from "../../redux/student/ai_support_slice.js";
import { useDispatch, useSelector } from "react-redux";
import "./microphone.css";
import VoiceVisualizer from "../../components/AudioVisualizer.jsx";
import { v4 as uuidv4 } from "uuid";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { IoClose } from "react-icons/io5";
import { toastSuccess } from "../../utils/toastUtils.js";
import Button from "react-bootstrap/Button";
import Offcanvas from "react-bootstrap/Offcanvas";
import Check from "../../layouts/Check.jsx";
import ChatBot from "../../assets/images/chat-bot.png";
import { useTranslation } from "react-i18next";
// Constants
const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_IMAGES = 10;
const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/gif",
  "image/webp",
];
const MAX_INPUT_LENGTH = 5000;

const Rea_Ai_Support = () => {

  const greetings = {
  en: "Hi {{first_name}} {{last_name}}, how can I help you today?",
  ta: "வணக்கம் {{first_name}} {{last_name}}, இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
  hi: "नमस्ते {{first_name}} {{last_name}}, आज मैं आपकी मदद करने में कैसे सक्षम हूं?",
  ml: "ഹായ് {{first_name}} {{last_name}}, ഇന്ന് ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കും?",
  te: "హాయ్ {{first_name}} {{last_name}}, ఈ రోజు నేను మీకు ఎలా సహాయం చేయగలను?",
  kn: "ಹೈ {{first_name}} {{last_name}}, ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
  bn: "হাই {{first_name}} {{last_name}}, আজ আমি তোমাকে কিভাবে সাহায্য করতে পারি?",
  mr: "हाय {{first_name}} {{last_name}}, आज मी तुम्हाला कशी मदत करू शकतो?",
  pa: "ਹੈਲੋ {{first_name}} {{last_name}}, ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
  gu: "હાય {{first_name}} {{last_name}},આજે હું તમને કેવી રીતે મદદ કરી શકું?",
};
  
  // State management
  const [messages, setMessages] = useState([]);
  const [audioFile, setAudioFile] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [images, setImages] = useState([]);
  const [input, setInput] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [newOutputLanguage, setNewOutputLanguage] = useState("");
    const [titleLanguage, setTitleLanguage] = useState("en");
  const [newOutputSubject, setNewOutputSubject] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [triggerHistory, setTriggerHistory] = useState(false);
  const [currentBase64, setCurrentBase64] = useState(null); // current playing
  const [contextTitle, setContextTitle] = useState("New Chat");

  // Refs
  const audioRef = useRef(null);
  const currentAudioBase64 = useRef(null);

  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Hooks
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useAuth();

  // Redux selectors with error handling
  const {
    transcriptText = "",
    transcriptError = null,
    transcriptLoading = false,
  } = useSelector((state) => state.aiSupport || {});

  const {
    rea_chat_session_loading = false,
    rea_chat_session_message = null,
    rea_chat_session_error = null,
  } = useSelector((state) => state.aiSupport || {});

  const {
    rea_chat_loading = false,
    rea_chat_message = null,
    rea_chat_error = null,
  } = useSelector((state) => state.aiSupport || {});

  const {
    rea_chat_history_loading = false,
    rea_chat_history_message = null,
    rea_chat_history_error = null,
  } = useSelector((state) => state.aiSupport || {});

  // Extract subject with fallback
  const subject = useMemo(
    () => location?.state?.subject || "English",
    [location?.state?.subject]
  );

  // Validation functions
  const validateImage = useCallback((file) => {
    const errors = [];

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      errors.push(
        `Invalid file type: ${
          file.type
        }. Allowed types: ${ALLOWED_IMAGE_TYPES.join(", ")}`
      );
    }

    if (file.size > MAX_IMAGE_SIZE) {
      errors.push(
        `File size too large: ${(file.size / 1024 / 1024).toFixed(
          2
        )}MB. Max size: ${MAX_IMAGE_SIZE / 1024 / 1024}MB`
      );
    }

    return errors;
  }, []);

  const validateInput = useCallback((text) => {
    const errors = [];

    if (!text || text.trim().length === 0) {
      errors.push("Message cannot be empty");
    }

    if (text.length > MAX_INPUT_LENGTH) {
      errors.push(
        `Message too long. Max length: ${MAX_INPUT_LENGTH} characters`
      );
    }

    return errors;
  }, []);

  // Enhanced file handling with validation
  const handleFileChange = useCallback(
    (e) => {
      try {
        const files = Array.from(e.target.files);

        if (images.length + files.length > MAX_IMAGES) {
          setErrors((prev) => ({
            ...prev,
            images: `Maximum ${MAX_IMAGES} images allowed`,
          }));
          return;
        }

        const validFiles = [];
        const fileErrors = [];

        files.forEach((file) => {
          const validationErrors = validateImage(file);
          if (validationErrors.length === 0) {
            validFiles.push(file);
          } else {
            fileErrors.push(...validationErrors);
          }
        });

        if (fileErrors.length > 0) {
          setErrors((prev) => ({
            ...prev,
            images: fileErrors.join(", "),
          }));
          return;
        }

        const newImages = validFiles.map((file) => ({
          file,
          preview: URL.createObjectURL(file),
          id: uuidv4(),
        }));

        setImages((prev) => [...prev, ...newImages]);
        setErrors((prev) => ({ ...prev, images: null }));

        // Clear the input
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      } catch (error) {
        console.error("Error handling file change:", error);
        setErrors((prev) => ({
          ...prev,
          images: "Failed to process files",
        }));
      }
    },
    [images.length, validateImage]
  );

  // Enhanced image removal with cleanup
  const handleRemoveImage = useCallback((index) => {
    try {
      setImages((prev) => {
        const updated = [...prev];
        const imageToRemove = updated[index];

        if (imageToRemove?.preview) {
          URL.revokeObjectURL(imageToRemove.preview);
        }

        updated.splice(index, 1);
        return updated;
      });

      setErrors((prev) => ({ ...prev, images: null }));
    } catch (error) {
      console.error("Error removing image:", error);
    }
  }, []);

  // Enhanced audio recording handler
  const handleAudioRecorded = useCallback(
    (audioFile) => {
      try {
        if (!audioFile) {
          setErrors((prev) => ({ ...prev, audio: "No audio recorded" }));
          return;
        }

        const formData = new FormData();
        formData.append("audio_file", audioFile);
        dispatch(ai_transcript_text(formData));
        setAudioFile(audioFile);
        setErrors((prev) => ({ ...prev, audio: null }));
      } catch (error) {
        console.error("Error handling audio:", error);
        setErrors((prev) => ({ ...prev, audio: "Failed to process audio" }));
      }
    },
    [dispatch]
  );

  // Enhanced microphone click handler
  const handleMicClick = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    try {
      setIsRecording((prev) => !prev);
      setErrors((prev) => ({ ...prev, audio: null }));
    } catch (error) {
      console.error("Error with microphone:", error);
      setErrors((prev) => ({ ...prev, audio: "Microphone error" }));
    }
  }, []);

  // Enhanced file input click handler
  const handleIconClick = useCallback(() => {
    try {
      if (fileInputRef.current) {
        fileInputRef.current.click();
      }
    } catch (error) {
      console.error("Error opening file dialog:", error);
    }
  }, []);

  // Enhanced scroll to bottom
  const scrollToBottom = useCallback(() => {
    try {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    } catch (error) {
      console.error("Error scrolling to bottom:", error);
    }
  }, []);

  // Enhanced Unicode parsing with better error handling
  const safeParseUnicode = useCallback((text) => {
    if (!text) return "";

    try {
      if (typeof text !== "string") {
        return String(text);
      }

      if (/\\u[0-9a-fA-F]{4}/.test(text)) {
        return JSON.parse('"' + text + '"');
      }

      return text;
    } catch (err) {
      console.warn("Failed to parse unicode text:", err);
      return text;
    }
  }, []);

  // Enhanced submit handler with comprehensive validation
  const handleSubmit = useCallback(async () => {
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);
      setErrors({});

      // Stop any playing audio
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }

      // Validate input
      const inputErrors = validateInput(input);
      if (inputErrors.length > 0) {
        setErrors((prev) => ({ ...prev, input: inputErrors.join(", ") }));
        return;
      }

      // Validate user authentication
      if (!user) {
        setErrors((prev) => ({ ...prev, auth: "User not authenticated" }));
        return;
      }

      // Validate session
      if (!sessionId) {
        setErrors((prev) => ({ ...prev, session: "No active session" }));
        return;
      }

      // Add user message to chat
      const userMessage = {
        type: "User",
        response_text: input.trim(),
        previewImage: images?.map((img) => img.preview),
        timestamp: new Date().toISOString(),
        id: uuidv4(),
      };

      setMessages((prev) => [...prev, userMessage]);

      // Prepare form data
      const formattedGradeName =
        user?.student_grade_name?.match(/\d+/)?.[0] || "1";
      const formData = new FormData();

      formData.append("session_id", sessionId);
      formData.append("query_text", input.trim());
      formData.append("output_language", newOutputLanguage || "english");
      formData.append("board", user?.student_board_name || "");
      formData.append("subject", newOutputSubject || "english");
      formData.append("className", formattedGradeName);

      // Add images to form data
      if (images.length > 0) {
        images.forEach((img, index) => {
          if (img.file) {
            formData.append("image", img.file);
          }
        });
      }

      // Dispatch chat request
      await dispatch(rea_chat(formData));

      // Clear input and images
      setInput("");
      setImages((prev) => {
        // Clean up object URLs
        prev.forEach((img) => {
          if (img.preview) {
            URL.revokeObjectURL(img.preview);
          }
        });
        return [];
      });

      // Focus back to input
      if (inputRef.current) {
        inputRef.current.focus();
      }
    } catch (error) {
      console.error("Error submitting message:", error);
      setErrors((prev) => ({
        ...prev,
        submit: "Failed to send message. Please try again.",
      }));
    } finally {
      setIsSubmitting(false);
    }
  }, [
    isSubmitting,
    input,
    images,
    user,
    sessionId,
    newOutputLanguage,
    newOutputSubject,
    validateInput,
    dispatch,
  ]);

  // Enhanced keyboard handler
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  // Enhanced input change handler
  const handleInputChange = useCallback(
    (e) => {
      const value = e.target.value;
      setInput(value);

      // Clear input errors when user starts typing
      if (errors.input) {
        setErrors((prev) => ({ ...prev, input: null }));
      }

      // Show character count warning
      if (value.length > MAX_INPUT_LENGTH * 0.9) {
        setErrors((prev) => ({
          ...prev,
          input: `${MAX_INPUT_LENGTH - value.length} characters remaining`,
        }));
      }
    },
    [errors.input]
  );

  // Copy the content

  const handleCopyText = useCallback((text) => {
    if (navigator.clipboard && text) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          toastSuccess("Text copied!");
        })
        .catch((err) => {
          console.error("Failed to copy:", err);
        });
    }
  }, []);

  // Initialize session ID
  useEffect(() => {
    if (!sessionId) {
      const id = uuidv4();
      setSessionId(id);
    }
  }, [sessionId]);

  // Handle transcript text
  useEffect(() => {
    if (transcriptText) {
      setInput(transcriptText);
      setErrors((prev) => ({ ...prev, audio: null }));
    }
  }, [transcriptText]);

  // Handle transcript errors
  useEffect(() => {
    if (transcriptError) {
      setErrors((prev) => ({ ...prev, audio: "Transcription failed" }));
    }
  }, [transcriptError]);

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Handle chat response
  useEffect(() => {
    if (rea_chat_message) {
      try {
        // Stop any playing audio
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current = null;
        }
        const assistantMessage = {
          type: "Assistant",
          ...rea_chat_message,
          timestamp: new Date().toISOString(),
          id: uuidv4(),
        };

        setMessages((prev) => [...prev, assistantMessage]);

        // Handle audio playback
        // if (rea_chat_message.audio_available && rea_chat_message.audio_content_base64) {
        //   const audio = new Audio(`data:audio/mp3;base64,${rea_chat_message.audio_content_base64}`);
        //   audioRef.current = audio;

        //   audio.play().catch((err) => {
        //     console.error("Audio playback failed:", err);
        //     setErrors(prev => ({ ...prev, audio: "Audio playback failed" }));
        //   });
        // }
      } catch (error) {
        console.error("Error handling chat response:", error);
        setErrors((prev) => ({
          ...prev,
          response: "Failed to process response",
        }));
      }
    }
  }, [rea_chat_message]);

  // Replay Audio
  const handleReplayAudio = useCallback(
    (base64) => {
      if (!base64) return;

      // If the same audio is playing, stop it
      if (currentBase64 === base64) {
        audioRef.current?.pause();
        audioRef.current = null;
        setCurrentBase64(null);
        return;
      }

      // Pause any existing audio
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }

      // Play new audio
      const newAudio = new Audio(`data:audio/mp3;base64,${base64}`);
      audioRef.current = newAudio;
      setCurrentBase64(base64);

      newAudio.play().catch((err) => {
        console.error("Play failed:", err);
        setCurrentBase64(null);
      });

      newAudio.onended = () => {
        setCurrentBase64(null);
      };
    },
    [currentBase64]
  );

  // Handle chat errors
  useEffect(() => {
    if (rea_chat_error) {
      setErrors((prev) => ({ ...prev, chat: "Chat request failed" }));
    }
  }, [rea_chat_error]);

  // Load chat history
  useEffect(() => {
    try {
      dispatch(rea_chat_history());
    } catch (error) {
      console.error("Error loading chat history:", error);
    }
  }, [dispatch, triggerHistory]);

  // Trigger History
  useEffect(() => {
    if (messages?.length === 2 || messages?.length === 6) {
      setTriggerHistory((prev) => !prev);
    }
    return () => null;
  }, [messages]);

  // Load specific chat session
  useEffect(() => {
    if (!sessionId?.trim()) return;

    try {
      const formData = new FormData();
      formData.append("sessionId", sessionId);
      dispatch(rea_chat_session(formData));
    } catch (error) {
      console.error("Error loading chat session:", error);
    }
  }, [sessionId, dispatch]);

  // Handle session messages
  useEffect(() => {
    if (rea_chat_session_message?.chat?.chat) {
      try {
        const oldMessages = rea_chat_session_message.chat.chat.map((c) => ({
          type: c.role === "user" ? "User" : "Assistant",
          imageUrls: c.imageUrls,
          audio_content_base64: c.audio_base64,
          response_text: c.message,
          timestamp: c.timestamp || new Date().toISOString(),
          id: c.id || uuidv4(),
        }));

        setContextTitle(
          rea_chat_session_message?.chat?.contextTitle || "New Chat"
        );

        setMessages(oldMessages);
      } catch (error) {
        console.error("Error processing session messages:", error);
      }
    }
  }, [rea_chat_session_message]);

  // Handle language updates
  useEffect(() => {
    const updatedLang = location?.state?.outputLanguage || "english";
    setNewOutputLanguage(updatedLang);
     const mapped = langMap[updatedLang.toLowerCase()] || "en";
  setTitleLanguage(mapped);
  }, [location?.state?.outputLanguage]);


   const messageTemplate = greetings[titleLanguage] || greetings["en"];
  const message = messageTemplate
    .replace("{{first_name}}", user?.first_name || "")
    .replace("{{last_name}}", user?.last_name || "");

  // Handle subject updates
  useEffect(() => {
    const updatedSub = location?.state?.subject || "english";
    setNewOutputSubject(updatedSub);
  }, [location?.state?.subject]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []); // 👈 Runs only on component unmount

  useEffect(() => {
    return () => {
      images.forEach((img) => {
        if (img.preview) {
          URL.revokeObjectURL(img.preview);
        }
      });
    };
  }, [images]);
  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);

  function OffCanvasExample({ name, ...props }) {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const toggleShow = () => setShow((s) => !s);

    console.log("user",user)


   

    return (
      <>
        <Button
          style={{
            padding: "5px 10px",
            backgroundColor: "#06103B",
            color: "white",
            border: "none",
            borderRadius: "4px",
            fontWeight: "500",
            cursor: "pointer",
          }}
          onClick={toggleShow}
          className="me-2"
        >
          <RiMenuFold3Fill />
        </Button>
        <Offcanvas show={show} onHide={handleClose} {...props}>
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>Offcanvas</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Rea_Ai_Sidebar
              isToggled={isToggled}
              loading={rea_chat_history_loading}
              data={rea_chat_history_message}
              // isToggled={true}
              setSessionId={setSessionId}
              selectedSubject={subject}
              newOutputLanguage={newOutputLanguage}
              setNewOutputLanguage={setNewOutputLanguage}
              setNewOutputSubject={setNewOutputSubject}
              newOutputSubject={newOutputLanguage}
            />
            {/* <Check /> */}
          </Offcanvas.Body>
        </Offcanvas>
      </>
    );
  }
  const options = [
    {
      // name: "Enable body scrolling",
      scroll: true,
      backdrop: false,
    },
  ];

   const langMap = {
  english: "en",
  tamil: "ta",
  hindi: "hi",
  malayalam: "ml",
  telugu: "te",
  kannada: "kn",
  bengali: "bn",
  marathi: "mr",
  punjabi: "pa",
  gujarati: "gu"
};

  return (
    <div className="dashboard ">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <Rea_Ai_Sidebar
          isToggled={isToggled}
          loading={rea_chat_history_loading}
          data={rea_chat_history_message}
          // isToggled={true}
          setSessionId={setSessionId}
          selectedSubject={subject}
          newOutputLanguage={newOutputLanguage}
          setNewOutputLanguage={setNewOutputLanguage}
          setNewOutputSubject={setNewOutputSubject}
          newOutputSubject={newOutputLanguage}
        />
        <div id="page-content-wrapper">
          <div
            className="w-100 h-100"
            style={{
              backgroundImage: "url('/assets/images/background.png')",
              backgroundRepeat: "repeat",
            }}
          >
            <div className="row justify-content-center mt-4">
              <div className="col-10">
                <div style={styles.chatContainer}>
                  <div style={styles.chatMain}>
                    <div className="d-flex justify-content-between">
                      <p className="fw-bold mb-0">Topic : {contextTitle}</p>
                      <p className="d-block d-lg-none">
                        {options.map((props, idx) => (
                          <OffCanvasExample key={idx} {...props} />
                        ))}
                      </p>
                    </div>

                    <div className="chat-divider">
                      <span className="divider-text">Skillorea - ReaAI</span>
                    </div>

                    {/* Error Messages */}
                    {Object.entries(errors).map(
                      ([key, error]) =>
                        error && (
                          <div
                            key={key}
                            className="alert alert-danger alert-dismissible fade show"
                            role="alert"
                          >
                            <strong>Error:</strong> {error}
                            <button
                              type="button"
                              className="btn-close"
                              onClick={() =>
                                setErrors((prev) => ({ ...prev, [key]: null }))
                              }
                            ></button>
                          </div>
                        )
                    )}

                    {rea_chat_session_error && !messages.length && (
                      <div className="d-flex align-items-center my-3">
                        <div className="flex-grow-1 border-top border-2 border-secondary"></div>
                        <span className="mx-3 text-muted small">
                          Start a new chat
                        </span>
                        <div className="flex-grow-1 border-top border-2 border-secondary"></div>
                      </div>
                    )}

                    <div style={styles.chatScrollContainer}>
                      <div style={styles.chatBody}>
                        <div style={styles.chatScrollArea}>
                          <div style={styles.chatMessages}>

    {messages.length === 0 && !rea_chat_session_message?.chat?.chat && (
                              <div
    style={{
      ...styles.chatRow,
      justifyContent: "flex-start", 
    }}
  >
    <img
      src={ChatBot}
      alt="assistant"
      style={styles.profileImage}
      loading="lazy"
    />
    <div style={styles.chatCard}>
      <div style={styles.chatName}>Rea Chatbot</div>
      <div className="chat-bubble" style={styles.chatBubble}>
        <div className="pb-4">
          <div className="small">
  {message}
</div>

        </div>
      </div>
    </div>
  </div>
    )}

                            {messages.map((msg, index) => (
                              <React.Fragment key={msg.id || index}>
                                <div
                                  style={{
                                    ...styles.chatRow,
                                    justifyContent:
                                      msg.type === "User"
                                        ? "flex-end"
                                        : "flex-start",
                                  }}
                                >
                                  {msg.type !== "User" && (
                                    <img
                                      src={ChatBot}
                                      alt="assistant"
                                      style={styles.profileImage}
                                      loading="lazy"
                                    />
                                  )}

                                  <div style={styles.chatCard}>
                                    <div style={styles.chatName}>
                                      {msg.type === "User"
                                        ? user?.first_name
                                        : "Rea Chatbot"}
                                    </div>
                                    <div
                                      className="chat-bubble"
                                      style={styles.chatBubble}
                                    >
                                      <div className="">
                                        <div className="pb-4">
                                          <div className="my-2"></div>
                                          <div className="small">
                                            {safeParseUnicode(
                                              msg.response_text
                                            )}
                                          </div>
                                        </div>
                                      </div>

                                      <div className="chat-icons px-3 py-1">
                                        <Copy
                                          size={14}
                                          style={styles.icon}
                                          onClick={() =>
                                            handleCopyText(msg.response_text)
                                          }
                                        />
                                        {msg.type !== "User" && (
                                          <Volume2
                                            size={14}
                                            style={styles.icon}
                                            onClick={() =>
                                              handleReplayAudio(
                                                msg.audio_content_base64
                                              )
                                            }
                                          />
                                        )}

                                        {/* <RefreshCcw size={14} style={styles.icon} />
                                        <LuThumbsUp size={14} style={styles.icon} />
                                        <LuThumbsDown size={14} style={styles.icon} /> */}
                                      </div>
                                    </div>
                                  </div>

                                  {msg.type === "User" && (
                                    <img
                                      src={
                                        user?.student_profile_img ||
                                        "https://i.imgur.com/OiMZVJG.png"
                                      }
                                      alt="User"
                                      style={styles.profileImage}
                                      loading="lazy"
                                    />
                                  )}
                                </div>

                                {/* Display images for user messages */}
                                <div className="d-flex justify-content-end">
                                  {msg.type === "User" &&
                                    msg.imageUrls?.map((img, imgIndex) => (
                                      <div
                                        key={`${msg.id}-url-${imgIndex}`}
                                        className="position-relative d-flex justify-content-end"
                                      >
                                        <img
                                          src={`https://studysmartdocuments.s3.ap-south-1.amazonaws.com/aichat/${img}`}
                                          alt={`Message attachment ${
                                            imgIndex + 1
                                          }`}
                                          className="rounded border ms-1"
                                          style={{
                                            width: "100px",
                                            height: "100px",
                                            objectFit: "cover",
                                          }}
                                          loading="lazy"
                                          onError={(e) => {
                                            e.target.style.display = "none";
                                            console.error(
                                              "Failed to load image:",
                                              img
                                            );
                                          }}
                                        />
                                      </div>
                                    ))}
                                </div>

                                <div className="d-flex justify-content-end">
                                  {msg.type === "User" &&
                                    msg.previewImage?.map((img, imgIndex) => (
                                      <div
                                        key={`${msg.id}-preview-${imgIndex}`}
                                        className="position-relative d-flex justify-content-end"
                                      >
                                        <img
                                          src={img}
                                          alt={`Preview ${imgIndex + 1}`}
                                          className="rounded border ms-1"
                                          style={{
                                            width: "100px",
                                            height: "100px",
                                            objectFit: "cover",
                                          }}
                                          loading="lazy"
                                          onError={(e) => {
                                            e.target.style.display = "none";
                                            console.error(
                                              "Failed to load preview image"
                                            );
                                          }}
                                        />
                                      </div>
                                    ))}
                                </div>
                              </React.Fragment>
                            ))}

                            {rea_chat_error && (
                              <div className="d-flex align-items-center my-3">
                                <div className="flex-grow-1 border-top border-danger"></div>
                                <span className="mx-3 text-danger">
                                  Error AI chatbot
                                </span>
                                <div className="flex-grow-1 border-top border-danger"></div>
                              </div>
                            )}

                            {(rea_chat_loading || isSubmitting) && (
                              <div className="d-flex align-items-center gap-2">
                                <span
                                  className="spinner-grow spinner-grow-sm text-secondary"
                                  role="status"
                                  style={{ animationDelay: "0s" }}
                                ></span>
                                <span
                                  className="spinner-grow spinner-grow-sm text-secondary"
                                  role="status"
                                  style={{ animationDelay: "0.2s" }}
                                ></span>
                                <span
                                  className="spinner-grow spinner-grow-sm text-secondary"
                                  role="status"
                                  style={{ animationDelay: "0.4s" }}
                                ></span>
                              </div>
                            )}

                            <div ref={messagesEndRef} />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Image Preview Section */}
                    {images.length > 0 && (
                      <div className="d-flex flex-wrap gap-3 p-2">
                        {images.map((img, index) => (
                          <div
                            key={img.id || index}
                            className="position-relative"
                          >
                            <img
                              src={img.preview}
                              alt={`Preview ${index + 1}`}
                              className="rounded border"
                              style={{
                                width: "100px",
                                height: "100px",
                                objectFit: "cover",
                              }}
                              loading="lazy"
                            />
                            <button
                              type="button"
                              className="btn btn-sm btn-danger position-absolute top-0 end-0"
                              onClick={() => handleRemoveImage(index)}
                              style={{
                                borderRadius: "50%",
                                padding: "2px 5px",
                              }}
                              aria-label={`Remove image ${index + 1}`}
                            >
                              <IoClose />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Input Area */}
                    <div
                      style={styles.chatInputArea}
                      className="p-2 d-flex gap-2"
                    >
                      <div className="input-group">
                        {isRecording ? (
                          <div
                            className="form-control rounded-3 border-secondary"
                            style={{ minHeight: "80px" }}
                          >
                            <VoiceVisualizer
                              isRecording={isRecording}
                              onAudioRecorded={handleAudioRecorded}
                            />
                            <div className="text-center mt-2">
                              <small className="text-muted d-flex align-items-center justify-content-center"></small>
                            </div>
                          </div>
                        ) : transcriptLoading ? (
                          <div
                            className="form-control rounded-3 border border-2 d-flex align-items-center bg-light"
                            style={{ minHeight: "50px", paddingLeft: "15px" }}
                          >
                            <span
                              className="spinner-border spinner-border-sm text-primary me-2"
                              role="status"
                            ></span>
                            <span>Transcribing...</span>
                          </div>
                        ) : (
                          <textarea
                            ref={inputRef}
                            rows={1}
                            value={input}
                            onKeyDown={handleKeyDown}
                            onChange={handleInputChange}
                            onInput={(e) => {
                              e.target.style.height = "auto";
                              e.target.style.height =
                                Math.min(e.target.scrollHeight, 500) + "px"; // grow until 500px
                            }}
                            placeholder="Type your message..."
                            className="form-control custom-textarea rounded-3 border-2"
                            style={{
                              paddingRight: "60px",
                              minHeight: "40px",
                              maxHeight: "350px",
                            }}
                            maxLength={MAX_INPUT_LENGTH}
                            disabled={isSubmitting}
                          />

                          // <textarea
                          //   ref={inputRef}
                          //   cols={6}
                          //   rows={1}
                          //   value={input}
                          //   onKeyDown={handleKeyDown}
                          //   onChange={handleInputChange}
                          //   placeholder="Type your message..."
                          //   className="form-control rounded-3 border-2"
                          //   style={{ paddingRight: "60px" }}
                          //   maxLength={MAX_INPUT_LENGTH}
                          //   disabled={isSubmitting}
                          // />
                        )}

                        <div
                          className="input-group-append"
                          onClick={handleIconClick}
                        >
                          <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept={ALLOWED_IMAGE_TYPES.join(",")}
                            multiple
                            style={{ display: "none" }}
                            disabled={images.length >= MAX_IMAGES}
                          />
                          <span
                            className="input-group-text rounded-1 ms-2 py-2"
                            id="basic-addon2"
                            style={{
                              cursor:
                                images.length >= MAX_IMAGES
                                  ? "not-allowed"
                                  : "pointer",
                              opacity: images.length >= MAX_IMAGES ? 0.5 : 1,
                            }}
                          >
                            <BiSolidImageAdd className="fs-5" />
                          </span>
                        </div>

                        <div className="input-group-append">
                          <button
                            style={{
                              border: "2px solid #dee2e6",
                            }}
                            className={`input-group-text rounded-1 ms-2 py-2 ${
                              isRecording ? "recording" : ""
                            }`}
                            onClick={handleMicClick}
                            disabled={isSubmitting}
                          >
                            {isRecording ? (
                              <FaStop size={20} />
                            ) : (
                              <FaMicrophone size={20} />
                            )}
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={handleSubmit}
                        style={{
                          height: "40px",
                          width: "40px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: "5px",
                          border: "none",
                          background: "#070759",
                          color: "#fff",
                          opacity: isSubmitting || !input.trim() ? 0.5 : 1,
                          cursor:
                            isSubmitting || !input.trim()
                              ? "not-allowed"
                              : "pointer",
                        }}
                        disabled={isSubmitting || !input.trim()}
                      >
                        {isSubmitting ? (
                          <span
                            className="spinner-border spinner-border-sm"
                            role="status"
                          ></span>
                        ) : (
                          <IoIosSend className="fs-5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .chat-divider {
          display: flex;
          align-items: center;
          text-align: center;
          margin: 20px 50px;
        }
        .chat-divider::before,
        .chat-divider::after {
          content: "";
          flex: 1;
          height: 1px;
          background-color: #e0e0e0;
        }
        .divider-text {
          background: #0b0f19;
          color: white;
          padding: 4px 12px;
          font-size: 12px;
          border-radius: 20px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
          margin: 0 12px;
        }

        .chat-bubble {
          position: relative;
          transition: all 0.2s;
        }

        .chat-icons {
          position: absolute;
          left: 10px;
          bottom: 8px;
          display: none;
          gap: 8px;
          background: #f1f1f1cc;
          padding: 4px 6px;
          border-radius: 8px;
        }

        .chat-bubble:hover .chat-icons {
          display: flex;
        }
          .custom-textarea {
  resize: none;
  overflow-y: auto;
  min-height: 40px;
  max-height: 350px;
  line-height: 1.4;
  scrollbar-width: none;
  font-size: 14px;
  color: #333;
  font-weight: 500;
}




      `}</style>
    </div>
  );
};

const styles = {
  chatContainer: {
    display: "flex",
    flexDirection: "row",
  },
  chatMain: {
    display: "flex",
    flexDirection: "column",
    height: "87vh",
    flex: 1,
    overflowY: "hidden",
  },
  chatScrollArea: {
    flex: 1,
    overflowY: "auto",
    padding: "15px",
  },
  chatScrollContainer: {
    height: "calc(100vh - 160px)",
    overflowY: "auto",
    padding: "16px",
  },
  chatBody: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    height: "100%",
  },
  chatMessages: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  chatRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "8px",
  },
  chatCard: {
    display: "flex",
    flexDirection: "column",
    maxWidth: "70%",
  },
  chatName: {
    fontSize: "13px",
    fontWeight: "bold",
    marginBottom: "4px",
  },
  chatBubble: {
    background:
      "linear-gradient(160deg,rgba(244, 244, 255, 1) 23%, rgba(255, 246, 219, 1) 72% )",
    color: "#000",
    padding: "12px 16px",
    borderRadius: "10px",
    boxShadow: "0px 1px 3px rgba(0,0,0,0.08)",
  },
  profileImage: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    objectFit: "cover",
  },
  chatInputArea: {
    borderTop: "1px solid #ddd",
  },
  sendBtn: {
    padding: "10px 15px",
    backgroundColor: "#06103B",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  icon: {
    cursor: "pointer",
    color: "grey",
    transition: "color 0.2s ease",
  },
};

export default Rea_Ai_Support;
