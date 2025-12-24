import React, { useState, useEffect, useRef } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useParams, useNavigate } from "react-router-dom";
import { get_audio_data_list, mark_read_audio_data, skill_development_test_Res } from "../../redux/super_admin/skill_developmentSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { useTranslation } from "react-i18next";


const Self_Develop_Listen = () => {
      const { translations } = useSelector((state) => state.language);
    const{t}=useTranslation()
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch(); 
    const [skillDetailList, setSkillDetailList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [currentAudio, setCurrentAudio] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [audioError, setAudioError] = useState(false);
    const [selectedTrack, setSelectedTrack] = useState(null);
    const [imageError, setImageError] = useState(false);
    const [allTracksHeard, setAllTracksHeard] = useState(false);
    const [localHeardTracks, setLocalHeardTracks] = useState(new Set());
    const [activeModule, setActiveModule] = useState("module1");
    const [shouldReload, setShouldReload] = useState(false);
    const [lastClickTime, setLastClickTime] = useState(0);
    const [trackPositions, setTrackPositions] = useState({});
    const audioRef = useRef(null);
    const seekBarRef = useRef(null);
    const [skillTitle , setSkillTitle] = useState("")
    const [viewCertificate, setViewCertificate] = useState(false)
    const { user } = useAuth()
    const defaultMusicImage = "/images/music_player.jpg";
    const [assessment_status, setAssessment_status] = useState(false)
    const formatTime = (time) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    const handleImageError = () => {
        setImageError(true);
    };

 
    const fetch_audio_data = async () => {
        const student_id = localStorage.getItem("authId");
        const requestData = {
            student_id: user?._id,
            skill_id: id,
        };

        try {
            const response = await dispatch(get_audio_data_list(requestData));


            if (response.payload && response.payload.audio) {
                const heardIds = new Set(
                    response.payload.audio
                        .filter(audio => audio.hear_status === 1)
                        .map(audio => audio._id)
                );
                setAssessment_status(response?.payload?.showAssessment)
                setLocalHeardTracks(heardIds);
                const allHeard = response.payload.audio.every(audio => 
                    audio.hear_status === 1 || heardIds.has(audio._id)
                );
                setAllTracksHeard(allHeard);
                if (selectedTrack) {
                    const updatedSelectedTrack = response.payload.audio.find(
                        audio => audio._id === selectedTrack._id
                    );
                    if (updatedSelectedTrack) {
                        setSelectedTrack(updatedSelectedTrack);
                    }
                }
                setSkillTitle(response.payload?.skillTitle)
                setSkillDetailList(response.payload);
                setLoading(false);
            } else {
                setError(true);
                setLoading(false);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
            setError(true);
            setLoading(false);
        }finally{
            setLoading(false)
        }
    };

    useEffect(() => {
        if(!user) return 
        fetch_audio_data();
    }, [dispatch, id, user]);

    const handleTrackSelect = (audioFile, event) => {
        // Prevent accordion toggle when clicking the track
        if (event) {
            event.stopPropagation();
        }
        
        // Prevent double-click issues by checking time since last click
        const now = Date.now();
        if (now - lastClickTime < 300) {
            return; // Ignore fast consecutive clicks
        }
        setLastClickTime(now);
        
        // If no valid audio file, set error state
        if (!audioFile || !audioFile.audio) {
            setAudioError(true);
            setCurrentAudio(null);
            setSelectedTrack(audioFile);
            return;
        }
        
        // Before changing tracks, save current position of current track
        if (selectedTrack && audioRef.current) {
            setTrackPositions(prev => ({
                ...prev,
                [selectedTrack._id]: audioRef.current.currentTime
            }));
        }
        
        // Reset and play the selected track
        setSelectedTrack(audioFile);
        setAudioError(false);
        setCurrentAudio(audioFile.audio);
        
        // Get saved position or default to 0
        const savedPosition = trackPositions[audioFile._id] || 0;
        setCurrentTime(savedPosition);
        setIsPlaying(true);
        
        if (audioRef.current) {
            audioRef.current.pause();  // Ensure previous track stops
            audioRef.current.src = audioFile.audio; // Set new source
            audioRef.current.load(); // Reload to ensure playback starts correctly
            
            // Set to saved position instead of 0
            audioRef.current.currentTime = savedPosition;
            
            // Attempt to auto-play
            audioRef.current.play().catch(err => {
                console.error("Error playing audio:", err);
                setAudioError(true);
                setIsPlaying(false);
            });
        }
    };
    const handleAudioEnded = () => {
        setIsPlaying(false);
        
        // Clear saved position for completed track since it's finished
        if (selectedTrack) {
            setTrackPositions(prev => ({
                ...prev, 
                [selectedTrack._id]: 0
            }));
        }
        
        if (selectedTrack && (selectedTrack.hear_status === 0 && !localHeardTracks.has(selectedTrack._id))) {
            // Update local state for immediate UI feedback
            const newLocalHeardTracks = new Set(localHeardTracks);
            newLocalHeardTracks.add(selectedTrack._id);
            setLocalHeardTracks(newLocalHeardTracks);
            
            // Update skillDetailList to change the checkmark
            setSkillDetailList(prevState => {
                if (!prevState || !prevState.audio) return prevState;
                
                const updatedAudio = prevState.audio.map(item => {
                    if (item._id === selectedTrack._id) {
                        return { ...item, hear_status: 1 };
                    }
                    return item;
                });
            
                const allHeard = updatedAudio.every(audio => 
                    audio.hear_status === 1 || newLocalHeardTracks.has(audio._id)
                );
                setAllTracksHeard(allHeard);
                
                return { ...prevState, audio: updatedAudio };
            });
            
    
            const student_id = localStorage.getItem("authId");
            const requestData = {
                student_id: user._id,
                audio_id: selectedTrack._id,
                skill_id: id
            };
            
            dispatch(mark_read_audio_data(requestData))
                .then(() => {
                    // Set flag to reload the page after this audio completion
                    setShouldReload(true);
                })
                .catch((error) => {
                    console.error("Error marking audio as heard:", error);
                });
        }
    };
    useEffect(() => {
        if (shouldReload) {
            window.location.reload();
        }
    }, [shouldReload]);
    
    const handlePlayPause = () => {
        // Prevent double-click issues
        const now = Date.now();
        if (now - lastClickTime < 300) {
            return;
        }
        setLastClickTime(now);
    
        if (!currentAudio) {
            if (skillDetailList && skillDetailList.audio && skillDetailList.audio.length > 0) {
                handleTrackSelect(skillDetailList.audio[0]);
                return;
            }
            setAudioError(true);
            return;
        }
    
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
                
                // Save position when pausing
                if (selectedTrack) {
                    setTrackPositions(prev => ({
                        ...prev,
                        [selectedTrack._id]: audioRef.current.currentTime
                    }));
                }
            } else {
                audioRef.current.play().catch(err => {
                    console.error("Error playing audio:", err);
                    setAudioError(true);
                });
            }
            setIsPlaying(!isPlaying);
        }
    };
    
    const updateSeekBar = () => {
        if (audioRef.current && seekBarRef.current) {
            const fillPercent = (audioRef.current.currentTime / audioRef.current.duration) * 100;
            seekBarRef.current.style.width = `${fillPercent}%`;
            setCurrentTime(audioRef.current.currentTime);
        }
    };

    const handleSeek = (e) => {
        if (!audioRef.current || !currentAudio) return;
    
        const seekBar = document.getElementById('seek-bar');
        const rect = seekBar.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const seekBarWidth = rect.width;
        const seekTime = (offsetX / seekBarWidth) * audioRef.current.duration;
    
        // Only allow seeking to earlier parts of the track, not forward
        if (seekTime <= currentTime) {
            audioRef.current.currentTime = seekTime;
            setCurrentTime(seekTime);
        }
        // If trying to seek forward, do nothing
    };

    const handleNext = () => {
        const now = Date.now();
        if (now - lastClickTime < 300) {
            return;
        }
        setLastClickTime(now);

        if (!skillDetailList || !skillDetailList.audio || skillDetailList.audio.length === 0) {
            setAudioError(true);
            return;
        }

        const currentIndex = selectedTrack ?
            skillDetailList.audio.findIndex(file => file._id === selectedTrack._id) : -1;
        const nextIndex = currentIndex < skillDetailList.audio.length - 1 ? currentIndex + 1 : 0;
        handleTrackSelect(skillDetailList.audio[nextIndex]);
    };

    const handlePrev = () => {
        const now = Date.now();
        if (now - lastClickTime < 300) {
            return;
        }
        setLastClickTime(now);

        if (!skillDetailList || !skillDetailList.audio || skillDetailList.audio.length === 0) {
            setAudioError(true);
            return;
        }

        const currentIndex = selectedTrack ?
            skillDetailList.audio.findIndex(file => file._id === selectedTrack._id) : -1;
        const prevIndex = currentIndex > 0 ? currentIndex - 1 : skillDetailList.audio.length - 1;
        handleTrackSelect(skillDetailList.audio[prevIndex]);
    };

    // Set up audio event listeners
    useEffect(() => {
        if (audioRef.current) {
            // Remove previous event listeners
            const audio = audioRef.current;
            audio.removeEventListener('timeupdate', updateSeekBar);
            audio.removeEventListener('loadedmetadata', () => setDuration(audio.duration));
            audio.removeEventListener('ended', handleAudioEnded);

            // Add new event listeners
            audio.addEventListener('timeupdate', updateSeekBar);
            audio.addEventListener('loadedmetadata', () => setDuration(audio.duration));
            audio.addEventListener('ended', handleAudioEnded);

            // Load new audio source
            if (currentAudio) {
                audio.src = currentAudio;
                audio.load();
            }
        }

        return () => {
            if (audioRef.current) {
                const audio = audioRef.current;
                audio.removeEventListener('timeupdate', updateSeekBar);
                audio.removeEventListener('loadedmetadata', () => {});
                audio.removeEventListener('ended', handleAudioEnded);
            }
        };
    }, [currentAudio]);

    // Handle accordion click - separated from track selection
    const handleAccordionClick = (moduleId, event) => {
        // If clicking on an audio track, don't toggle accordion
        if (event && event.target.closest('.track-item')) {
            return;
        }
        setActiveModule(prevModule => prevModule === moduleId ? null : moduleId);
    };

    // Handle assessment click
    const handleAssessmentClick = () => {
     const url = `/skills/test_screen/${id}?title=${skillTitle || ""}`;

        const win = window.open(
            url,
            '_blank',
            `toolbar=0,location=0,menubar=0,status=0,scrollbars=0,resizable=1,width=${screen.availWidth},height=${screen.availHeight},left=0,top=0`
        );


        handleClose();
        const checkClosed = setInterval(() => {
            if (win.closed) {
                clearInterval(checkClosed);
                window.location.href = `/skills/preview/${id}`;
            }
        }, 1000);
    // window.location.href = `/skills/assessment/${id}`;  
  };

       useEffect(() => {
        if(!id) return null;
          const fetchData = async () => {
            const formData = new FormData();
            formData.append("studentId", user?._id);
            formData.append("skillId", id);
            try {
              const data = await dispatch(skill_development_test_Res(formData)).unwrap();
        
              if (data.statusCode === 200) {
                setViewCertificate(true);
              } else {
                console.error("Failed to fetch certificate:", data);
              }
            } catch (error) {
        
            }
          };
          fetchData();
        }, [dispatch, id]); 

    // Get the album art image
    const getAlbumArtStyle = () => {
        const imageUrl = skillDetailList && skillDetailList.transcript_image && !imageError
            ? skillDetailList.transcript_image
            : defaultMusicImage;

        return {
            width: '260px',
            height: '250px',
            margin: '0 auto 20px',
            borderRadius: '16px',
            backgroundImage: `url(${imageUrl})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#000',
            fontSize: '40px',
            backgroundPosition: 'center',
            backgroundSize: 'cover'
        };
    };

    const getAudioByModule = () => {
        if (!skillDetailList || !skillDetailList.audio) return [];
        return [
            {
                moduleTitle: "Topics",
                moduleId: "module1",
                audios: skillDetailList.audio
            }
        ];
    };
    const isTrackHeard = (audioItem) => {
        return audioItem.hear_status === 1 || localHeardTracks.has(audioItem._id);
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
            <div className="dashboard">
                <Navbar />
                <div id="wrapper">
                    <Sidebar />
                    <div id="page-content-wrapper">
                        <div className="container mt-5">
                            <div className="mb-4">
                                <a href={`/skills/preview/${id}`} className="text-decoration-none text-black" style={{ color: '#170645', fontSize: '14px' }}>
                                    <i className="fa-solid fa-arrow-left me-2"></i> <span data-translate>Back</span>
                                </a>
                            </div>
                            <div className="row">
                                <div className="col-xl-8 col-lg-5 col-md-6">
                                    <div className="container">
                                        {loading ? (
                                            <p>Loading...</p>
                                        ) : error ? (
                                            <p>Error loading content. Please try again.</p>
                                        ) : (
                                            <>
                                                <div className="accordion" id="audioAccordion">
                                                    {getAudioByModule().map((module, index) => (
                                                        <div className="accordion-item" key={module.moduleId}>
                                                            <h2 className="accordion-header" id={`heading${index}`}>
                                                                <button
                                                                    className={`accordion-button ${activeModule !== module.moduleId ? 'collapsed' : ''}`}
                                                                    type="button"
                                                                    onClick={(e) => handleAccordionClick(module.moduleId, e)}
                                                                >
                                                                    <span className="d-flex align-items-center w-100">
  <span className="me-2">
    {t("skilldevelopment.topics")}
  </span>
  <i
    className={`ms-auto fa-solid ${
      activeModule === module.moduleId ? "fa-chevron-up" : "fa-chevron-down"
    }`}
  ></i>
</span>

                                                                </button>
                                                            </h2>
                                                            <div
                                                                id={`collapse${index}`}
                                                                className={`accordion-collapse collapse ${activeModule === module.moduleId ? 'show' : ''}`}
                                                                aria-labelledby={`heading${index}`}
                                                            >
                                                                <div className="accordion-body">
                                                                    {module.audios.map((audioItem, audioIndex) => (
                                                                        <div
                                                                            key={audioItem._id}
                                                                            className={`track-item bg-light p-3 mb-2 rounded-3 ${selectedTrack && selectedTrack._id === audioItem._id ? 'active-track' : ''}`}
                                                                            style={{
                                                                                cursor: 'pointer',
                                                                                backgroundColor: selectedTrack && selectedTrack._id === audioItem._id ? '#e8f4ff' : '',
                                                                                borderLeft: selectedTrack && selectedTrack._id === audioItem._id ? '4px solid #007bff' : ''
                                                                            }}
                                                                            onClick={(e) => handleTrackSelect(audioItem, e)}
                                                                        >
                                                                            <span className="d-flex align-items-center">
                                                                                <i
                                                                                    className={`far fa-check-circle me-2`}
                                                                                    style={{ 
                                                                                        color: isTrackHeard(audioItem) ? "#01D001" : "#d3d3d3",
                                                                                        fontSize: '16px',
                                                                                        visibility: 'visible' 
                                                                                    }}
                                                                                ></i>
                                                                                <span className="icon_border_1 me-2">
                                                                                    <i 
                                                                                        className={`fa-solid ${selectedTrack && selectedTrack._id === audioItem._id && isPlaying ? 'fa-pause' : 'fa-play'}`} 
                                                                                        style={{ 
                                                                                            fontSize: '12px',
                                                                                            color: selectedTrack && selectedTrack._id === audioItem._id ? '#007bff' : ''
                                                                                        }}
                                                                                    ></i>
                                                                                </span>
                                                                                <span className="text-decoration-none small text-dark" data-translate data-original={audioItem.audio_title_original}>
                                                                                    {audioItem.audio_title || `Track ${audioIndex + 1}`}
                                                                                </span>
                                                                            </span>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                                {!viewCertificate && (
                                                       <div className="mt-3">
                                                       <div
                                                           className={`bg-light p-3 mb-2 rounded-3 ${allTracksHeard ? 'cursor-pointer' : ''}`}
                                                           onClick={assessment_status === true ? handleAssessmentClick : null}
                                                           style={{
                                                               color: skillDetailList.showAssessment === true ? "#01D001" : (allTracksHeard ? "#01D001" : "gray"),
                                                               cursor: allTracksHeard ? "pointer" : "not-allowed",
                                                               opacity: allTracksHeard ? 1 : 0.6
                                                           }}
                                                       >
                                                           <i
                                                               className="far fa-check-circle me-2"
                                                               style={{
                                                                   color: skillDetailList.showAssessment === true && allTracksHeard ? "#01D001" : "d3d3d3",
                                                                   fontSize: '16px',
                                                                   visibility: 'visible'
                                                               }}
                                                           ></i>
                                                          <span >{t('skilldevelopment.finalassessmentcertificate')}</span> 
                                                       </div>
                                                   </div>
                                                )}
                                             
                                             {viewCertificate && (
                                                <div className="mt-3" onClick={() => navigate(`/skills/preview/read/test/certificate/${id}`)} style={{ cursor : "pointer" }}>
                                                <div
                                                    className={`bg-light p-3 mb-2 rounded-3 ${allTracksHeard ? 'cursor-pointer' : ''}`}
                                                    style={{
                                                        color: skillDetailList.showAssessment === true ? "rgb(1, 208, 1)" : (allTracksHeard ? "rgb(1, 208, 1)" : "gray"),
                                                        cursor: allTracksHeard ? "pointer" : "not-allowed",
                                                        opacity: allTracksHeard ? 1 : 0.6
                                                    }}
                                                >
                                                    <i
                                                        className="far fa-check-circle me-2"
                                                        style={{
                                                            color: skillDetailList.showAssessment === true && allTracksHeard ? "rgb(1, 208, 1)" : "rgb(1, 208, 1)",
                                                            fontSize: '16px',
                                                            visibility: 'visible'
                                                        }}
                                                    ></i>
                                                  <span style={{color:'rgb(1, 208, 1)'}}> Claim Certificate</span> 
                                                </div>
                                            </div>
                                             )}

                                            </>
                                        )}
                                    </div>
                                </div>
                                <div className="col-xl-4 col-lg-4 col-md-6">
                                    <div className="music-player">
                                        <div className="now-playing">
                                            <div
                                                className="album-art"
                                                style={getAlbumArtStyle()}
                                                onError={handleImageError}
                                            >
                                                {loading && "♪"}
                                            </div>
                                            <div className="track-info">
                                                <div className="track-name" data-translate data-original="Select a track">{selectedTrack ? selectedTrack.audio_title : "Select a track"}</div>
                                                <div className="artist-name" data-translate data-original="Your Playlist">
                                                    {skillDetailList && skillDetailList.skill ? skillDetailList.skill.description_title : "Your Playlist"}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="controls">
                                            <div className="seek-container">
                                                <div
                                                    className="seek-bar"
                                                    id="seek-bar"
                                                    onClick={handleSeek}
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    <div
                                                        className="seek-bar-fill"
                                                        ref={seekBarRef}
                                                        style={{ width: '0%' }}
                                                    ></div>
                                                </div>
                                                <div className="time-info">
                                                    <span className="current-time">{formatTime(currentTime)}</span>
                                                    <span className="duration">{formatTime(duration)}</span>
                                                </div>
                                            </div>

                                            <div className="control-buttons">
                                                <button className="prev" onClick={handlePrev}>⏮</button>
                                                    <button className="play-pause" onClick={handlePlayPause}>
                                                        {isPlaying ? '⏸' : '▶'}
                                                    </button>
                                                <button className="next" onClick={handleNext}>⏭</button>
                                            </div>
                                        </div>
                                        <audio ref={audioRef} style={{ display: 'none' }}></audio>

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

export default Self_Develop_Listen;