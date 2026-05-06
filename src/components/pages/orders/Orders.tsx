import React, { useState } from "react";
import "./Orders.scss";
import Topbar from "../includes/Topbar";
import Sidebar from "../includes/Sidebar";
import { useSidebar } from "../includes/SidebarContext";

const ordersData = [
  {
    id: "ORD001",
    date: "2026-05-01",
    status: "Delivered",
    total: 220,
    items: [
      { name: "Idli", qty: 2, price: 40 },
      { name: "Dosa", qty: 2, price: 50 },
    ],
  },
  {
    id: "ORD002",
    date: "2026-05-02",
    status: "Pending",
    total: 180,
    items: [
      { name: "Chicken Biryani", qty: 1, price: 180 },
    ],
  },
  {
    id: "ORD003",
    date: "2026-05-03",
    status: "Cancelled",
    total: 150,
    items: [
      { name: "Burger", qty: 1, price: 150 },
    ],
  },
];

const Orders = () => {
      const { isOpen, toggleSidebar } = useSidebar();

       const [search, setSearch] = useState("");
       const [filter, setFilter] = useState("All");
       const [product, setProduct] = useState<number| null>();
     
       const filteredItems = ordersData.filter((item) => {
    //    const matchSearch = item.status.toLowerCase().includes(search.toLowerCase());
       const matchFilter = filter === "All" || item.status === filter;
         return matchFilter;
       });
    //       const selectedProduct = ordersData
    //    .find(item => item.id === product);
  return (
    <>
     <Topbar toggleSidebar={() => toggleSidebar()}/>
    <Sidebar isOpen={isOpen}/>
      <div className={`main-content ${isOpen ? "sidebar-open" : ""}`}>
    <div className="orders-page">
      <h1 className="title">📦 My Orders</h1>
      {/* 🍽 Filters */}
      <div className="filters">
        {["All", "Pending", "Delivered", "Cancelled"].map((cat) => (
          <button
            key={cat}
            className={filter === cat ? "active" : ""}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="orders-list">
        {filteredItems.map((order) => (
          <div className="order-card" key={order.id}>
            
            {/* Header */}
            <div className="order-header">
              <div>
                <h3>{order.id}</h3>
                <p>{order.date}</p>
              </div>

              <span className={`status ${order.status.toLowerCase()}`}>
                {order.status}
              </span>
            </div>

            {/* Items */}
            <div className="order-items">
              {order.items.map((item, i) => (
                <div className="item" key={i}>
                  <span>{item.name}</span>
                  <span>x{item.qty}</span>
                  <span>₹{item.price}</span>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="order-footer">
              <h4>Total: ₹{order.total}</h4>
              <button className="view-btn">View Details</button>
            </div>

          </div>
        ))}
      </div>
    </div>
    </div>
    </>
  );
};

export default Orders;