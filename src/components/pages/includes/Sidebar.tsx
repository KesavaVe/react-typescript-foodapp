import React from "react";
import "./Sidebar.scss";
import type { SidebarTypes } from "../../../types/types";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = ({ isOpen }: SidebarTypes) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "🏠" },
    { name: "Food Items", path: "/fooditems", icon: "🍔" },
    { name: "Week Menu", path: "/weekmenu", icon: "📅" },
    { name: "Orders", path: "/orders", icon: "🛒" },
    { name: "Reports", path: "/reports", icon: "📊" },
    { name: "Settings", path: "/settings", icon: "⚙" },
  ];

  return (
    <div className={`sidebar ${isOpen ? "open" : ""}`}>
      <h3 className="title">Menu</h3>

      <ul>
        {menuItems.map((item) => (
          <li
            key={item.path}
            onClick={() => navigate(item.path)}
            className={location.pathname === item.path ? "active" : ""}
          >
            {item.icon} {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;