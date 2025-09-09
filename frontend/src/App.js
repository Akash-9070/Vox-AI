import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import { User, Settings, LogOut } from "lucide-react"; // Added icons for dropdown
import Home from "./components/Home";
import Practice from "./components/Practice";
import Progress from "./components/Progress";
import SessionDetails from "./components/SessionDetails";
import { Login, SignUp } from "./components/AuthComponents";
import "./App.css";

// Updated ProfileButton with dropdown functionality
const ProfileButton = () => {
  const [isOpen, setIsOpen] = useState(false); // State to manage dropdown visibility

  // Toggle dropdown visibility
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // Handle logout functionality
  const handleLogout = () => {
    localStorage.removeItem("user"); // Remove user data from localStorage
    window.location.href = "/login"; // Redirect to login page
  };

  return (
    <div className="profile-button-container">
      {/* Profile Button */}
      <button className="profile-button" onClick={toggleDropdown}>
        <User className="h-5 w-5" />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="profile-dropdown">
          {/* Profile Option */}
          <div className="dropdown-item">
            <User className="h-4 w-4" />
            <span>Profile</span>
          </div>

          {/* Settings Option */}
          <div className="dropdown-item">
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </div>

          {/* Logout Option */}
          <div className="dropdown-item" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </div>
        </div>
      )}
    </div>
  );
};

// Layout remains unchanged
const Layout = ({ children, showNav }) => {
  return (
    <div className="app-container">
      {showNav && (
        <nav className="navbar">
          <div className="nav-brand">
            <span className="website-name">VoxAI</span>
          </div>
          <div className="nav-group">
            <div className="nav-links">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/practice" className="nav-link">Practice</Link>
              <Link to="/progress" className="nav-link">Progress</Link>
            </div>
            <ProfileButton />
          </div>
        </nav>
      )}
      <main className={showNav ? "main-content" : ""}>
        {children}
      </main>
    </div>
  );
};

// App component remains unchanged
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={
          <Layout showNav={false}>
            <Login />
          </Layout>
        } />
        <Route path="/signup" element={
          <Layout showNav={false}>
            <SignUp />
          </Layout>
        } />
        <Route path="/" element={
          <Layout showNav={true}>
            <Home />
          </Layout>
        } />
        <Route path="/practice" element={
          <Layout showNav={true}>
            <Practice />
          </Layout>
        } />
        <Route path="/progress" element={
          <Layout showNav={true}>
            <Progress />
          </Layout>
        } />
        <Route path="/session/:sessionId" element={
          <Layout showNav={true}>
            <SessionDetails />
          </Layout>
        } />
      </Routes>
    </Router>
  );
};

export default App;