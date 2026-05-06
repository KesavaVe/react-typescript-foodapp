import React from "react";
import "./Weekmenu.scss";
import Layout from "../dashboard/Layout";
import { useSidebar } from "../includes/SidebarContext";
import Topbar from "../includes/Topbar";
import Sidebar from "../includes/Sidebar";

const weekData = [
  {
    day: "Monday",
    meals: [
      { name: "Idli", img: "https://source.unsplash.com/200x200/?idli", price: 40 },
      { name: "Veg Meals", img: "https://source.unsplash.com/200x200/?veg-meal", price: 120 },
      { name: "Chapati", img: "https://source.unsplash.com/200x200/?chapati", price: 60 },
    ],
  },
  {
    day: "Tuesday",
    meals: [
      { name: "Dosa", img: "https://source.unsplash.com/200x200/?dosa", price: 50 },
      { name: "Fried Rice", img: "https://source.unsplash.com/200x200/?fried-rice", price: 130 },
      { name: "Noodles", img: "https://source.unsplash.com/200x200/?noodles", price: 120 },
    ],
  },
  {
    day: "Wednesday",
    meals: [
      { name: "Upma", img: "https://source.unsplash.com/200x200/?upma", price: 35 },
      { name: "Paneer Curry", img: "https://source.unsplash.com/200x200/?paneer", price: 150 },
      { name: "Pizza", img: "https://source.unsplash.com/200x200/?pizza", price: 200 },
    ],
  },
  {
    day: "Thursday",
    meals: [
      { name: "Pongal", img: "https://source.unsplash.com/200x200/?pongal", price: 45 },
      { name: "Chicken Biryani", img: "https://source.unsplash.com/200x200/?biryani", price: 180 },
      { name: "Burger", img: "https://source.unsplash.com/200x200/?burger", price: 150 },
    ],
  },
  {
    day: "Friday",
    meals: [
      { name: "Poori", img: "https://source.unsplash.com/200x200/?poori", price: 50 },
      { name: "Meals", img: "https://source.unsplash.com/200x200/?indian-thali", price: 130 },
      { name: "Roll", img: "https://source.unsplash.com/200x200/?roll", price: 90 },
    ],
  },
  {
    day: "Saturday",
    meals: [
      { name: "Masala Dosa", img: "https://source.unsplash.com/200x200/?masala-dosa", price: 70 },
      { name: "Biryani", img: "https://source.unsplash.com/200x200/?biryani", price: 200 },
      { name: "Pasta", img: "https://source.unsplash.com/200x200/?pasta", price: 150 },
    ],
  },
  {
    day: "Sunday",
    meals: [
      { name: "Vada", img: "https://source.unsplash.com/200x200/?vada", price: 40 },
      { name: "Special Meals", img: "https://source.unsplash.com/200x200/?south-indian-meal", price: 180 },
      { name: "Ice Cream", img: "https://source.unsplash.com/200x200/?ice-cream", price: 80 },
    ],
  },
];

const Weekmenu = () => {
      const { isOpen, toggleSidebar } = useSidebar();
  return (
    <>
    <Topbar toggleSidebar={() => toggleSidebar()} />
      <Sidebar isOpen={isOpen} />
    <div className={`main-content ${isOpen ? "sidebar-open" : ""}`}>
    <div className="weekmenu">
      <h1 className="title">🍽 Weekly Menu</h1>

      <div className="week-grid">
        {weekData.map((dayData, index) => (
          <div className="day-card" key={index}>
            <h2 className="day-title">{dayData.day}</h2>

            <div className="meal-list">
              {dayData.meals.map((meal, i) => (
                <div className="meal-card" key={i}>
                  <img src={meal.img} alt={meal.name} />
                  <div>
                    <h4>{meal.name}</h4>
                    <p>₹{meal.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
    </>
  );
};

export default Weekmenu;