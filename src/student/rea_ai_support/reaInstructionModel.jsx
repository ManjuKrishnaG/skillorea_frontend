import Modal from "react-bootstrap/Modal";
import { test_instructions, update_instructions } from "../../api_services/apiService.js";
import { useEffect, useRef, useState } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import Check from "../../assets/images/icons/check.png";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { FaPause, FaPlay, FaVolumeMute } from "react-icons/fa";
import { HiSpeakerWave } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";


function MyVerticallyCenteredModal(props) {
    const [instructions, setInstructions] = useState([])
    const [currentIndex, setCurrentIndex] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [canAutoplay, setCanAutoplay] = useState(true);
    const audioRef = useRef(null);
    const { user, fetchUser } = useAuth();
    const { language, subject } = props;
    const navigate = useNavigate();

    const testAutoplay = async () => {
        if (audioRef.current) {
            try {
                await audioRef.current.play();
                setCanAutoplay(true);
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
                return true;
            } catch (error) {
                console.log("Autoplay not allowed:", error);
                setCanAutoplay(false);
                return false;
            }
        }
        return false;
    };

    const playAudio = async (index) => {
        if (!instructions[index]) return;
        console.log("came")

        setCurrentIndex(index);
        setIsPlaying(true);

        if (audioRef.current) {
            audioRef.current.src = `${import.meta.env.VITE_BUCKET_URL}/voiceInstruction/${instructions[index]?.audioUrl}`;

            try {
                await audioRef.current.play();
            } catch (err) {
                console.log("Play blocked on initial:", err);
                setIsPlaying(false);
                // Show user interaction prompt if needed
                if (!canAutoplay) {
                    console.log("Please click to enable audio playback");
                }
            }
        }
    };

    // Handle audio ended - play next automatically
    const handleEnded = () => {
        setIsPlaying(false);
        if (currentIndex !== null && currentIndex < instructions.length - 1) {
            playAudio(currentIndex + 1);
        } else {
            setCurrentIndex(null);
            allAudioPlayed();
        }
    };

    const handleLoadedData = () => {
        console.log("Audio loaded and ready to play");
    };

    const handleCanPlayThrough = () => {
        console.log("Audio can play through without buffering");
    };

    const allAudioPlayed = async () => {
        if (user?.instructions.find(inst => inst.name === "reaChat")?.listened === true) {
            return
        }
        try {
            await update_instructions({
                instructionName: "reaChat"
            });
            fetchUser()
            console.log("All audio completed!");
        } catch (err) {
            console.error("Error calling API:", err);
        }
    };

    const toggleMute = () => {
        setIsMuted((prev) => {
            if (audioRef.current) {
                audioRef.current.muted = !prev;
            }
            return !prev;
        });
    };

    const togglePlayPause = () => {
        if (audioRef.current) {
            if (isPlaying) {
                // Pause current audio
                audioRef.current.pause();
                setIsPlaying(false);
            } else {
                // Start or resume audio sequence
                if (currentIndex === null) {
                    // Start from beginning if no audio is selected
                    playAudio(0);
                } else {
                    // Resume current audio
                    audioRef.current.play().catch(err => console.log("Play error:", err));
                    setIsPlaying(true);
                }
            }
        }
    };

    // Enable user interaction for autoplay
    const enableAudioWithUserInteraction = async () => {
        if (audioRef.current) {
            try {
                await audioRef.current.play();
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
                setCanAutoplay(true);

                // ✅ Start first instruction immediately
                if (instructions.length > 0) {
                    playAudio(0);
                }
            } catch (error) {
                console.error('Autoplay not allowed until user interacts:', error);
            }
        }
    };

    // Setup audio event listeners
    useEffect(() => {
        const audio = audioRef.current;
        if (audio) {
            audio.addEventListener("ended", handleEnded);
            audio.addEventListener("loadeddata", handleLoadedData);
            audio.addEventListener("canplaythrough", handleCanPlayThrough);
            audio.addEventListener("play", () => setIsPlaying(true));
            audio.addEventListener("pause", () => setIsPlaying(false));

            return () => {
                audio.removeEventListener("ended", handleEnded);
                audio.removeEventListener("loadeddata", handleLoadedData);
                audio.removeEventListener("canplaythrough", handleCanPlayThrough);
                audio.removeEventListener("play", () => setIsPlaying(true));
                audio.removeEventListener("pause", () => setIsPlaying(false));
            };
        }
    }, [currentIndex, instructions?.length]);

    // Load instructions
    useEffect(() => {
        const instructionData = async () => {
            try {
                const datas = {
                    instructionName: "reaChat"
                }
                const response = await test_instructions(datas);
                const data = response?.data?.content || [];
                console.log("data", data);
                setInstructions(data);
            } catch (error) {
                console.error("Error loading instructions:", error);
            }
        };

        instructionData();
    }, []); // Empty dependency array - runs only once on mount

    // Auto-play first audio when modal opens and instructions are available
    useEffect(() => {
        const startAutoPlay = async () => {
            if (props.show && instructions && instructions.length > 0) {
                console.log("Modal opened - starting audio...");

                // Small delay to ensure audio element is ready after modal animation
                setTimeout(async () => {
                    try {
                        // Since user clicked "Start to chat", we have user interaction
                        // Try to play directly without autoplay test
                        console.log("Playing first audio after user interaction");
                        await playAudio(0);
                    } catch (error) {
                        console.error("Error starting audio:", error);
                        // Fallback - user can click play button
                        console.log("Fallback - user will need to click play button");
                    }
                }, 500); // Longer delay to ensure modal is fully rendered
            }
        };

        startAutoPlay();
    }, [props.show, instructions]); // Triggers when modal opens or instructions change

    return (
        <Modal
            {...props}
            size="lg"
            aria-labelledby="contained-modal-title-vcenter"
            centered
        >
            <audio
                ref={audioRef}
                preload="auto"
                muted={isMuted}
                onError={(e) => console.error("Audio error:", e)}
                onLoadStart={() => console.log("Audio load started")}
            />
            <Modal.Body className="rounded-4 border-0 py-5 px-4"
                style={{
                    background:
                        "linear-gradient(174deg,rgba(242, 243, 255, 1) 32%, rgba(241, 241, 240, 1) 75%)",
                }}
            >
                {/* Audio Controls */}
                <div className="d-flex justify-content-end align-items-center mb-4">
                    <button
                        onClick={togglePlayPause}
                        style={{
                            background: "#06103B",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            padding: "8px 12px",
                            cursor: "pointer",
                            marginRight: "10px",
                            display: "flex",
                            alignItems: "center"
                        }}
                    >
                        {isPlaying ? <FaPause /> : <FaPlay />}
                    </button>
                    <button
                        onClick={toggleMute}
                        style={{
                            background: "#06103B",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            padding: "8px 12px",
                            cursor: "pointer",
                            marginRight: "10px",
                            display: "flex",
                            alignItems: "center"
                        }}
                    >
                        {isMuted ? <FaVolumeMute /> : <HiSpeakerWave />}
                    </button>
                    {/* {currentIndex !== null && (
                        <span style={{ fontSize: "14px", color: "#666" }}>
                            Playing: {currentIndex + 1} of {instructions.length}
                        </span>
                    )} */}
                </div>

                {instructions && instructions.length > 0 && instructions.slice(0, 2).map((inst, idx) => (
                    <div key={idx} className="mb-4">
                        <h5 style={{ cursor: 'pointer', backgroundColor: 'transparent', fontSize: '15px' }} className={`fw-semibold text-center mb-3 text-capitalize ${currentIndex === idx ? 'fw-semibold text-warning  rounded' : ''}`} onClick={() => playAudio(idx)}>{inst.text}</h5>
                    </div>
                ))}

                {/* {instructions && instructions.length > 0 && instructions.slice(0, 5).map((inst, idx) => (
                    <div key={idx} className="row align-items-start mb-4">
                        <div className="col-1 d-flex justify-content-center">
                            <img src={Check} className="img-fluid" alt="" />
                        </div>
                        <div className="col-11 px-0">
                            <p style={{ cursor: 'pointer', backgroundColor: 'transparent' }} className={`small mb-0 text-capitalize${currentIndex === idx + 1 ? 'fw-semibold text-warning  rounded' : ''}`} onClick={() => playAudio(idx + 1)}>
                                {inst.text}
                            </p>
                        </div>
                    </div>
                ))} */}

                {instructions && instructions.length > 0 && instructions.slice(5, 6).map((inst, idx) => (
                    <p style={{ cursor: 'pointer', backgroundColor: 'transparent' }} key={idx} className={`mt-5 mb-0 text-center fw-semibold ${currentIndex === idx + 5 ? 'fw-semibold text-warning  rounded' : ''}`} onClick={() => playAudio(idx + 5)}>
                        {inst.text}
                    </p>
                ))}

                <div className="d-flex justify-content-center mt-4">
                    <Button
                        style={{
                            padding: "10px 30px",
                            backgroundColor: "#06103B",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            fontSize: "14px",
                            fontWeight: "500",
                            cursor: "pointer",
                        }}
                        disabled={!(user?.instructions.find(inst => inst.name === "reaChat")?.listened === true)}
                        onClick={() => {
                            props.onHide();
                            navigate("/student/rea-ai-support/chat", {
                                state: {
                                    outputLanguage: language,
                                    subject: subject,
                                },
                            });
                        }}
                    >
                        Continue
                    </Button>
                </div>
            </Modal.Body>
        </Modal>
    );
}

export default MyVerticallyCenteredModal;