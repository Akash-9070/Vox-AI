import React, { useState } from "react";
import { User, Settings, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProfileButton = ({ user }) => {
  const [isOpen, setIsOpen] = useState(false); // State to manage dropdown visibility
  const navigate = useNavigate();

  // Toggle dropdown visibility
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // Handle logout functionality
  const handleLogout = () => {
    localStorage.removeItem("user"); // Remove user data from localStorage
    navigate("/login"); // Redirect to login page
  };

  // Handle profile navigation
  const handleProfile = () => {
    navigate("/profile"); // Redirect to profile page (you need to create this route)
  };

  // Handle settings navigation
  const handleSettings = () => {
    navigate("/settings"); // Redirect to settings page (you need to create this route)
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
          {/* User Info */}
          {user && (
            <div className="dropdown-item user-info">
              <div className="user-email">{user.email}</div>
              <div className="user-role">User</div> {/* Add role if applicable */}
            </div>
          )}

          {/* Divider */}
          <div className="dropdown-divider" />

          {/* Profile Option */}
          <div className="dropdown-item" onClick={handleProfile}>
            <User className="h-4 w-4" />
            <span>Profile</span>
          </div>

          {/* Settings Option */}
          <div className="dropdown-item" onClick={handleSettings}>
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

export default ProfileButton;