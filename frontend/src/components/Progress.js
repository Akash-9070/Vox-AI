import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Progress = () => {
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/sessions');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Fetched sessions:', data); // Debug log
        setSessions(data);
      } catch (error) {
        console.error('Error fetching sessions:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, []);

  // Function to format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Sample insights data (replace with actual data later)
  const speechInsights = {
    clarity: {
      title: "Speech Clarity",
      score: "85%",
      description: "Clear pronunciation with good articulation"
    },
    pace: {
      title: "Speaking Pace",
      score: "72 WPM",
      description: "Good pace, consider slight adjustments for emphasis"
    },
    fluency: {
      title: "Fluency",
      score: "90%",
      description: "Excellent flow with minimal hesitations"
    },
    vocabulary: {
      title: "Vocabulary Usage",
      score: "Advanced",
      description: "Diverse word choice with good context"
    }
  };

  return (
    <div className="progress">
      <div className="header">
        <h1>Your Practice Sessions</h1>
        <button onClick={() => navigate('/practice')} className="back-button">
          Back to Recorder
        </button>
      </div>

      {loading && <div>Loading sessions...</div>}
      {error && <div className="error-message">Error: {error}</div>}

      <div className="content">
        <div className="sessions-list">
          {sessions.length > 0 ? (
            sessions.map((session) => (
              <div
                key={session.id}
                className={`session-card ${selectedSession?.id === session.id ? 'selected' : ''}`}
                onClick={() => setSelectedSession(session)}
              >
                <div className="session-header">
                  <h3>{session.title || `Session ${session.id}`}</h3>
                  <span className="session-date">
                    {formatDate(session.date)}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p className="no-sessions">
              {loading ? 'Loading...' : 'No practice sessions found.'}
            </p>
          )}
        </div>

        {selectedSession && (
          <div className="session-details">
            <h2>{selectedSession.title || `Session ${selectedSession.id}`}</h2>
            <div className="video-container">
              <video 
                controls 
                src={`http://localhost:5000/uploads/${selectedSession.videoFilename}`}
                className="session-video"
              />
            </div>
            
            <div className="insights-grid">
              {Object.entries(speechInsights).map(([key, insight]) => (
                <div key={key} className="insight-card">
                  <h3>{insight.title}</h3>
                  <div className="insight-score">{insight.score}</div>
                  <p>{insight.description}</p>
                </div>
              ))}
            </div>

            <div className="transcript-container">
              <h3>Transcript</h3>
              <p>{selectedSession.transcript}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Progress;