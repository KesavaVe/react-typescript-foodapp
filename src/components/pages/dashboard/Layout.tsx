import React, { createContext, useEffect, useState } from "react";
import Topbar from "../includes/Topbar";
import Sidebar from "../includes/Sidebar";
import Dashboard from "./Dashboard";

interface FoodData{
    id: number;
    name: string;
    price: number;
    description: string,
    integrates : string,
    img: string;
}

interface FoodTypes{

  title : string,
  items : FoodData[],
  id ?: number,

}
type GlobalContextType = {
  data: FoodTypes[];
  setData: React.Dispatch<React.SetStateAction<FoodTypes[]>>;
  toggle: boolean;
  setToggle: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  setTitle: React.Dispatch<React.SetStateAction<string>>;
  product: number | null;
  setProduct: React.Dispatch<React.SetStateAction<number | null>>;
  category: FoodTypes | null;
  setCategory: React.Dispatch<React.SetStateAction<FoodTypes | null>>;
  directView: boolean;
  setDirectView: React.Dispatch<React.SetStateAction<boolean>>;
  selectedProduct : any,
};
const fooddata = [
  {
    title: "Breakfast",
    items: [
      { id: 1, name: "Idli", price: 40, img: "https://source.unsplash.com/200x200/?idli", description: "Soft steamed rice cakes", integrates: "Rice, Urad dal" },
      { id: 2, name: "Dosa", price: 50, img: "https://source.unsplash.com/200x200/?dosa", description: "Crispy fermented crepe", integrates: "Rice, Urad dal" },
      { id: 3, name: "Upma", price: 35, img: "https://source.unsplash.com/200x200/?upma", description: "Savory semolina dish", integrates: "Rava, Vegetables" },
      { id: 4, name: "Pongal", price: 45, img: "https://source.unsplash.com/200x200/?pongal", description: "Rice & lentil porridge", integrates: "Rice, Moong dal" },
    ],
  },
  {
    title: "Lunch",
    items: [
      { id: 101, name: "Veg Meals", price: 120, img: "https://source.unsplash.com/200x200/?veg-meal", description: "Complete veg thali", integrates: "Rice, Curry, Dal" },
      { id: 102, name: "Chicken Biryani", price: 180, img: "https://source.unsplash.com/200x200/?biryani", description: "Spicy rice with chicken", integrates: "Rice, Chicken, Spices" },
      { id: 103, name: "Fried Rice", price: 130, img: "https://source.unsplash.com/200x200/?fried-rice", description: "Stir-fried rice dish", integrates: "Rice, Veggies, Sauce" },
      { id: 104, name: "Paneer Curry", price: 150, img: "https://source.unsplash.com/200x200/?paneer", description: "Paneer in rich gravy", integrates: "Paneer, Spices" },
    ],
  },
  {
    title: "Dinner",
    items: [
      { id: 201, name: "Chapati", price: 60, img: "https://source.unsplash.com/200x200/?chapati", description: "Whole wheat flatbread", integrates: "Wheat flour" },
      { id: 202, name: "Pizza", price: 200, img: "https://source.unsplash.com/200x200/?pizza", description: "Cheesy baked pizza", integrates: "Flour, Cheese" },
      { id: 203, name: "Burger", price: 150, img: "https://source.unsplash.com/200x200/?burger", description: "Veg/Chicken burger", integrates: "Bun, Patty" },
      { id: 204, name: "Noodles", price: 120, img: "https://source.unsplash.com/200x200/?noodles", description: "Stir-fried noodles", integrates: "Noodles, Sauce" },
    ],
  },
];

export const globalcontext = createContext<GlobalContextType | null>(null);
const Layout = () => {
    const [isOpen, setIsOpen] = useState(true);
    const [data, setData] = useState<FoodTypes[]>(fooddata);
    const [toggle, setToggle] = useState<boolean>(false);
    const [title, setTitle] = useState<string>("");
    const [product, setProduct] = useState<number | null>(null);
    const [category, setCategory] = useState<FoodTypes | null>(null);
    const [directView, setDirectView] = useState<boolean>(false);
    const selectedProduct = data
  .flatMap(section => section.items)
  .find(item => item.id === product);
    const store = {
      data,
      setData,
      toggle,
      setToggle,
      title,
      setTitle,
      product,
      setProduct,
      category,
      setCategory,
      directView,
      setDirectView,
      selectedProduct,

    }
    useEffect(() => {
    setData(data);
    },[])
    
   
  return (
    <>
      <Topbar toggleSidebar={() => setIsOpen(!isOpen)} />
      <Sidebar isOpen={isOpen} />

      <div className={`main-content ${isOpen ? "sidebar-open" : ""}`}>
        <globalcontext.Provider value={store}>
        <Dashboard/>
        </globalcontext.Provider>
      </div> 
    </>
  );
};

export default Layout;