::: mermaid
graph TD;
Root[Project Root] --> Frontend
Root --> Backend
Frontend --> Src[src/]
Src --> Components[components/]
Src --> Assets[assets/]
Src --> Styles[styles/]
Components --> AppJS[App.js]
Components --> HomeJS[Home.js]
Components --> PracticeJS[Practice.js]
Components --> ProgressJS[Progress.js]
Components --> SessionJS[SessionDetails.js]
Components --> ProfileJS[ProfileButton.js]
Components --> AuthJS[AuthComponents.js]
Backend --> AppPY[app.py]
Backend --> ReqTXT[requirements.txt]
Backend --> Uploads[uploads/]
style Root fill:#f9f9f9
style Frontend fill:#e3f2fd
style Backend fill:#e8f5e9
style Components fill:#e1f5fe
:::
   
::: mermaid
flowchart TD;
subgraph UserFlow[User Interaction Layer]
UI[User Interface]
Auth[Authentication]
Record[Recording Interface]
Results[Results View]
end
subgraph FrontendFlow[Frontend Processing]
React[React Application]
WebSocket[WebSocket Client]
State[State Management]
end
subgraph BackendFlow[Backend Processing]
Flask[Flask Server]
WhisperAI[Whisper AI Service]
FileSystem[File System]
end

:::