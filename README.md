# Vox AI - Speaking Skills Enhancement Platform

![Vox AI Logo](frontend/public/logo.png)

Vox AI is a web-based platform designed to help users improve their speaking skills through AI-powered feedback and analysis. Users can record practice sessions, receive instant feedback, and track their progress over time.

## Features

- **Speech Recording**: Record your speaking practice sessions directly in the browser
- **Real-time Analysis**: Get instant feedback on your speech patterns, clarity, and pacing
- **Progress Tracking**: Monitor your improvement over time with detailed session history
- **User Authentication**: Secure user accounts to keep your practice sessions private
- **Interactive Interface**: User-friendly design with real-time visual feedback
- **Session Management**: Review and analyze past practice sessions

## Technology Stack

### Frontend
- React.js
- CSS3 for styling
- Framer Motion for animations
- React Router for navigation

### Backend
- Flask (Python)
- OpenAI Whisper for speech-to-text
- WebSocket for real-time communication
- JWT for authentication

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Python (3.8 or higher)
- Git

### Installation

1. Clone the repository
```bash
git clone https://github.com/Akash-9070/Vox-AI.git
cd Vox-AI
```

2. Set up the backend
```bash
cd backend
python -m venv venv
# On Windows
venv\Scripts\activate
# On macOS/Linux
source venv/bin/activate
pip install -r requirements.txt
```

3. Set up the frontend
```bash
cd frontend
npm install
```

4. Create environment variables
Create a `.env` file in the backend directory with:
```
FLASK_APP=app.py
FLASK_ENV=development
SECRET_KEY=your_secret_key
```

### Running the Application

1. Start the backend server
```bash
cd backend
flask run
```

2. Start the frontend development server
```bash
cd frontend
npm start
```

3. Open your browser and navigate to `http://localhost:3000`

## Usage

1. **Create an Account**: Sign up with your email and password
2. **Start Practice**: Click on "Practice" to begin a new speaking session
3. **Record**: Click the record button and start speaking
4. **Review**: Get instant feedback on your speech
5. **Track Progress**: Visit the Progress page to see your improvement over time

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

- Project Creator: [Akash jangid](https://github.com/Akash-9070)
- Email: [2022epb1230@iitrpr.ac.in](mailto:your.email@example.com)

## Acknowledgments

- OpenAI Whisper for speech recognition
- React.js community for excellent documentation
- Flask community for the robust backend framework
