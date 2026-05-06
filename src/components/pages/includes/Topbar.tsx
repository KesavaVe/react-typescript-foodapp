import React, { useState } from "react";
import "./Topbar.scss";
import type { TopbarTypes } from "../../../types/types";
import { useNavigate } from "react-router-dom";

const Topbar = ({ toggleSidebar }: TopbarTypes) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleToggle = () => {
    setOpen(!open);
  };

  const handleNavigate = (path: string) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <div className="topbar">
      <div className="left">
        <button className="menu-btn" onClick={toggleSidebar}>
          ☰
        </button>
        <h2 className="logo" onClick={() => handleNavigate("/dashboard")}>FoodApp</h2>
      </div>

      <div className="right">
        <input type="text" placeholder="Search..." />

        <div className="profile" onClick={handleToggle}>
          <img src="https://i.pravatar.cc/40" alt="user" />
          <span>Kesava</span>

          {open && (
            <div className="dropdown">
              <div onClick={() => handleNavigate("/profile")}>👤 Profile</div>
              <div onClick={() => handleNavigate("/dashboard")}>🏠 Home</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Topbar;