import React, { useState } from "react";
import "./Settings.scss";
import Topbar from "../includes/Topbar";
import Sidebar from "../includes/Sidebar";
import { useSidebar } from "../includes/SidebarContext";

const Settings = () => {
  const { isOpen, toggleSidebar } = useSidebar();
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (

    <>
    <Topbar toggleSidebar={() => toggleSidebar()}/>
    <Sidebar isOpen={isOpen}/>
     <div className={`main-content ${isOpen ? "sidebar-open" : ""}`}>
     <div className="settings-page">
      <h1 className="title">⚙️ Settings</h1>

      <div className="settings-container">

        {/* Profile Section */}
        <div className="card">
          <h2>Profile</h2>
          <div className="profile">
            <img
              src="https://source.unsplash.com/100x100/?person"
              alt="profile"
            />
            <div>
              <h3>Kesava Kumar</h3>
              <p>kesava@email.com</p>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="card">
          <h2>Preferences</h2>

          <div className="setting-item">
            <span>🌙 Dark Mode</span>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
          </div>

          <div className="setting-item">
            <span>🔔 Notifications</span>
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="card">
          <h2>Account</h2>

          <button className="btn">Change Password</button>
          <button className="btn logout">Logout</button>
        </div>

      </div>
    </div>
    </div></>
   
  );
};

export default Settings;