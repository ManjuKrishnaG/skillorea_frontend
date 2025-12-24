import React, { useState, useEffect, useRef } from "react";
import { Button } from "react-bootstrap";
import { FaArrowLeft, FaPlay, FaPause, FaExpand, FaStepBackward, FaStepForward, FaBackward, FaForward } from "react-icons/fa";
import YouTube from 'react-youtube';
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { skill_development_update_video_watch_status_data, skill_development_update_video_progress_data, skill_development_video_list_data } from "../../redux/super_admin/skill_developmentSlice";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { useTranslation } from "react-i18next";

const Skilldevelop_Video_Screen = () => {
  const { translations } = useSelector((state) => state.language);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useAuth();
  
  const { loading, error, videoContent } = useSelector(
    (state) => state.skills
  );
  const [currentVideoIndex, setCurrentVideoIndex] = useState( 0);

  console.log("currrrrrrrrrrrrrr",videoContent)

  // Get initial data from location state
  const skillIndex = location.state?.index;
  const skill_id = location.state?.video_data?.skill_id || "";
  const initialSubVideoData = location.state?.sub_video_data || {};
  const initialSubVideoId = initialSubVideoData?._id;

  // State variables for fresh data
  const [videoData, setVideoData] = useState(location.state?.video_data || {});
  const [currentSubVideoData, setCurrentSubVideoData] = useState(initialSubVideoData);
  const [isDataFetched, setIsDataFetched] = useState(false);
  const [subtitleVideos, setSubtitleVideos] = useState([]);
  const [canWatchNext, setCanWatchNext] = useState(false);

  console.log("Initial Video Data from location:", location.state?.video_data);
  console.log("Initial Sub Video Data from location:", initialSubVideoData);

  // Fetch fresh data
  useEffect(() => {
    if (!skill_id || !user) return;
    
    const formData = new FormData();
    formData.append("skill_id", skill_id);
    formData.append("student_id", user._id);
    
    dispatch(skill_development_video_list_data(formData));
  }, [skill_id, user, dispatch]);

  console.log("videocontent", videoContent);

  // Update data when fresh API response arrives
  useEffect(() => {
    if (videoContent && videoContent.length > 0 && skillIndex !== undefined && !isDataFetched) {
      const freshVideoData = videoContent[skillIndex];
      
      if (freshVideoData) {
        console.log("Fresh Video Data from API:", freshVideoData);
        setVideoData(freshVideoData);

        // Set subtitle videos from fresh data
        setSubtitleVideos(freshVideoData.subtitleVideos || []);

        // Find the current sub-video from fresh data
        if (initialSubVideoId && freshVideoData.subtitleVideos) {
          const freshSubVideo = freshVideoData.subtitleVideos.find(
            subVideo => subVideo._id === initialSubVideoId
          );
          
          if (freshSubVideo) {
            console.log("Fresh Sub Video Data from API:", freshSubVideo);
            setCurrentSubVideoData(freshSubVideo);
          }
        } else if (currentVideoIndex !== undefined && freshVideoData.subtitleVideos) {
          // Fallback to index if ID matching fails
          const freshSubVideo = freshVideoData.subtitleVideos[currentVideoIndex];
          if (freshSubVideo) {
            console.log("Fresh Sub Video Data from API (by index):", freshSubVideo);
            setCurrentSubVideoData(freshSubVideo);
          }
        }
        
        setIsDataFetched(true);
      }
    }
  }, [videoContent, skillIndex, initialSubVideoId, currentVideoIndex, isDataFetched]);

  // Debug logs
  useEffect(() => {
    console.log("Current Video Data State:", videoData);
    console.log("Current Sub Video Data State:", currentSubVideoData);
    console.log("Watch Time from fresh data:", currentSubVideoData?.watchTime || 0);
  }, [videoData, currentSubVideoData]);

  const [isVideoCompleted, setIsVideoCompleted] = useState(false);
  
  // Existing states
  const [isToggled, setIsToggled] = useState(false);
  const [player, setPlayer] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const isPlayingRef = useRef(false);
  const totalWatchedTimeRef = useRef(0);
  const [playerReady, setPlayerReady] = useState(false);
  const [maxWatchedTime, setMaxWatchedTime] = useState(0);
  const [totalWatchedTime, setTotalWatchedTime] = useState(0);
  const [lastSavedTime, setLastSavedTime] = useState(0);
  const [isBuffering, setIsBuffering] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [isYoutube, setIsYoutube] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isUpdatingProgress, setIsUpdatingProgress] = useState(false);
  const videoRef = useRef(null);

  // Timer refs for tracking
  const playbackTimerRef = useRef(null);
  const progressUpdateTimerRef = useRef(null);
  const alertTriggeredRef = useRef(false);

  // Initialize video data and set up first video or current video
  useEffect(() => {
    if (videoData && videoData.subtitleVideos) {
      setSubtitleVideos(videoData.subtitleVideos);
      
      // Find the current video index based on the passed sub_video_data
      let startIndex = 0;
      if (initialSubVideoData && initialSubVideoData._id) {
        const foundIndex = videoData.subtitleVideos.findIndex(
          video => video._id === initialSubVideoData._id
        );
        if (foundIndex !== -1) {
          startIndex = foundIndex;
        }
      }
      
      setCurrentVideoIndex(startIndex);
      loadVideoByIndex(videoData.subtitleVideos, startIndex);
      
      // Check if we can watch the next video
      checkWatchPermission(videoData.subtitleVideos, startIndex);
    }
  }, [videoData, initialSubVideoData]);

  // Load video by index
const loadVideoByIndex = (videos, index) => {
  if (index >= 0 && index < videos.length) {
    const video = videos[index];
    setCurrentSubVideoData(video);

    if (video.subtitleVideoUrl) {
      const url = video.subtitleVideoUrl;

      // Set video URL and other flags
      setVideoUrl(url);

      // Check if YouTube
      const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.?be)\/.+/;
      setIsYoutube(youtubeRegex.test(url));

      // Parse duration like "5m 7s"
      if (video.duration) {
        const durationParts = video.duration.split(" ");
        let totalSeconds = 0;
        durationParts.forEach(part => {
          if (part.includes("m")) {
            totalSeconds += parseInt(part) * 60;
          } else if (part.includes("s")) {
            totalSeconds += parseInt(part);
          }
        });
        setDuration(totalSeconds);
      }

      // Initialize tracking variables
      const watchedSeconds = video.watched_seconds || 0;
      setCurrentTime(watchedSeconds);
      setMaxWatchedTime(watchedSeconds);
      setTotalWatchedTime(watchedSeconds);
      setLastSavedTime(watchedSeconds);
      setIsVideoCompleted(video.watch_status === 1);
      setPlayerReady(false);
      alertTriggeredRef.current = false;

      // Wait for state update, then force reload + autoplay
      setTimeout(() => {
        clearAllTracking(); // clear after state is set

        if (videoRef.current) {
          videoRef.current.load(); // force reload video element
          videoRef.current.currentTime = watchedSeconds; // restore last watched time

          videoRef.current.play().catch(err => {
            console.warn("Autoplay failed:", err);
          });
        }
      }, []);
    }
  }
};


  // Check if user can watch the current video based on watch_status
  const checkWatchPermission = (videos, currentIndex) => {
    if (currentIndex === 0) {
      // Always allow watching the first video
      setCanWatchNext(true);
      return;
    }
    
    // Check if the previous video has been completed (watch_status === 1) or partially watched (watch_status === 2)
    const prevVideo = videos[currentIndex - 1];
    if (prevVideo.watch_status === 1 || prevVideo.watch_status === 2) {
      setCanWatchNext(true);
    } else {
      setCanWatchNext(false);
    }
  };

  // Update video progress via API every second
  const updateVideoProgress = async (currentPlayTime, totalWatched) => {
    console.log("Watched times", totalWatched)
    if (isUpdatingProgress || !currentSubVideoData._id) return;
    
    setIsUpdatingProgress(true);
    
    try {
      // Calculate percentage watched
      const percentage = duration > 0 ? Math.min((totalWatched / duration) * 100, 100) : 0;
      
      // Determine watch status based on progress
      let watchStatus = currentSubVideoData.watch_status || 0;
      if (percentage >= 90) {
        watchStatus = 1; // Completed
      } else if (percentage >= 50) {
        watchStatus = 2; // Partially watched
      }
      console.log("Updating video progress:", totalWatched)
      const payload = {
        student_id: user?._id,
        skill_id: videoData.skill_id,
        video_id: currentSubVideoData._id,
        watched_seconds: Math.floor(totalWatched),
        current_position: Math.floor(currentPlayTime),
        duration_seconds: Math.floor(duration),
        percentage_watched: percentage,
        watch_status: watchStatus
      };

      await dispatch(skill_development_update_video_progress_data(payload));
      
      // Update local state
      const updatedVideos = [...subtitleVideos];
      updatedVideos[currentVideoIndex] = {
        ...updatedVideos[currentVideoIndex],
        ...payload
      };
      setSubtitleVideos(updatedVideos);
      setCurrentSubVideoData(updatedVideos[currentVideoIndex]);
      
      // Update completion status
      setIsVideoCompleted(watchStatus === 1);
      
    } catch (error) {
      console.error("Error updating video progress:", error);
    } finally {
      setIsUpdatingProgress(false);
    }
  };

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const getYouTubeVideoId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };


  useEffect(() => {
  console.log("videoUrl changed to:", videoUrl);
}, [videoUrl]);

useEffect(() => {
  console.log("Current video index:", currentVideoIndex);
}, [currentVideoIndex]);


  const playerOpts = {
    height: '600',
    width: '100%',
    playerVars: {
      autoplay: 0,
      controls: 1,
      disablekb: 1,
      fs: 0,
      rel: 0,
      modestbranding: 1,
      iv_load_policy: 3,
      cc_load_policy: 0,
      showinfo: 0,
      origin: window.location.origin,
      enablejsapi: 1,
      start: Math.floor(lastSavedTime),
      end: 999999,
      playsinline: 1,
    },
  };

  useEffect(() => {
    const videoKey = isYoutube ? getYouTubeVideoId(videoUrl) : videoUrl;
    // const savedProgress = localStorage.getItem(`video_progress_${videoKey}`);
    // if (savedProgress) {
    //   const progress = JSON.parse(savedProgress);
    //   setLastSavedTime(progress.lastPlayedTime || 0);
    //   setTotalWatchedTime(progress.totalWatchedTime || 0);
    //   setMaxWatchedTime(progress.maxWatchedTime || 0);
    // }
  }, [videoUrl, isYoutube]);

  // Start tracking playback time every second
  const startPlaybackTracking = () => {
    clearInterval(playbackTimerRef.current);
    
    playbackTimerRef.current = setInterval(() => {
      try {
        const current = isYoutube ? player?.getCurrentTime() : videoRef.current?.currentTime;
        const videoDuration = isYoutube ? player?.getDuration() : videoRef.current?.duration;
        
        if (current !== undefined && current >= 0) {
          setCurrentTime(current);
          
          // Update duration if it's available and different
          if (videoDuration > 0 && videoDuration !== duration) {
            setDuration(videoDuration);
          }
          
          // Update max watched time while playing
          if (isPlaying) {
            setMaxWatchedTime(prev => Math.max(prev, current));
            setTotalWatchedTime(prev => prev + 1); // Add 1 second for each interval
          }
        }
      } catch (error) {
        console.error('Playback tracking error:', error);
      }
    }, 1000);
  };

  // Start API progress update timer (every second while playing)
const startProgressUpdateTimer = () => {
  console.log("⏱️ Timer Started");
  clearInterval(progressUpdateTimerRef.current);

  let counter = 0;

  progressUpdateTimerRef.current = setInterval(() => {
    const playing = isPlayingRef.current;
    const buffering = isBuffering;

    const current = isYoutube ? player?.getCurrentTime() : videoRef.current?.currentTime;

    console.log("Tick:", current, "playing:", playing);

    if (playing && !buffering && current !== undefined && current >= 0) {
      counter++;

      if (counter % 5 === 0) {
        console.log("🔥 API HIT at", current);
        updateVideoProgress(current, totalWatchedTimeRef.current);
        saveProgress(current, totalWatchedTimeRef.current, maxWatchedTime);
      }
    }
  }, 1000);
};





  // Clear all tracking intervals
  const clearAllTracking = () => {
    if (playbackTimerRef.current) {
      clearInterval(playbackTimerRef.current);
      playbackTimerRef.current = null;
    }
    if (progressUpdateTimerRef.current) {
      clearInterval(progressUpdateTimerRef.current);
      progressUpdateTimerRef.current = null;
    }
  };

  // Save progress to localStorage
  const saveProgress = (currentTime, totalWatched, maxWatched) => {
    const videoKey = isYoutube ? getYouTubeVideoId(videoUrl) : videoUrl;
    const progressData = {
      videoUrl: videoUrl,
      videoTitle: currentSubVideoData.subtitleTitle,
      lastPlayedTime: currentTime,
      totalWatchedTime: totalWatched,
      maxWatchedTime: maxWatched,
      timestamp: new Date().toISOString(),
      duration: duration
    };
    // localStorage.setItem(`video_progress_${videoKey}`, JSON.stringify(progressData));
  };

  // Update video watch status via API
  const updateVideoWatchStatus = async () => {
    if (isUpdatingStatus) return; // Prevent multiple API calls
    
    setIsUpdatingStatus(true);
    
    try {
      const payload = {
        student_id: user?.id,
        skill_id: videoData.skill_id,
        video_id: currentSubVideoData._id
      };

      const response = await dispatch(skill_development_update_video_watch_status_data(payload));
      
      // Update the local state to reflect the change
      const updatedVideos = [...subtitleVideos];
      updatedVideos[currentVideoIndex] = {
        ...updatedVideos[currentVideoIndex],
        watch_status: 1
      };
      setSubtitleVideos(updatedVideos);
      setIsVideoCompleted(true);
      
      // Check if next video can be watched
      if (currentVideoIndex + 1 < subtitleVideos.length) {
        checkWatchPermission(updatedVideos, currentVideoIndex + 1);
      }
      
      return response;
    } catch (error) {
      console.error("Error updating video watch status:", error);
      throw error;
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  // YouTube player events
  const onReady = (event) => {
    const playerInstance = event.target;
    setPlayer(playerInstance);
    initializePlayer(playerInstance);
  };

  const onStateChange = (event) => {
    handlePlayerStateChange(event.data);
  };

  // HTML5 video events
  const handleVideoPlay = () => {
    handlePlayerStateChange(1);
  };

  const handleVideoPause = () => {
    handlePlayerStateChange(2);
  };

  const handleVideoEnded = () => {
    handlePlayerStateChange(0);
    
    // Trigger completion actions when video ends
    if (!alertTriggeredRef.current) {
      alertTriggeredRef.current = true;
      showVideoEndedAlert();
    }
  };

  const handleVideoTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      if (videoRef.current.duration) {
        setDuration(videoRef.current.duration);
      }
    }
  };

  // Show alert when video ends and update status
  const showVideoEndedAlert = async () => {
    try {
      
      // Final progress update
      const finalProgress = Math.max(totalWatchedTime, duration);
      await updateVideoProgress(duration, finalProgress);
      
      // Update watch status
      await updateVideoWatchStatus();
      
      console.log('Video completed:', {
        title: currentSubVideoData.subtitleTitle,
        duration: duration,
        totalWatchedTime: finalProgress,
        completionTime: new Date().toISOString()
      });
      
    } catch (error) {
      console.error("Error in video completion process:", error);
      alert("Video completed, but there was an error updating the status. Please try again.");
    }
  };

  useEffect(() => {
  isPlayingRef.current = isPlaying;
}, [isPlaying]);

useEffect(() => {
  totalWatchedTimeRef.current = totalWatchedTime;
}, [totalWatchedTime]);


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


  const handlePlayerStateChange = (state) => {
    setIsPlaying(state === 1);
    setIsBuffering(state === 3);
    
    if (state === 1) { // Playing
      alertTriggeredRef.current = false;
      startPlaybackTracking();
      startProgressUpdateTimer(); // Start API progress updates
    } 
    else if (state === 2) { // Paused
      clearAllTracking();
      // Save progress on pause
      const current = isYoutube ? player?.getCurrentTime() : videoRef.current?.currentTime;
      console.log("Paused at", current, "total watched time", totalWatchedTime);
      if (current !== undefined && current >= 0) {
        updateVideoProgress(current, totalWatchedTime);
        saveProgress(current, totalWatchedTime, maxWatchedTime);
      }
    } 
    else if (state === 0) { // Ended
      clearAllTracking();
      setMaxWatchedTime(duration);
      const finalWatchedTime = Math.max(totalWatchedTime, duration);
      setTotalWatchedTime(finalWatchedTime);
      
      // Final save when video ends
      saveProgress(duration, finalWatchedTime, duration);
    }
  };



 
  const initializePlayer = (playerInstance = null) => {
    const initialize = (attempt = 1) => {
      const videoDuration = isYoutube ? playerInstance?.getDuration() : videoRef.current?.duration;
      const currentPos = isYoutube ? playerInstance?.getCurrentTime() : videoRef.current?.currentTime;
      
      if (videoDuration > 0) {
        setDuration(videoDuration);
        setPlayerReady(true);
        
        if (currentPos >= 0) {
          setCurrentTime(currentPos);
        }
        
        // Seek to the saved time or the last watched position
        console.log("last saved time", lastSavedTime, "current sub video data", currentSubVideoData);
        const seekTime = Math.max(lastSavedTime, currentSubVideoData.watched_seconds || 0);
        console.log("seek time", seekTime, "video duration", videoDuration);
        const finalSeekTime = seekTime > 0 ? Math.min(seekTime, videoDuration - 1) : 0;
        
        if (isYoutube) {
          if (playerInstance) {
            playerInstance.seekTo(finalSeekTime, true);
            playerInstance.pauseVideo();
          }
        } else {
          if (videoRef.current) {
            videoRef.current.currentTime = finalSeekTime;
            videoRef.current.pause();
          }
        }
        
        setCurrentTime(finalSeekTime);
        setMaxWatchedTime(Math.max(maxWatchedTime, finalSeekTime));
      } else if (attempt < 5) {
        setTimeout(() => initialize(attempt + 1), 1000);
      } else {
        setPlayerReady(true);
      }
    };
    
    initialize();
  };

  // Player control functions
  const handlePlayPause = () => {
    if (!canWatchNext) {
      alert("Please complete the previous video before watching this one.");
      return;
    }
    
    if (isYoutube) {
      if (!player || !playerReady) return;
      const currentState = player.getPlayerState();
      if (currentState === 1) player.pauseVideo();
      else player.playVideo();
    } else {
      if (!videoRef.current) return;
      if (videoRef.current.paused) videoRef.current.play();
      else videoRef.current.pause();
    }
  };

  const handleBackward = (seconds = 10) => {
    const newTime = Math.max(0, currentTime - seconds);
    seekTo(newTime);
  };

  const handleForward = (seconds = 10) => {
    if (!canWatchNext) return;
    const maxAllowed = Math.max(maxWatchedTime, currentTime);
    const newTime = Math.min(maxAllowed, currentTime + seconds);
    
    if (newTime > maxWatchedTime) return;
    
    seekTo(newTime);
  };

  const seekTo = (time) => {
    if (!canWatchNext) return;
    
    if (isYoutube) {
      if (!player || !playerReady) return;
      player.seekTo(time, true);
    } else {
      if (!videoRef.current) return;
      videoRef.current.currentTime = time;
    }
    setCurrentTime(time);
  };

  const handleProgressBarClick = (event) => {
    if (!duration || !canWatchNext) return;
    
    try {
      const rect = event.currentTarget.getBoundingClientRect();
      const clickX = event.clientX - rect.left;
      const clickPercentage = clickX / rect.width;
      const clickTime = clickPercentage * duration;
      
      if (clickTime > maxWatchedTime) return;
      
      seekTo(clickTime);
    } catch (error) {
      console.error('Error seeking via progress bar:', error);
    }
  };

  const handleFullscreen = () => {
    if (!canWatchNext) return;
    
    const element = isYoutube 
      ? document.querySelector('iframe') 
      : videoRef.current;
    
    if (!element) return;
    
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
  };

  // Handle next video
  const handleNextVideo = () => {
    console.log(currentVideoIndex, subtitleVideos.length);
    if (currentVideoIndex + 1 < subtitleVideos.length) {
      const nextIndex = currentVideoIndex + 1;
      setCurrentVideoIndex(nextIndex);
      loadVideoByIndex(subtitleVideos, nextIndex);
      checkWatchPermission(subtitleVideos, nextIndex);
    } else {
      // All videos completed, navigate back
      alert("Congratulations! You have completed all videos in this course.");
      navigate(-1);
    }
  };

  // Handle previous video - MODIFIED TO ALWAYS ALLOW GOING BACK
  const handlePreviousVideo = () => {
    if (currentVideoIndex > 0) {
      const prevIndex = currentVideoIndex - 1;
      setCurrentVideoIndex(prevIndex);
      loadVideoByIndex(subtitleVideos, prevIndex);
      // Don't check watch permission here to always allow going back
    }
  };

  // Utility functions
  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds) || seconds < 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgress = () => {
    if (!duration || duration <= 0) return 0;
    return Math.min((currentTime / duration) * 100, 100);
  };

  const getWatchedProgress = () => {
    if (!duration || duration <= 0) return 0;
    return Math.min((maxWatchedTime / duration) * 100, 100);
  };

  // Render video status badge
  const renderStatusBadge = (status) => {
    switch(status) {
      case 1:
        return <span className="badge bg-success">Completed</span>;
      case 2:
        return <span className="badge bg-warning">In Progress</span>;
      default:
        return <span className="badge bg-secondary">Not Started</span>;
    }
  };

  // Clean up on unmount or video change
  useEffect(() => {
    return () => {
      clearAllTracking();
      
      // Final save and progress update
      const current = isYoutube ? player?.getCurrentTime() : videoRef.current?.currentTime;
      if (current !== undefined && current >= 0 && currentSubVideoData._id) {
        saveProgress(current, totalWatchedTime, maxWatchedTime);
        updateVideoProgress(current, totalWatchedTime);
      }
    };
  }, []);

  // Handle page reload/navigation
  useEffect(() => {
    const handleBeforeUnload = () => {
      const current = isYoutube ? player?.getCurrentTime() : videoRef.current?.currentTime;
      if (current !== undefined && current >= 0 && currentSubVideoData._id) {
        // Save progress synchronously before page unload
        saveProgress(current, totalWatchedTime, maxWatchedTime);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [player, isYoutube, currentSubVideoData._id, totalWatchedTime, maxWatchedTime]);

  useEffect(() => {
    if (!videoData && !initialSubVideoData) {
      navigate('/skills/self_learn');
    }
  }, []);

  if (!videoUrl) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">
          ❌ Invalid video URL provided
        </div>
      </div>
    );
  }

  // Show access denied message if user can't watch current video
  if (!canWatchNext && currentVideoIndex > 0) {
    return (
      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
              <div className="mb-3 d-flex justify-content-between">
                <h6 className="fw-semibold small">
                  📹 Video: {currentSubVideoData.subtitleTitle}
                </h6>
                <button
                  onClick={() => navigate(-1)}
                  className="text-decoration-none small fw-semibold btn btn-link p-0"
                  style={{ color: "#070759" }}
                >
                  <FaArrowLeft className="me-1" />
                  Back
                </button>
              </div>
              
              <div className="alert alert-warning text-center">
                <h4>🔒 Access Restricted</h4>
                <p>Please complete the previous video before accessing this content.</p>
                <Button
                  onClick={handlePreviousVideo}
                  className="btn btn-primary"
                >
                  Go to Previous Video
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }


  
console.log(currentSubVideoData.subtitleTitle, "currentSubVideoData.subtitleTitle")


  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
            <div className="mb-3 d-flex justify-content-between align-items-center">
              <div>
                <h6 className="fw-semibold small">
                  📹 <span data-translate data-original="Video">Video</span> {currentVideoIndex + 1} of {subtitleVideos.length}:<span data-translate data-original={currentSubVideoData.subtitleTitle_original}>{currentSubVideoData.subtitleTitle}</span> 
                </h6>
                <small className="text-muted">
                 <span data-translate data-original="Course">Course</span> :<span data-translate data-original={videoData.title_original}>{videoData.title}</span>  
                  {isUpdatingProgress && <span className="text-info ms-2">⏳ Syncing progress...</span>}
                </small>
              </div>
              <button
                onClick={() => navigate(-1)}
                className="text-decoration-none small fw-semibold btn btn-link p-0"
                style={{ color: "#070759" }}
                >
                <FaArrowLeft className="me-1" />
               <span data-translate data-original="Back">Back</span> 
              </button>
            </div>

            {/* Video Progress Indicator */}
            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <small className="text-muted"><span data-translate data-original="Course Progress">Course Progress</span></small>
                <small className="text-muted">
                  {subtitleVideos.filter(v => v.watch_status === 1).length} / {subtitleVideos.length} <span data-translate data-original="completed">completed</span>
                </small>
              </div>
              <div className="progress" style={{ height: '4px' }}>
                <div 
                  className="progress-bar bg-success" 
                  style={{ 
                    width: `${(subtitleVideos.filter(v => v.watch_status === 1).length / subtitleVideos.length) * 100}%` 
                  }}
                ></div>
              </div>
            </div>

            <div
              className="position-relative rounded-4 overflow-hidden shadow"
              style={{ backgroundColor: "#000" }}
            >
              {isYoutube ? (
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <YouTube
                    videoId={getYouTubeVideoId(videoUrl)}
                    opts={playerOpts}
                    onReady={onReady}
                    onStateChange={onStateChange}
                    onError={console.error}
                    style={{ width: '100%' }}
                  />
                </div>
              ) : (
                <video
                  key={currentVideoIndex}
                  ref={videoRef}
                  src={videoUrl}
                  style={{ width: '100%', height: '600px' }}
                  controls={false}
                  onPlay={handleVideoPlay}
                  onPause={handleVideoPause}
                  onEnded={handleVideoEnded}
                  onTimeUpdate={handleVideoTimeUpdate}
                  onLoadedMetadata={() => {
                    setPlayerReady(true);
                    initializePlayer();
                  }}
                />
              )}
              
              {/* Custom controls overlay */}
              <div 
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{ 
                  zIndex: canWatchNext ? 1 : 0,
                  pointerEvents: 'none',
                  background: 'linear-gradient(transparent 70%, rgba(0,0,0,0.8) 100%)'
                }}
              >
                <div 
                  className="position-absolute bottom-0 start-0 end-0"
                  style={{ 
                    padding: '15px',
                    pointerEvents: 'auto'
                  }}
                >
                  <div className="mb-3">
                    <div 
                      className="progress" 
                      style={{ 
                        height: '8px', 
                        backgroundColor: 'rgba(255,255,255,0.3)',
                        cursor: canWatchNext ? 'pointer' : 'not-allowed'
                      }}
                      onClick={canWatchNext ? handleProgressBarClick : undefined}
                    >
                      <div 
                        className="progress-bar bg-success"
                        style={{ 
                          width: `${getProgress()}%`,
                          transition: 'width 0.3s ease',
                          position: 'absolute',
                          left: 0
                        }}
                      ></div>
                      <div 
                        className="position-absolute bg-warning"
                        style={{ 
                          left: `${getProgress()}%`,
                          width: '3px',
                          height: '16%',
                          top: 10,
                          boxShadow: '0 0 4px rgba(255,193,7,0.8)',
                          transition: 'left 0.5s ease'
                        }}
                      ></div>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center text-white">
                    <div className="d-flex align-items-center">
                      <button 
                        className="btn btn-link text-white p-2 me-2"
                        onClick={() => handleBackward(30)}
                        title="Go back 30 seconds"
                        style={{ 
                          backgroundColor: 'rgba(0,0,0,0.7)',
                          borderRadius: '50%',
                          width: '40px',
                          height: '40px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1px solid rgba(255,255,255,0.3)'
                        }}
                      >
                        <FaBackward size={14} />
                      </button>

                      <button 
                        className="btn btn-link text-white p-2 me-2"
                        onClick={() => handleBackward(10)}
                        title="Go back 10 seconds"
                        style={{ 
                          backgroundColor: 'rgba(0,0,0,0.7)',
                          borderRadius: '50%',
                          width: '35px',
                          height: '35px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1px solid rgba(255,255,255,0.2)'
                        }}
                      >
                        <FaStepBackward size={12} />
                      </button>
                      
                      <button 
                        className="btn btn-link text-white p-2 me-3"
                        onClick={handlePlayPause}
                        disabled={!playerReady}
                        style={{ 
                          backgroundColor: isBuffering ? 'rgba(255,193,7,0.8)' : (isPlaying ? 'rgba(220,53,69,0.8)' : 'rgba(40,167,69,0.8)'),
                          borderRadius: '50%',
                          width: '50px',
                          height: '50px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '2px solid rgba(255,255,255,0.4)',
                          transition: 'all 0.3s ease',
                          opacity: canWatchNext ? 1 : 0.5
                        }}
                      >
                        {isBuffering ? (
                          <div className="spinner-border spinner-border-sm" role="status" style={{width: '18px', height: '18px'}}>
                            <span className="visually-hidden">Loading...</span>
                          </div>
                        ) : (
                          isPlaying ? <FaPause size={18} /> : <FaPlay size={18} />
                        )}
                      </button>

                      <button 
                        className="btn btn-link text-white p-2 me-2"
                        onClick={() => handleForward(10)}
                        disabled={!playerReady || currentTime + 10 > maxWatchedTime || !canWatchNext}
                        title={currentTime + 10 > maxWatchedTime ? "Can't skip ahead of watched content" : "Skip forward 10 seconds"}
                        style={{ 
                          backgroundColor: (currentTime + 10 > maxWatchedTime || !canWatchNext) ? 'rgba(100,100,100,0.5)' : 'rgba(0,0,0,0.7)',
                          borderRadius: '50%',
                          width: '35px',
                          height: '35px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1px solid rgba(255,255,255,0.2)',
                          opacity: (currentTime + 10 > maxWatchedTime || !canWatchNext) ? 0.5 : 1
                        }}
                      >
                        <FaStepForward size={12} />
                      </button>
                      
                      <div className="ms-3 small fw-bold">
                        <div className="d-flex flex-column">
                          <div>
                            <span style={{ color: '#ffc107', fontSize: '16px', fontWeight: 'bold' }}>
                              {formatTime(currentTime)}
                            </span>
                            <span style={{ color: '#fff', fontSize: '14px' }}>
                              {' '}/{' '}{formatTime(duration)}
                            </span>
                            {isBuffering && <span style={{ color: '#ffc107', fontSize: '12px', marginLeft: '5px' }}>⏳</span>}
                          </div>
                          <div style={{ fontSize: '12px', color: '#17a2b8', marginTop: '2px' }}>
                            <span>⏱️ Played: </span>
                            <span style={{ fontWeight: 'bold', color: '#20c997' }}>
                              {formatTime(totalWatchedTime)}
                            </span>
                            <span style={{ color: '#6c757d' }}> / {formatTime(duration)}</span>
                            {currentSubVideoData.percentage_watched > 0 && (
                              <span style={{ color: '#ffc107', marginLeft: '5px' }}>
                                ({Math.round(currentSubVideoData.percentage_watched)}%)
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex align-items-center">
                      <button 
                        className="btn btn-link text-white p-2"
                        onClick={handleFullscreen}
                        disabled={!playerReady || !canWatchNext}
                        title="Enter fullscreen"
                        style={{ 
                          backgroundColor: 'rgba(0,0,0,0.7)',
                          borderRadius: '50%',
                          width: '40px',
                          height: '40px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1px solid rgba(255,255,255,0.3)',
                          transition: 'all 0.2s ease',
                          opacity: canWatchNext ? 1 : 0.5
                        }}
                      >
                        <FaExpand size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Video List */}
          

            <div className="d-flex justify-content-between align-items-center mt-4">
              {/* <div>
                {currentVideoIndex > 0 && (
                  <Button
                    onClick={handlePreviousVideo}
                    variant="outline-secondary"
                    style={{
                      padding: "12px 20px",
                      borderRadius: "6px",
                      fontSize: "16px",
                      fontWeight: "600"
                    }}
                  >
                    ← Previous Video
                  </Button>
                )}
              </div> */}
              
              {/* <div>
                {currentVideoIndex + 1 < subtitleVideos.length ? (
                  <Button
                    onClick={handleNextVideo}
                    disabled={currentSubVideoData.watch_status !== 1}
                    style={{
                      padding: "12px 20px",
                      width: "140px",
                      backgroundColor: currentSubVideoData.watch_status === 1 ? "#06103B" : "#6c757d",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      fontSize: "16px",
                      fontWeight: "600",
                      cursor: currentSubVideoData.watch_status === 1 ? "pointer" : "not-allowed",
                      boxShadow: "0 2px 8px rgba(6, 16, 59, 0.3)"
                    }}
                    title={currentSubVideoData.watch_status !== 1 ? "Complete this video to proceed" : "Go to next video"}
                  >
                    {isUpdatingStatus ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Updating...
                      </>
                    ) : (
                      "Next Video →"
                    )}
                  </Button>
                ) : (
                  <Button
                    onClick={() => {
                      const current = isYoutube ? player?.getCurrentTime() : videoRef.current?.currentTime;
                      if (current !== undefined && current >= 0) {
                        saveProgress(current, totalWatchedTime, maxWatchedTime);
                        updateVideoProgress(current, totalWatchedTime);
                      }
                      alert("Congratulations! You have completed all videos in this course.");
                      navigate(-1);
                    }}
                    style={{
                      padding: "12px 20px",
                      width: "140px",
                      backgroundColor: "#28a745",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      fontSize: "16px",
                      fontWeight: "600",
                      cursor: "pointer",
                      boxShadow: "0 2px 8px rgba(40, 167, 69, 0.3)"
                    }}
                  >
                    Complete Course ✓
                  </Button>
                )}
              </div> */}
            </div>

            {/* Course completion status */}
            {/* {subtitleVideos.filter(v => v.watch_status === 1).length === subtitleVideos.length && (
              <div className="alert alert-success mt-4 text-center">
                <h5>🎉 Congratulations!</h5>
                <p className="mb-0">You have successfully completed the entire course: <strong>{videoData.title}</strong></p>
              </div>
            )} */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skilldevelop_Video_Screen;