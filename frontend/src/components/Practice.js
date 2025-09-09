import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Practice = () => {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [recording, setRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [recordedChunks, setRecordedChunks] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [websocket, setWebsocket] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError('Your browser does not support camera access');
      return;
    }
  
    return () => {
      cleanupResources();
    };
  }, []);

  const cleanupResources = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        track.stop();
      });
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    if (websocket) {
      websocket.close();
    }
  };

  const startRecording = async () => {
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      
      setCameraError('');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });
      
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        try {
          await videoRef.current.play();
        } catch (playError) {
          console.error('Error playing video:', playError);
          throw playError;
        }
      }

      // Initialize WebSocket connection
      const ws = new WebSocket('ws://localhost:5000/transcribe');
      setWebsocket(ws);

      ws.onopen = () => {
        console.log('WebSocket connection established');
      };

      ws.onmessage = (event) => {
        const transcriptionResult = JSON.parse(event.data);
        setCurrentTranscript(prev => prev + ' ' + transcriptionResult.text.trim());
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        setCameraError('Error with transcription service');
      };

      // Create and configure MediaRecorder with proper MIME type
      const options = { mimeType: 'video/webm;codecs=vp8,opus' };
      const recorder = new MediaRecorder(stream, options);
      
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          setRecordedChunks((prev) => [...prev, e.data]);
          
          // Send audio data for transcription
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(e.data);
          }
        }
      };

      recorder.start(1000); // Record in 1-second chunks
      setRecording(true);
      setMediaRecorder(recorder);
      setCurrentTranscript(''); // Clear previous transcript
      
    } catch (error) {
      console.error('Recording error:', error);
      handleRecordingError(error);
    }
  };

  const handleRecordingError = (error) => {
    if (error.name === 'NotAllowedError') {
      setCameraError('Camera access was denied. Please allow camera access and try again.');
    } else if (error.name === 'NotFoundError') {
      setCameraError('No camera found. Please connect a camera and try again.');
    } else if (error.name === 'NotReadableError' || error.name === 'AbortError') {
      cleanupResources();
      setCameraError('Camera is in use by another application. Please close other apps and refresh the page.');
    } else {
      setCameraError(`Error accessing camera: ${error.message}`);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      setRecording(false);
    }
  };

  const saveRecording = () => {
    if (recordedChunks.length === 0) return;
    
    const blob = new Blob(recordedChunks, { type: 'video/webm' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'recording.webm';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const analyzeRecording = async () => {
    if (recordedChunks.length === 0) return;
    
    setIsAnalyzing(true);
    const blob = new Blob(recordedChunks, { type: 'video/webm' });
    const formData = new FormData();
    formData.append('file', blob, 'recording.webm');

    try {
      const response = await fetch('http://localhost:5000/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to upload recording');
      }

      const data = await response.json();
      navigate('/progress');
    } catch (error) {
      console.error('Error analyzing recording:', error);
      setCameraError('Failed to analyze recording. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="practice-container">
      <h1 className="practice-title">Practice Your Speaking Skills</h1>
      
      {cameraError && (
        <div className="error-message" style={{ color: 'red', margin: '10px 0' }}>
          {cameraError}
        </div>
      )}
      
      <div className="practice-content">
        <div className="video-section">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline
            muted 
            className="video-preview"
            style={{ transform: 'scaleX(-1)' }}
          ></video>
          <div className="button-group">
            {!recording ? (
              <button 
                onClick={startRecording} 
                className="start-button"
                disabled={isAnalyzing}
              >
                Start Recording
              </button>
            ) : (
              <button 
                onClick={stopRecording} 
                className="stop-button"
              >
                Stop Recording
              </button>
            )}

            {recordedChunks.length > 0 && !recording && (
              <>
                <button 
                  onClick={saveRecording} 
                  className="save-button"
                  disabled={isAnalyzing}
                >
                  Save Recording
                </button>
                <button 
                  onClick={analyzeRecording} 
                  disabled={isAnalyzing} 
                  className="analyze-button"
                >
                  {isAnalyzing ? 'Analyzing...' : 'Analyze Recording'}
                </button>
              </>
            )}
          </div>
        </div>

        <div className="transcript-section">
          <h2>Real-time Transcript</h2>
          <div className="transcript-content">
            {recording || currentTranscript ? (
              currentTranscript || 'Listening...'
            ) : (
              'Start recording to see real-time transcription...'
            )}
          </div>
        </div>
      </div>

      {isAnalyzing && (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Analyzing recording...</p>
        </div>
      )}
    </div>
  );
};

export default Practice;