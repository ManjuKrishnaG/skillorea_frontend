import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { FaVolumeMute, FaPlay, FaPause } from 'react-icons/fa';
import { test_instructions, update_instructions } from '../../api_services/apiService';
import { useAuth } from '../../hooks/AuthContext';
import { HiSpeakerWave } from "react-icons/hi2";
const AudioInstructionsComponent = ({ instructions, name }) => {

    // Instructions Audio

    const [currentIndex, setCurrentIndex] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [canAutoplay, setCanAutoplay] = useState(true);
    const audioRef = useRef(null);
    const { user, fetchUser } = useAuth();


    // Test if autoplay is allowed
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
        if (user?.instructions.find(inst => inst.name === name)?.listened === true) {
            return
        }
        try {
            await update_instructions({
                instructionName: name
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
                audioRef.current.pause();
                setIsPlaying(false);
            } else if (currentIndex !== null) {
                audioRef.current.play().catch(err => console.log("Play error:", err));
                setIsPlaying(true);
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


    // Load instructions and setup autoplay
    useEffect(() => {
        if (instructions.length === 0) return;

        const fetchInstructions = async () => {
            if (instructions?.length > 0) {
                const canPlay = await testAutoplay();
                if (canPlay) {
                    // Small delay to ensure everything is ready
                    setTimeout(() => playAudio(0), 100);
                }
            }
        }
        fetchInstructions();
    }, []);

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


    useEffect(() => {
        if (instructions.length > 0) {
            playAudio(0)
        }
    }, [instructions])


    return (
        <>
            <div>
                <span className='d-flex justify-content-between align-items-center'>
                    <h6 className="fw-semibold mb-0">Follow the Instructions:</h6>
                    <div className='d-flex'>
                        <button
                            onClick={togglePlayPause}
                            style={{
                                background: "#070759",
                                border: "none",
                                cursor: "pointer",
                                marginRight: "10px",
                                display: "flex",
                                alignItems: "center",
                                color: "white",
                                borderRadius: "4px",
                                padding: "8px 10px",
                            }}
                            disabled={currentIndex === null}
                        >
                            {isPlaying ? <FaPause /> : <FaPlay />}
                        </button>
                        <div className="d-flex align-items-center">


                            {/* Mute/Unmute button */}
                            <button
                                onClick={toggleMute}
                                style={{
                                    background: "#070759",
                                    border: "none",
                                    cursor: "pointer",
                                    marginRight: "10px",
                                    display: "flex",
                                    alignItems: "center",
                                    color: "white",
                                    borderRadius: "4px",
                                    padding: "8px 10px",
                                }}
                            >
                                {isMuted ? <FaVolumeMute /> : <HiSpeakerWave />}
                            </button>

                            {/* <p className="small mb-0">
                     {isMuted ? "Muted" : isPlaying ? "Playing..." : "Sound On"}
                   </p> */}
                        </div>
                    </div>


                </span>


                <div className="row mt-3">
                    <div className="col-md-6">

                        {instructions?.slice(0, 4).map((content, i) => (
                            <p
                                key={i}
                                className={`d-flex align-items-start gap-2 mb-2 small text-muted 
           ${currentIndex === i ? 'fw-bold text-primary bg-light p-2 rounded' : ''}`}
                                onClick={() => playAudio(i)}
                                style={{ cursor: "pointer" }}
                            >
                                <img src="/images/certificate/tick.png" alt="" className="mt-1" />
                                {content.text}
                                {currentIndex === i && isPlaying && <span className="ms-2">🔊</span>}
                            </p>
                        ))}


                        {/* Enhanced audio element with more attributes */}
                        <audio
                            ref={audioRef}
                            preload="auto"
                            muted={isMuted}
                            onError={(e) => console.error("Audio error:", e)}
                            onLoadStart={() => console.log("Audio load started")}
                        />
                    </div>

                    <div className="col-md-6">
                        {instructions?.slice(4, 9).map((content, i) => (
                            <p
                                key={i + 4}
                                className={`d-flex align-items-start gap-2 mb-2 small text-muted 
           ${currentIndex === i + 4 ? 'fw-bold text-primary bg-light p-2 rounded' : ''}`}
                                onClick={() => playAudio(i + 4)}
                                style={{ cursor: "pointer" }}
                            >
                                <img src="/images/certificate/wrong.png" alt="" className="mt-1" />
                                {content.text}
                                {currentIndex === i + 4 && isPlaying && <span className="ms-2">🔊</span>}
                            </p>
                        ))}
                    </div>
                </div>
            </div>

        </>

    );
};

export default AudioInstructionsComponent;