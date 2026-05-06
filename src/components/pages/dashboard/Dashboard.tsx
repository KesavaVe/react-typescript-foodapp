
import "./Dashboard.scss";
import { useContext } from "react";
import Category from "../foodcategory/Category";
import ProductView from "../product/ProductView";
import { globalcontext } from "./Layout";
import type { FoodData, FoodTypes } from "../../../types/types";
const Dashboard = () => {
const context = useContext(globalcontext);
if (!context) return null;

const {
  data,
  toggle,
  setToggle,
  setTitle,
  product,
  setProduct,     
  setCategory,
  setDirectView
} = context;


  const renderSection = (data :FoodTypes) =>
     (
    
    <div className="section">
      <h2>{data.title} <span><button
      onClick={() => {
        setToggle(true);
        setTitle(data.title);
        renderSlected(data.title);
        setProduct(null);
        setDirectView(false);
      }}
    >
      →
    </button></span></h2>
      <div  className="card-container">
        {data.items.map((item:FoodData) => (
          <div onClick={() => {
          setProduct(item.id);
           setToggle(true);
          setTitle(data.title); 
          setDirectView(true);
        }} 
       className="card"  key={item.id}>
            <img src={item.img} alt={item.name}/>
            <h4>{item.name}</h4>
           
          </div>
        ))}
      </div>
    </div>
  );


  const renderSlected = (title:any) =>{
    const findTitle = data.find((items) => items.title == title);
    if(findTitle){
     setCategory(findTitle);
    }
   
  }


  return (
   
      <div>
   
      {!toggle ? (
         <div className="dashboard">
            {data.map((section) => renderSection(section))}
      </div>
      ) : 
      
           product ? ( 
           <h2>
          <ProductView />
          </h2>
          )
           :
           (
           <>
           <Category
            />
           </>
           )  
           
    }
      </div>
  );
};

export default Dashboard;