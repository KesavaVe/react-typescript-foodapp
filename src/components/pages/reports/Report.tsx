import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import "./Report.scss";
import Topbar from "../includes/Topbar";
import Sidebar from "../includes/Sidebar";
import { useSidebar } from "../includes/SidebarContext";

interface MonthTypes{
    month : string,
    orders : number,
}



const monthlyData:MonthTypes[] = [
  { month: "Jan", orders: 120 },
  { month: "Feb", orders: 150 },
  { month: "Mar", orders: 180 },
  { month: "Apr", orders: 90 },
  { month: "May", orders: 200 },
];
interface Item{
    name : string,
    delivered : number
}
interface MonthItem {
  month: string;
  items: Item[];
}

const itemData: MonthItem[] = [
  {
    month: "Jan",
    items: [
      { name: "Idli", delivered: 40 },
      { name: "Dosa", delivered: 80 },
    ],
  },
];

const Report = () => {
  const {isOpen, toggleSidebar} = useSidebar();
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);

  return (
    <>
     <Topbar toggleSidebar={() => toggleSidebar()}/>
    <Sidebar isOpen={isOpen}/>
     <div className={`main-content ${isOpen ? "sidebar-open" : ""}`}>
    <div className="report-page">
      <h1>📊 Monthly Orders Report</h1>

      {/* Chart */}
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="orders"
              stroke="#ff4d4f"
              strokeWidth={3}
              dot={{
                onClick: (e: any) => {
                  setSelectedMonth(e.payload.month);
                },
                cursor: "pointer",
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Selected Month Data */}
      {selectedMonth && (
        <div className="details">
          <h2>📦 {selectedMonth} Delivered Items</h2>

          <div className="item-list">
            {itemData.map((item: any, i: number) => (
              <div className="item-card" key={i}>
                <h3>{item.name}</h3>
                <p>Delivered: {item.delivered}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
    </div>
    </>
  );
};

export default Report;