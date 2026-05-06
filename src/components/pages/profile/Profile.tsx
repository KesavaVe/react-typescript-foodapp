import React from "react";
import "./Profile.scss";
import Topbar from "../includes/Topbar";
import Sidebar from "../includes/Sidebar";
import { useSidebar } from "../includes/SidebarContext";

const Profile = () => {
    const {isOpen, toggleSidebar} = useSidebar();
    
  return (
    <>
    <Topbar toggleSidebar={() => toggleSidebar()}/>
    <Sidebar isOpen={isOpen}/>
     <div className={`main-content ${isOpen ? "sidebar-open" : ""}`}>
    <div className="profile-page">
      <h2 className="title">My Profile</h2>

      <div className="profile-container">
        {/* Profile Card */}
        <div className="card profile-card">
          <img src="https://i.pravatar.cc/100" alt="user" />
          <h3>Kesava Kumar</h3>
          <p>Frontend Developer</p>
        </div>

        {/* Details Card */}
        <div className="card details-card">
          <div className="form-group">
            <label>Name</label>
            <input type="text" value="Kesava Kumar" />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" value="kesava@gmail.com" />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input type="text" value="9876543210" />
          </div>

          <button className="btn save">Save Changes</button>
        </div>
      </div>
    </div>
    </div></>
  );
};

export default Profile;