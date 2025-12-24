import React, { useRef, useEffect, useState } from "react";

export default function VoiceVisualizer({ isRecording, onAudioRecorded }) {
  const canvasRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const [audioContext, setAudioContext] = useState(null);
  const [analyser, setAnalyser] = useState(null);
  const [animationId, setAnimationId] = useState(null);

  useEffect(() => {
    if (!isRecording) {
      stopVisualizer();
      return;
    }

    const startVisualizer = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const source = ctx.createMediaStreamSource(stream);
        const analyserNode = ctx.createAnalyser();
        analyserNode.fftSize = 128;
        analyserNode.smoothingTimeConstant = 0.8;

        source.connect(analyserNode);

        setAudioContext(ctx);
        setAnalyser(analyserNode);

        // Start recording
        chunksRef.current = [];
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            chunksRef.current.push(event.data);
          }
        };

        mediaRecorder.onstop = () => {
          const audioBlob = new Blob(chunksRef.current, { type: 'audio/wav' });
          const audioFile = new File([audioBlob], `recording-${Date.now()}.wav`, { type: 'audio/wav' });
          
          // Send audio file to parent
          if (onAudioRecorded) {
            onAudioRecorded(audioFile);
          }
          
          // Stop all tracks
          stream.getTracks().forEach(track => track.stop());
        };

        mediaRecorder.start();

        const canvas = canvasRef.current;
        const canvasCtx = canvas.getContext("2d");
        const bufferLength = analyserNode.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        canvas.width = canvas.offsetWidth * window.devicePixelRatio;
        canvas.height = canvas.offsetHeight * window.devicePixelRatio;
        canvasCtx.scale(window.devicePixelRatio, window.devicePixelRatio);

        const draw = () => {
          analyserNode.getByteFrequencyData(dataArray);

          const width = canvas.offsetWidth;
          const height = canvas.offsetHeight;
          
          canvasCtx.clearRect(0, 0, width, height);

          // Simple black background
          canvasCtx.fillStyle = '#000000';
          canvasCtx.fillRect(0, 0, width, height);

          // Draw multiple wave layers
          const centerY = height / 2;
          const barCount = 50;
          const barWidth = width / barCount;

          // Main wave
          canvasCtx.beginPath();
          canvasCtx.moveTo(0, centerY);

          for (let i = 0; i < barCount; i++) {
            const dataIndex = Math.floor((i / barCount) * bufferLength);
            const amplitude = (dataArray[dataIndex] / 255) * (height * 0.4);
            const x = (i / barCount) * width;
            const y = centerY + Math.sin(x * 0.02 + Date.now() * 0.005) * amplitude;
            
            if (i === 0) {
              canvasCtx.moveTo(x, y);
            } else {
              canvasCtx.lineTo(x, y);
            }
          }

          // Simple white wave
          canvasCtx.strokeStyle = '#ffffff';
          canvasCtx.lineWidth = 2;
          canvasCtx.lineCap = 'round';
          canvasCtx.stroke();

          // Draw simple white bars
          for (let i = 0; i < barCount; i++) {
            const dataIndex = Math.floor((i / barCount) * bufferLength);
            const barHeight = (dataArray[dataIndex] / 255) * (height * 0.6);
            const x = i * barWidth;
            
            canvasCtx.fillStyle = '#ffffff';
            canvasCtx.fillRect(x, centerY - barHeight/2, barWidth * 0.6, barHeight);
          }

          // Simple white pulsing circle
          const avgAmplitude = dataArray.reduce((sum, val) => sum + val, 0) / bufferLength;
          const pulseRadius = 3 + (avgAmplitude / 255) * 8;
          
          canvasCtx.beginPath();
          canvasCtx.fillStyle = '#ffffff';
          canvasCtx.arc(width/2, centerY, pulseRadius, 0, Math.PI * 2);
          canvasCtx.fill();

          const id = requestAnimationFrame(draw);
          setAnimationId(id);
        };

        draw();
      } catch (error) {
        console.error('Error accessing microphone:', error);
      }
    };

    startVisualizer();

    return () => stopVisualizer();
  }, [isRecording]);

  const stopVisualizer = () => {
    if (animationId) {
      cancelAnimationFrame(animationId);
      setAnimationId(null);
    }
    if (audioContext) {
      audioContext.close();
      setAudioContext(null);
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setAnalyser(null);
  };

  return (
    <div className="position-relative">
      <canvas
        ref={canvasRef}
        className="w-100 rounded-3"
        style={{
          height: '50px',
          background: '#000000',
          border: '1px solid #333333',
        }}
      />
      
      {/* Recording indicator */}
      <div className="position-absolute top-0 end-0 me-2 mt-1">
        <div 
          className="rounded-circle bg-white"
          style={{
            width: '8px',
            height: '8px',
            animation: 'pulse 1.5s infinite',
          }}
        />
      </div>
      
      {/* Microphone icon overlay */}
      <div className="position-absolute top-50 start-50 translate-middle text-white opacity-25">
        <i className="fas fa-microphone" style={{ fontSize: '16px' }}></i>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
          100% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}