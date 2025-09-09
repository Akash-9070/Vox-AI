import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const SessionDetails = () => {
  const { sessionId } = useParams();
  const [session, setSession] = useState(null);

  // Fetch session details
  useEffect(() => {
    const fetchSession = async () => {
      try {
        const response = await fetch(`http://localhost:5000/session/${sessionId}`);
        const data = await response.json();
        setSession(data);
      } catch (error) {
        console.error('Error fetching session details:', error);
      }
    };

    fetchSession();
  }, [sessionId]);

  if (!session) {
    return <div>Loading...</div>;
  }

  return (
    <div className="session-details">
      <h1>{session.title}</h1>
      <div className="content">
        <video controls src={`http://localhost:5000/${session.videoPath}`} className="video" />
        <div className="transcript">
          <h2>Transcript</h2>
          <p>{session.transcript}</p>
        </div>
      </div>
    </div>
  );
};

export default SessionDetails;