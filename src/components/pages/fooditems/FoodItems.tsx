import React, { useState } from "react";
import "./FoodItems.scss";
import Sidebar from "../includes/Sidebar";
import Topbar from "../includes/Topbar";
import { useSidebar } from "../includes/SidebarContext";
import ProductView from "../product/ProductView";
import FoodItemView from "./FoodItemView";

const foodData = [
  { id: 1, name: "Idli", category: "Breakfast", price: 40, img: "https://source.unsplash.com/200x200/?idli" },
  { id: 2, name: "Dosa", category: "Breakfast", price: 50, img: "https://source.unsplash.com/200x200/?dosa" },
  { id: 3, name: "Veg Meals", category: "Lunch", price: 120, img: "https://source.unsplash.com/200x200/?veg-meal" },
  { id: 4, name: "Biryani", category: "Lunch", price: 180, img: "https://source.unsplash.com/200x200/?biryani" },
  { id: 5, name: "Chapati", category: "Dinner", price: 60, img: "https://source.unsplash.com/200x200/?chapati" },
  { id: 6, name: "Pizza", category: "Dinner", price: 200, img: "https://source.unsplash.com/200x200/?pizza" },
];

const FoodItems = () => {
  const { isOpen, toggleSidebar } = useSidebar();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [product, setProduct] = useState<number| null>();

  const filteredItems = foodData.filter((item) => {
  const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
  const matchFilter = filter === "All" || item.category === filter;
    return matchSearch && matchFilter;
  });

   const selectedProduct = foodData
.find(item => item.id === product);

  return (
    <>
    <Topbar toggleSidebar={() => toggleSidebar()}/>
    <Sidebar isOpen={isOpen}/>
    <div className={`main-content ${isOpen ? "sidebar-open" : ""}`}>
    <div className="food-page">
      <h1 className="title">🍔 Food Items</h1>
      { !product ? (<>      
      <input
        type="text"
        placeholder="Search food..."
        className="search-bar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🍽 Filters */}
      <div className="filters">
        {["All", "Breakfast", "Lunch", "Dinner"].map((cat) => (
          <button
            key={cat}
            className={filter === cat ? "active" : ""}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 🧾 Cards */}
      <div className="grid">
        {filteredItems.map((item) => (
          <div className="card" key={item.id} onClick={() => setProduct(item.id)} >
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.category}</p>
            <span>₹{item.price}</span>
          </div>
        ))}
      </div></>) : (
        <>  
          <FoodItemView
          title={"FoodItems"} 
          setProduct={setProduct}
          selectedProduct={selectedProduct}
          />

         
          </>)
          }

      {/* 🔍 Search */}

    </div>
    </div>
    </>
  );
};

export default FoodItems;