import React, { useEffect, useRef } from "react";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { update_yoga_video_status } from "../../../redux/student/yogaSlice.js";
import { yoga_video_status, yoga_video_status_update } from "../../../api_services/apiService.js";
import { useAuth } from "../../../hooks/AuthContext.jsx";



const Yoga_screen_Two = () => {
  const [isLoading, setIsLoading] = React.useState(true);
  const{user}=useAuth();
    const { translations } = useSelector((state) => state.language);
   const location = useLocation();
  const video = location.state?.video;
  console.log("video data", video)
  console.log(user)


  useEffect(() => {
    if(video){
      setYogaTitle(video?.yoga_video_title || "")
      return
    }
  },  [video])

const [showFullscreenControls, setShowFullscreenControls] = React.useState(true);
const hideControlsTimeoutRef = useRef(null);  
const [isVideoEnded, setIsVideoEnded] = React.useState(video?.completedPercentage === 100);
  const [isToggled, setIsToggled] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [isFinished,setIsFinished]=React.useState(false)
  const [duration, setDuration] = React.useState(0);
  const [maxWatchedTime, setMaxWatchedTime] = React.useState(0);
  const [showControls, setShowControls] = React.useState(false);
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const [volume, setVolume] = React.useState(1);
  const [isMuted, setIsMuted] = React.useState(false);
  const [showVolumeSlider, setShowVolumeSlider] = React.useState(false);
   const [currentSubtitle, setCurrentSubtitle] = React.useState("");
  const [subtitles, setSubtitles] = React.useState([]);
    const subtitleTimeoutRef = React.useRef(null);
  const  dispatch = useDispatch()

  const videoRef = React.useRef(null);
  const containerRef = React.useRef(null);
  const tapTimeoutRef = React.useRef(null);
  const volumeTimeoutRef = React.useRef(null);
    const [yogaTitle, setYogaTitle] = React.useState("")
  
  const toggleSidebar = () => setIsToggled((prev) => !prev);
 
const timeToSeconds = (time) => {
  if (!time) return 0;
  const [h, m, s] = time.split(":").map(Number);
  return h * 3600 + m * 60 + s;
};


const [lastSavedTime, setLastSavedTime] = React.useState(0);
const progressIntervalRef = React.useRef(null);

// Add this function to update progress
const updateVideoProgress = async (currentTime) => {
  try {
    await yoga_video_status_update({
      studentId: user?._id,
      yogaId: video?._id,
      currentTime: currentTime
    });
    setLastSavedTime(currentTime);
    console.log("Video progress saved:", currentTime);
  } catch (error) {
    console.error("Failed to update video progress:", error);
  }
};




 React.useEffect(() => {
  if (video?.transcription && Array.isArray(video.transcription)) {
    const formattedSubtitles = video.transcription.map(item => ({
      id: item._id,
      startTime: timeToSeconds(item.start),
      endTime: timeToSeconds(item.end),
      text: item.text || ""
    }));
    console.log("formatted captions", formattedSubtitles);
    setSubtitles(formattedSubtitles);
  }
}, [video]);
  // Update current subtitle based on video time
    const updateSubtitle = (currentTime) => {
  // Find the index of the current subtitle
  const currentIndex = subtitles.findIndex((sub, i) => {
    const nextSub = subtitles[i + 1];
    return currentTime >= sub.startTime && (!nextSub || currentTime < nextSub.startTime);
  });

  if (currentIndex !== -1) {
    const activeSubtitle = subtitles[currentIndex];
    if (currentSubtitle !== activeSubtitle.text) {
      setCurrentSubtitle(activeSubtitle.text);
    }
  } else {
    if (currentSubtitle !== "") {
      setCurrentSubtitle("");
    }
  }
};


  const handlePlayClick = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsLoading(true);
      setIsPlaying(true);
    }
  };

  // const handleVideoPlay = () => {
  //   setIsPlaying(true);
  // };

  // const handleVideoPause = () => {
  //   setIsPlaying(false);
  // };

  const handleVideoClick = (e) => {
    e.preventDefault();

    if (tapTimeoutRef.current) {
      // Double tap detected
      clearTimeout(tapTimeoutRef.current);
      tapTimeoutRef.current = null;
      handleDoubleClick();
    } else {
      // Single tap - set timeout to detect if it's really a single tap
      tapTimeoutRef.current = setTimeout(() => {
        tapTimeoutRef.current = null;
        togglePlayPause();
      }, 300);
    }
  };

  const handleDoubleClick = () => {
    if (!document.fullscreenElement) {
      // Enter fullscreen
      if (containerRef.current.requestFullscreen) {
        containerRef.current.requestFullscreen();
      } else if (containerRef.current.webkitRequestFullscreen) {
        containerRef.current.webkitRequestFullscreen();
      } else if (containerRef.current.msRequestFullscreen) {
        containerRef.current.msRequestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      // Exit fullscreen
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

 

  React.useEffect(() => {
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    document.addEventListener("msfullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener(
        "webkitfullscreenchange",
        handleFullscreenChange
      );
      document.removeEventListener(
        "msfullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      setCurrentTime(current);
            updateSubtitle(current);


      // Update max watched time (user can't skip forward beyond this point)
      if (current > maxWatchedTime) {
        setMaxWatchedTime(current);
      }
    }
  };

   React.useEffect(() => {
    return () => {
      if (subtitleTimeoutRef.current) {
        clearTimeout(subtitleTimeoutRef.current);
      }
    };
  }, []);
  

  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      if (newVolume === 0) {
        setIsMuted(true);
      } else {
        setIsMuted(false);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      if (isMuted) {
        videoRef.current.volume = volume > 0 ? volume : 0.5;
        setIsMuted(false);
        if (volume === 0) setVolume(0.5);
      } else {
        videoRef.current.volume = 0;
        setIsMuted(true);
      }
    }
  };

  const handleVolumeSliderChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    handleVolumeChange(newVolume);
  };

  const showVolumeControl = () => {
    setShowVolumeSlider(true);
    if (volumeTimeoutRef.current) {
      clearTimeout(volumeTimeoutRef.current);
    }
    volumeTimeoutRef.current = setTimeout(() => {
      setShowVolumeSlider(false);
    }, 3000);
  };

  const hideVolumeControl = () => {
    if (volumeTimeoutRef.current) {
      clearTimeout(volumeTimeoutRef.current);
    }
    volumeTimeoutRef.current = setTimeout(() => {
      setShowVolumeSlider(false);
    }, 1000);
  };

  const handleSeek = (e) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      const clickTime = (clickX / width) * duration;

      // Only allow seeking backward or to previously watched content
      if (clickTime <= maxWatchedTime) {
        videoRef.current.currentTime = clickTime;
        setCurrentTime(clickTime);
      }
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
  };

  const handleKeyDown = (e) => {
  // Disable Ctrl+S (Save), Ctrl+Shift+I (DevTools), F12 (DevTools)
  if (
    (e.ctrlKey && e.key === 's') ||
    (e.ctrlKey && e.shiftKey && e.key === 'I') ||
    e.key === 'F12'
  ) {
    e.preventDefault();
    return false;
  }
};
const forceHideControls = () => {
  if (videoRef.current) {
    videoRef.current.controls = false;
    videoRef.current.removeAttribute('controls');
    
    // Remove any dynamically added controls
    const video = videoRef.current;
    if (video.shadowRoot) {
      const controls = video.shadowRoot.querySelector('div');
      if (controls) {
        controls.style.display = 'none';
      }
    }
  }
};

// 4. Call this method in multiple places:

// Update your useEffect to include control hiding:
React.useEffect(() => {
  const handleContextMenu = (e) => {
    if (e.target.closest('.video-container')) {
      e.preventDefault();
      return false;
    }
  };

  const handleDragStart = (e) => {
    if (e.target.tagName === 'VIDEO') {
      e.preventDefault();
      return false;
    }
  };

  // Force hide controls periodically
  const controlHideInterval = setInterval(() => {
    forceHideControls();
  }, 1000);

  document.addEventListener('contextmenu', handleContextMenu);
  document.addEventListener('dragstart', handleDragStart);
  document.addEventListener('keydown', handleKeyDown);

  return () => {
    clearInterval(controlHideInterval);
    document.removeEventListener('contextmenu', handleContextMenu);
    document.removeEventListener('dragstart', handleDragStart);
    document.removeEventListener('keydown', handleKeyDown);
  };
}, []);

// Also call it when video loads:
// const handleLoadedMetadata = () => {
//   if (videoRef.current) {
//     setDuration(videoRef.current.duration);
//     videoRef.current.volume = volume;
//     forceHideControls(); // Add this line
//   }
// };

const handleLoadedMetadata = () => {
  if (videoRef.current) {
    setDuration(videoRef.current.duration);
    videoRef.current.volume = volume;
    forceHideControls();
  }
};

const handleLoadStart = () => {
  setIsLoading(true); 
};

const handleCanPlay = () => {
  setIsLoading(false); 
};

// And when entering/exiting fullscreen:
const handleFullscreenChange = () => {
  setIsFullscreen(!!document.fullscreenElement);
  setTimeout(() => {
    forceHideControls(); // Add this line
  }, 100);
};


  const handleGoToTestScreen = () => {
    const url = `/wellness/yoga/test/${video?._id}?title=${yogaTitle || ""}`;

    const win = window.open(
      url,
      "_blank",
      `toolbar=0,location=0,menubar=0,status=0,scrollbars=0,resizable=1,width=${screen.availWidth},height=${screen.availHeight},left=0,top=0`
    );

    handleClose();
    const checkClosed = setInterval(() => {
      if (win.closed) {
        clearInterval(checkClosed);
        window.location.href = "/student/recent-activity";
      }
    }, 1000);
  };

 useEffect(() => {
  if (isFullscreen) {
    // Clear any existing timeout
    if (hideControlsTimeoutRef.current) {
      clearTimeout(hideControlsTimeoutRef.current);
    }
    
    // Set controls to show initially
    setShowFullscreenControls(true);
    
    // Set timeout to hide controls after 2 seconds
    hideControlsTimeoutRef.current = setTimeout(() => {
      setShowFullscreenControls(false);
    }, 2000);
  } else {
    // In windowed mode, always show controls
    setShowFullscreenControls(true);
    if (hideControlsTimeoutRef.current) {
      clearTimeout(hideControlsTimeoutRef.current);
    }
  }

  // Cleanup timeout on unmount
  return () => {
    if (hideControlsTimeoutRef.current) {
      clearTimeout(hideControlsTimeoutRef.current);
    }
  };
}, [isFullscreen]);

// Mouse move handler to show controls on mouse activity
const handleMouseMove = () => {
  if (isFullscreen) {
    setShowFullscreenControls(true);
    
    // Clear existing timeout
    if (hideControlsTimeoutRef.current) {
      clearTimeout(hideControlsTimeoutRef.current);
    }
    
    // Set new timeout to hide controls
    hideControlsTimeoutRef.current = setTimeout(() => {
      setShowFullscreenControls(false);
    }, 2000);
  }
};

// Mouse leave handler
const handleMouseLeave = () => {
  if (isFullscreen) {
    if (hideControlsTimeoutRef.current) {
      clearTimeout(hideControlsTimeoutRef.current);
    }
    hideControlsTimeoutRef.current = setTimeout(() => {
      setShowFullscreenControls(false);
    }, 500); // Shorter timeout when mouse leaves
  }
};

const videoContainerStyle = {
  cursor: isFullscreen && !showControls ? 'none' : 'default',
  transition: 'cursor 0.3s ease'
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


   useEffect(() => {
  const fetchProgress = async () => {
    try {
      const res = await yoga_video_status({"studentId": user?._id, "yogaId": video?._id});
      if (res?.data?.complete_time && videoRef.current) {
        const savedTime = parseFloat(res.data.complete_time);
          if (savedTime > 0 && savedTime < videoRef.current.duration) {
        videoRef.current.currentTime = savedTime;
        setCurrentTime(savedTime); 
        setMaxWatchedTime(savedTime); 
          }
            setIsFinished(res.data.isVideoCompleted === true);

      }
    } catch (err) {
      console.error("Error fetching video status:", err);
    }
  };

  // Only fetch progress after video metadata is loaded
  if (videoRef.current && videoRef.current.readyState >= 1) {
    fetchProgress();
  } else if (videoRef.current) {
    // Wait for metadata to load first
    videoRef.current.addEventListener('loadedmetadata', fetchProgress, { once: true });
  }
}, [user, video]);


useEffect(() => {
  console.log("isFinished updated:", isFinished);
}, [isFinished]);






  const startProgressTracking = () => {
  if (progressIntervalRef.current) {
    clearInterval(progressIntervalRef.current);
  }

  progressIntervalRef.current = setInterval(() => {
    if (videoRef.current && isPlaying && !videoRef.current.paused) {
      const currentTime = videoRef.current.currentTime;
      if (currentTime - lastSavedTime >= 5) {
        updateVideoProgress(currentTime);
      }
    }
  }, 10000); // Every 10 seconds
};

const stopProgressTracking = () => {
  if (progressIntervalRef.current) {
    clearInterval(progressIntervalRef.current);
  }
};

// Update your existing handleVideoPlay function
const handleVideoPlay = () => {
  setIsPlaying(true);
  setIsLoading(false); 
  startProgressTracking();
};

// Update your existing handleVideoPause function  
const handleVideoPause = () => {
  setIsPlaying(false);
  stopProgressTracking();
  // Save progress on pause
  if (videoRef.current) {
    updateVideoProgress(videoRef.current.currentTime);
  }
};

// Add cleanup useEffect
React.useEffect(() => {
  return () => {
    stopProgressTracking();
    // Save final progress on unmount
    if (videoRef.current && user?._id && video?._id) {
      updateVideoProgress(videoRef.current.currentTime);
    }
  };
}, []);

// Update your video's onEnded handler

 console.log("id",isFinished)

  return (
    <>
      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid py-4 px-2 px-md-4">
              {/* Back link */}
              <div className="mb-3">
                <Link to="/wellness/yoga/grid" className="text-decoration-none">
                  <i className="fa fa-arrow-left me-2"></i>
                  <span className="text-dark fw-semibold small" data-translate data-original="Back">Back</span>
                </Link>
              </div>

              {/* Title */}
              <h6 className="fw-semibold mb-3">
                {video?.yoga_video_title ||
                  "Video 1 : Lorem ipsum dolor sit amet consectetur."}
              </h6>

              {/* Video Preview/Player Section */}
              <div
  ref={containerRef}
  className="position-relative w-100 video-container"
  style={{ 
    aspectRatio: "16 / 9", 
    backgroundColor: "#000",
    cursor: isFullscreen && !showFullscreenControls ? 'none' : 'default',
     overflow: 'hidden',
    borderRadius: '8px' 
  }}
  onMouseMove={handleMouseMove}
  onMouseLeave={handleMouseLeave}
  
>
  {/* Video Element */}
  <video
    ref={videoRef}
    className="w-100 h-100 object-fit-cover"
    onPlay={handleVideoPlay}
    onPause={handleVideoPause}
    onTimeUpdate={handleTimeUpdate}
     onWaiting={() => setIsLoading(true)} 
  onPlaying={() => setIsLoading(false)} 
    onEnded={() => {
      setIsFinished(true);
       setIsLoading(false);
    }}
    onLoadedMetadata={handleLoadedMetadata}
    onClick={handleVideoClick}
    onContextMenu={(e) => e.preventDefault()}
    
    // Enhanced control disabling attributes
    controls={false}
    controlsList="nodownload nofullscreen noremoteplayback noplaybackrate"
    disablePictureInPicture={true}
    disableRemotePlayback={true}
    playsInline={true}
    
    // Additional attributes to prevent default controls
    preload="metadata"
   
    poster={
      video?.thumbnail ||
      "https://images.unsplash.com/photo-1593642634367-d91a135587b5"
    }
    style={{ display: isPlaying ? "block" : "none" }}
  >
    <source src={video?.video} type="video/mp4" />
    Your browser does not support the video tag.
  </video>

 {/* Loader Overlay - Only show when playing and loading */}
{isLoading && isPlaying && (
  <div className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-dark bg-opacity-75">
    <div className="text-center text-white">
      <div className="spinner-border mb-3" role="status" style={{width: '3rem', height: '3rem'}}>
        <span className="visually-hidden">Loading...</span>
      </div>
      <div className="small">Loading video...</div>
    </div>
  </div>
)}

  {/* Subtitles - always show */}
  {currentSubtitle && (
    <div
      className="position-absolute start-0 w-100 text-center px-3"
      style={{
        bottom: isFullscreen ? "5%" : "10%", // Lower in fullscreen
        opacity: videoRef.current?.paused ? 0 : 1, // Reduced opacity when paused
        transition: "opacity 0.3s ease-in-out" // Smooth transition
      }}
    >
      <div className="subtitle-text bg-dark bg-opacity-75 text-white d-inline-block px-3 py-2 rounded">
        {currentSubtitle}
      </div>
    </div>
  )}

  {/* Thumbnail with Play Button (shown when not playing) */}
  {!isPlaying && (
    <>
      <img
        src={
          video?.thumbnail ||
          "https://images.unsplash.com/photo-1593642634367-d91a135587b5"
        }
        alt="video thumbnail"
        className="w-100 h-100 object-fit-cover"
        style={{
          filter: "blur(1.2px)",
          transform: "scale(1.03)",
          opacity: 0.8,
        }}
      />

      {/* Centered Play Button */}
      <div className="position-absolute top-50 start-50 translate-middle text-center">
        <div className="play-ripple-wrapper position-relative d-flex justify-content-center align-items-center">
          <div className="waves wave-1"></div>
          <div className="waves wave-2"></div>
          <div className="waves wave-3"></div>
          <button
            className="btn btn-light rounded-circle play-button d-flex justify-content-center align-items-center"
            onClick={handlePlayClick}
          >
            <i
              className="fa fa-play"
              style={{ marginLeft: "2px" }}
            ></i>
          </button>
        </div>
      </div>
    </>
  )}

  {/* Centered Pause Button (shown when playing and paused) */}
  {isPlaying && videoRef.current?.paused && (
    <div className="position-absolute top-50 start-50 translate-middle text-center">
      <button
        className="btn btn-light rounded-circle play-button d-flex justify-content-center align-items-center"
        onClick={togglePlayPause}
      >
        <i
          className="fa fa-play"
          style={{ marginLeft: "2px" }}
        ></i>
      </button>
    </div>
  )}

  {/* Progress Bar (always visible when playing and not in fullscreen) */}
  {isPlaying && !isFullscreen && (
    <div className="position-absolute bottom-0 start-0 w-100">
      {/* Progress Bar */}
      <div
        className="progress-container"
        onClick={handleSeek}
        style={{ cursor: "pointer" }}
      >
        <div className="progress" style={{ height: "4px" }}>
          <div
            className="progress-bar bg-primary"
            style={{
              width: `${
                duration ? (currentTime / duration) * 100 : 0
              }%`,
            }}
          ></div>
          {/* Max watched indicator */}
          <div
            className="position-absolute top-0 bg-secondary opacity-50"
            style={{
              left: `${
                duration ? (maxWatchedTime / duration) * 100 : 0
              }%`,
              width: "2px",
              height: "100%",
            }}
          ></div>
        </div>
      </div>
    </div>
  )}

  {/* Controls in bottom right corner (when not in fullscreen) */}
  {isPlaying && !isFullscreen && (
    <div
      className="position-absolute"
      style={{ bottom: "12px", right: "12px" }}
    >
      <div className="d-flex align-items-center gap-2">
        {/* Volume Control */}
        <div
          className="volume-control-container d-flex align-items-center"
          onMouseEnter={showVolumeControl}
          onMouseLeave={hideVolumeControl}
        >
          {/* Volume Slider */}
          <div
            className={`volume-slider me-2 ${
              showVolumeSlider ? "show" : ""
            }`}
          >
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeSliderChange}
              className="form-range volume-range"
            />
          </div>

          {/* Volume Button */}
          <button
            className="btn btn-dark btn-sm rounded-2 volume-btn"
            onClick={toggleMute}
            onMouseEnter={showVolumeControl}
            title={isMuted ? "Unmute" : "Mute"}
          >
            <i
              className={`fa ${
                isMuted || volume === 0
                  ? "fa-volume-mute"
                  : volume < 0.5
                  ? "fa-volume-down"
                  : "fa-volume-up"
              }`}
              style={{ fontSize: "12px" }}
            ></i>
          </button>
        </div>

        {/* Fullscreen Toggle Button */}
        <button
          className="btn btn-dark btn-sm rounded-2 fullscreen-btn"
          onClick={handleDoubleClick}
          title="Enter Fullscreen"
        >
          <i
            className="fa fa-expand"
            style={{ fontSize: "12px" }}
          ></i>
        </button>
      </div>
    </div>
  )}

  {/* Fullscreen Controls (only in fullscreen and when showFullscreenControls is true) */}
  {isPlaying && isFullscreen && showFullscreenControls && (
    <div 
      className="position-absolute bottom-0 start-0 w-100 video-controls bg-dark bg-opacity-75 p-3"
      style={{
        transition: 'opacity 0.3s ease-in-out',
        opacity: showFullscreenControls ? 1 : 0
      }}
    >
      {/* Progress Bar */}
      <div
        className="progress-container mb-2"
        onClick={handleSeek}
        style={{ cursor: "pointer" }}
      >
        <div className="progress" style={{ height: "4px" }}>
          <div
            className="progress-bar bg-primary"
            style={{
              width: `${
                duration ? (currentTime / duration) * 100 : 0
              }%`,
            }}
          ></div>
          {/* Max watched indicator */}
          <div
            className="position-absolute top-0 bg-secondary opacity-50"
            style={{
              left: `${
                duration ? (maxWatchedTime / duration) * 100 : 0
              }%`,
              width: "2px",
              height: "100%",
            }}
          ></div>
        </div>
      </div>

      {/* Controls Row */}
      <div className="d-flex justify-content-between align-items-center text-white">
        <div className="d-flex align-items-center">
          <button
            className="btn btn-sm btn-outline-light me-3"
            onClick={togglePlayPause}
          >
            <i
              className={`fa ${
                videoRef.current?.paused === false
                  ? "fa-pause"
                  : "fa-play"
              }`}
            ></i>
          </button>
          <span className="small">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>

        <div className="d-flex align-items-center">
          <div className="text-white-50 small me-3">
            <strong>
              {video?.yoga_video_title || "Yoga Video"}
            </strong>
          </div>

          {/* Volume Control in Fullscreen */}
          <div className="d-flex align-items-center me-3">
            <button
              className="btn btn-sm btn-outline-light me-2"
              onClick={toggleMute}
              title={isMuted ? "Unmute" : "Mute"}
            >
              <i
                className={`fa ${
                  isMuted || volume === 0
                    ? "fa-volume-mute"
                    : volume < 0.5
                    ? "fa-volume-down"
                    : "fa-volume-up"
                }`}
                style={{ fontSize: "12px" }}
              ></i>
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeSliderChange}
              className="form-range volume-range-fullscreen"
              style={{ width: "80px" }}
            />
          </div>

          <button
            className="btn btn-sm btn-outline-light"
            onClick={handleDoubleClick}
            title="Exit Fullscreen"
          >
            <i
              className="fa fa-compress"
              style={{ fontSize: "12px" }}
            ></i>
          </button>
        </div>
      </div>
    </div>
  )}
</div>

              {/* Description */}
              <h6 className="fw-semibold mt-4 mb-3">
                {video?.descriptionTitle || "Description"}</h6>
              <p
                className="text-secondary small mb-4 lh-lg"
                
              >
               {video?.description ||" This is a sample description for the yoga video. It provides an overview of what the video covers, including the type of yoga practiced, the duration, and any specific techniques or benefits discussed."}
              </p>

              {/* Start Button */}

              {/* <button className="btn btn-outline-secondary btn-sm rounded-3 px-3 py-2">
                Start Test
              </button> */}
              <button
                type="button"
                style={{fontSize:'13px'}}
                className="btn btn-custom small px-3 py-2 rounded-2"
                onClick={handleGoToTestScreen}
                disabled={!isFinished}
              >
                <span data-translate data-original=" Start Test">Start Test</span>
               
              </button>

            </div>
          </div>
        </div>
      </div>

      {/* Extra Styles */}
      <style>
        {`
          .play-pulse-button {
            position: relative;
            z-index: 2;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .play-pulse-button:hover {
            box-shadow: 0 0 15px rgba(255, 255, 255, 0.5);
          }

          .play-ripple-wrapper {
            position: relative;
            width: 60px;
            height: 60px;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .play-button {
            z-index: 3;
            position: relative;
            width: 60px;
            height: 60px;
            padding: 0;
            border-radius: 50%;
            background-color: #ffffff;
            color: #000;
            font-size: 18px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            transition: transform 0.3s ease;
            border: none;
          }

          .play-button:hover {
            background-color: #ffffff;
            
            color: #000;
          }

          .play-button:focus {
            background-color: #ffffff;
            color: #000;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
          }

          .video-container.fullscreen {
            position: fixed !important;
            top: 0;
            left: 0;
            width: 100vw !important;
            height: 100vh !important;
            z-index: 9999;
            background: #000;
          }

          .video-container:-webkit-full-screen {
            width: 100vw !important;
            height: 100vh !important;
          }

          .video-container:-moz-full-screen {
            width: 100vw !important;
            height: 100vh !important;
          }

          .video-container:-ms-fullscreen {
            width: 100vw !important;
            height: 100vh !important;
          }

          .video-container:fullscreen {
            width: 100vw !important;
            height: 100vh !important;
          }

          .video-controls {
            transition: opacity 0.3s ease;
          }

          .progress-container {
            position: relative;
          }

          .progress {
            position: relative;
            background-color: rgba(255, 255, 255, 0.3);
            border-radius: 2px;
          }

          .progress-bar {
            transition: width 0.1s ease;
          }

          .fullscreen-btn {
            background-color: rgba(0, 0, 0, 0.7) !important;
            border: 1px solid rgba(255, 255, 255, 0.3) !important;
            color: white !important;
            padding: 6px 8px !important;
            transition: all 0.3s ease;
          }

          .fullscreen-btn:hover {
            background-color: rgba(0, 0, 0, 0.9) !important;
            border-color: rgba(255, 255, 255, 0.6) !important;
            color: white !important;
            
          }

          .fullscreen-btn:focus {
            background-color: rgba(0, 0, 0, 0.7) !important;
            color: white !important;
            box-shadow: 0 0 0 0.2rem rgba(255, 255, 255, 0.25);
          }

          .volume-btn {
            background-color: rgba(0, 0, 0, 0.7) !important;
            border: 1px solid rgba(255, 255, 255, 0.3) !important;
            color: white !important;
            padding: 6px 8px !important;
            transition: all 0.3s ease;
          }

          .volume-btn:hover {
            background-color: rgba(0, 0, 0, 0.9) !important;
            border-color: rgba(255, 255, 255, 0.6) !important;
            color: white !important;
            
          }

          .volume-btn:focus {
            background-color: rgba(0, 0, 0, 0.7) !important;
            color: white !important;
            box-shadow: 0 0 0 0.2rem rgba(255, 255, 255, 0.25);
          }

          .volume-control-container {
            transition: all 0.3s ease;
          }

          .volume-slider {
            opacity: 0;
            transform: translateX(-10px);
            transition: all 0.3s ease;
            pointer-events: none;
          }

          .volume-slider.show {
            opacity: 1;
            transform: translateX(0);
            pointer-events: all;
          }

          .volume-range {
            width: 60px;
            height: 4px;
            background: rgba(255, 255, 255, 0.3);
            outline: none;
            border-radius: 2px;
            margin: 0;
          }

          .volume-range::-webkit-slider-thumb {
            appearance: none;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: white;
            cursor: pointer;
            margin-top: -2px;
            border: none;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          }

          .volume-range::-moz-range-thumb {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: white;
            cursor: pointer;
            border: none;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          }

          .volume-range-fullscreen {
            height: 4px;
            background: rgba(255, 255, 255, 0.3);
            outline: none;
            border-radius: 2px;
            margin: 0;
          }

          .volume-range-fullscreen::-webkit-slider-thumb {
            appearance: none;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: white;
            cursor: pointer;
            border: none;
            margin-top: -2px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          }

          .volume-range-fullscreen::-moz-range-thumb {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: white;
            cursor: pointer;
            border: none;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          }

          /* Ripple Effect */
          .waves {
            position: absolute;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.3);
            border-radius: 50%;
            opacity: 1;
            animation: ripple 2.4s ease-out infinite;
            z-index: 1;
          }

          .wave-1 { animation-delay: 0s; }
          .wave-2 { animation-delay: 0.8s; }
          .wave-3 { animation-delay: 1.6s; }

          @keyframes ripple {
            0% {
              transform: scale(0.8);
              opacity: 0.6;
            }
            80% {
              transform: scale(1.8);
              opacity: 0;
            }
            100% {
              transform: scale(2);
              opacity: 0;
            }
          }

          /* Hide default video controls */
          video::-webkit-media-controls {
            display: none !important;
          }
          
          video::-webkit-media-controls-panel {
            display: none !important;
          }
          
          video::-webkit-media-controls-play-button {
            display: none !important;
          }
          
          video::-webkit-media-controls-start-playback-button {
            display: none !important;
          }
            /* Add these styles to your existing style block */

/* Disable video context menu and selection */
video {
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
  pointer-events: auto;
}

/* Disable drag and drop on video */
video::-webkit-media-controls {
  display: none !important;
}

video::-webkit-media-controls-panel {
  display: none !important;
}

video::-webkit-media-controls-play-button {
  display: none !important;
}

video::-webkit-media-controls-start-playback-button {
  display: none !important;
}

video::-webkit-media-controls-download-button {
  display: none !important;
}

video::-webkit-media-controls-fullscreen-button {
  display: none !important;
}

/* Disable text selection on the entire video container */
.video-container {
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

/* Prevent drag and drop */
video {
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
  -webkit-touch-callout: none;
}

video {
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
  -webkit-touch-callout: none;
}

/* Hide ALL possible video controls */
video::-webkit-media-controls {
  display: none !important;
  -webkit-appearance: none !important;
}

video::-webkit-media-controls-panel {
  display: none !important;
}

video::-webkit-media-controls-play-button {
  display: none !important;
}

video::-webkit-media-controls-start-playback-button {
  display: none !important;
}

video::-webkit-media-controls-timeline {
  display: none !important;
}

video::-webkit-media-controls-current-time-display {
  display: none !important;
}

video::-webkit-media-controls-time-remaining-display {
  display: none !important;
}

video::-webkit-media-controls-mute-button {
  display: none !important;
}

video::-webkit-media-controls-toggle-closed-captions-button {
  display: none !important;
}

video::-webkit-media-controls-volume-slider {
  display: none !important;
}

video::-webkit-media-controls-fullscreen-button {
  display: none !important;
}

video::-webkit-media-controls-download-button {
  display: none !important;
}

video::-webkit-media-controls-enclosure {
  display: none !important;
}

/* Firefox specific hiding */
video::-moz-media-controls {
  display: none !important;
}

/* Hide controls in fullscreen specifically */
video:-webkit-full-screen::-webkit-media-controls {
  display: none !important;
}

video:-moz-full-screen::-moz-media-controls {
  display: none !important;
}

video:fullscreen::-webkit-media-controls {
  display: none !important;
}

/* Additional fullscreen control hiding */
.video-container:-webkit-full-screen video::-webkit-media-controls {
  display: none !important;
}

.video-container:-moz-full-screen video::-moz-media-controls {
  display: none !important;
}

.video-container:fullscreen video::-webkit-media-controls {
  display: none !important;
}

.subtitle-text {
            font-size: 1.1rem;
            max-width: 80%;
            line-height: 1.4;
            text-shadow: 1px 1px 2px rgba(0,0,0,0.7);
            transition: opacity 0.3s ease;
          }

          .bottom-20 {
            bottom: 20%;
          }

          .custom-loader {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(255,255,255,0.3);
  border-radius: 50%;
  border-top-color: #fff;
  animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

        `}
      </style>
    </>
  );
};
export default Yoga_screen_Two;
