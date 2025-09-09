from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from flask_sock import Sock
import os
import json
from datetime import datetime
import whisper
import tempfile
from pydub import AudioSegment
import queue

app = Flask(__name__)
CORS(app)
sock = Sock(app)

# Configure upload folder
UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

# Initialize Whisper model (use 'tiny' for faster real-time processing)
WHISPER_MODEL = whisper.load_model("tiny")

# Queue for managing transcription tasks
transcription_queue = queue.Queue()

# User data storage
USERS_FILE = os.path.join(UPLOAD_FOLDER, 'users.json')

# Load users from file
def load_users():
    if os.path.exists(USERS_FILE):
        with open(USERS_FILE, 'r') as f:
            return json.load(f)
    return []

# Save users to file
def save_users(users):
    with open(USERS_FILE, 'w') as f:
        json.dump(users, f)

# Register endpoint
@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400

    users = load_users()
    if any(user['email'] == email for user in users):
        return jsonify({"error": "User already exists"}), 400

    new_user = {
        "id": len(users) + 1,
        "email": email,
        "password": password,  # In a real app, hash the password!
        "date": datetime.now().isoformat()
    }
    users.append(new_user)
    save_users(users)

    return jsonify({"message": "User registered successfully", "user": new_user})

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400

    users = load_users()
    user = next((user for user in users if user['email'] == email and user['password'] == password), None)

    if not user:
        return jsonify({"error": "Invalid email or password"}), 401

    # Return user data without the password for security
    user_data = {
        "id": user["id"],
        "email": user["email"],
        "date": user["date"]
    }

    return jsonify({"message": "Login successful", "user": user_data})

# Process audio chunks for real-time transcription
def process_audio_chunk(audio_data):
    try:
        # Create a temporary file to store the WebM audio
        with tempfile.NamedTemporaryFile(suffix='.webm', delete=False) as temp_webm:
            temp_webm.write(audio_data)
            temp_webm_path = temp_webm.name

        # Convert WebM to WAV using pydub
        audio = AudioSegment.from_file(temp_webm_path)
        
        # Export as WAV
        with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as temp_wav:
            audio.export(temp_wav.name, format='wav')
            
            # Load the audio file using whisper
            result = WHISPER_MODEL.transcribe(temp_wav.name)
            
            # Clean up temporary files
            os.unlink(temp_webm_path)
            os.unlink(temp_wav.name)
            
            return result["text"]
    except Exception as e:
        print(f"Error processing audio chunk: {str(e)}")
        return ""

# WebSocket endpoint for real-time transcription
@sock.route('/transcribe')
def transcribe(ws):
    print("New WebSocket connection established")
    
    while True:
        try:
            # Receive audio data from WebSocket
            audio_data = ws.receive()
            
            # Process the audio data
            transcript = process_audio_chunk(audio_data)
            
            # Send back the transcription if there's any text
            if transcript.strip():
                ws.send(json.dumps({
                    "text": transcript
                }))
                
        except Exception as e:
            print(f"WebSocket error: {str(e)}")
            break

# Upload endpoint for video files
@app.route('/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    try:
        # Generate session ID
        session_id = len(os.listdir(UPLOAD_FOLDER)) // 2 + 1
        video_filename = f"session_{session_id}.webm"
        json_filename = f"session_{session_id}.json"

        # Save video file
        video_path = os.path.join(UPLOAD_FOLDER, video_filename)
        file.save(video_path)

        # Transcribe the full video
        result = WHISPER_MODEL.transcribe(video_path)
        transcript = result["text"]

        # Save transcript and metadata
        transcript_data = {
            "id": session_id,
            "title": f"Session {session_id}",
            "date": datetime.now().isoformat(),
            "transcript": transcript,
            "videoFilename": video_filename
        }
        
        json_path = os.path.join(UPLOAD_FOLDER, json_filename)
        with open(json_path, 'w') as f:
            json.dump(transcript_data, f)

        return jsonify({
            "message": "File uploaded and transcribed successfully",
            "sessionId": session_id,
            "transcript": transcript
        })

    except Exception as e:
        return jsonify({"error": f"Processing failed: {str(e)}"}), 500

# Fetch all sessions
@app.route('/sessions', methods=['GET'])
def get_sessions():
    try:
        sessions = []
        if not os.path.exists(UPLOAD_FOLDER):
            print(f"Upload folder not found: {UPLOAD_FOLDER}")
            return jsonify([])
            
        for filename in os.listdir(UPLOAD_FOLDER):
            if filename.endswith('.json'):
                file_path = os.path.join(UPLOAD_FOLDER, filename)
                try:
                    with open(file_path, 'r') as f:
                        session_data = json.load(f)
                        # Verify video file exists
                        video_path = os.path.join(UPLOAD_FOLDER, session_data.get('videoFilename', ''))
                        if os.path.exists(video_path):
                            sessions.append(session_data)
                        else:
                            print(f"Video file missing for session: {filename}")
                except Exception as e:
                    print(f"Error reading session file {filename}: {str(e)}")
                    continue
                    
        sorted_sessions = sorted(sessions, key=lambda x: x['date'], reverse=True)
        print(f"Returning {len(sorted_sessions)} sessions")
        return jsonify(sorted_sessions)
    except Exception as e:
        print(f"Error in get_sessions: {str(e)}")
        return jsonify({"error": f"Failed to fetch sessions: {str(e)}"}), 500

# Serve uploaded files
@app.route('/uploads/<filename>', methods=['GET'])
def serve_file(filename):
    try:
        if not os.path.exists(os.path.join(UPLOAD_FOLDER, filename)):
            print(f"File not found: {filename}")
            return jsonify({"error": "File not found"}), 404
        return send_from_directory(UPLOAD_FOLDER, filename)
    except Exception as e:
        print(f"Error serving file {filename}: {str(e)}")
        return jsonify({"error": f"Failed to serve file: {str(e)}"}), 500

# Fetch a specific session by ID
@app.route('/session/<int:session_id>', methods=['GET'])
def get_session(session_id):
    try:
        json_filename = f"session_{session_id}.json"
        json_path = os.path.join(UPLOAD_FOLDER, json_filename)
        
        if not os.path.exists(json_path):
            return jsonify({"error": "Session not found"}), 404

        with open(json_path, 'r') as f:
            session_data = json.load(f)
        return jsonify(session_data)
    except Exception as e:
        return jsonify({"error": f"Failed to fetch session: {str(e)}"}), 500

if __name__ == '__main__':
    app.run(debug=True)