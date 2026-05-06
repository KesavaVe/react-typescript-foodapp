import React, { useContext } from "react";
import "./Category.scss";
import { globalcontext } from "../dashboard/Layout";

interface CategoryTypes {
    category : any,
    setToggle : (value:boolean) => void,
    setProduct :(value:number) => void,
}

const Category = () => {
  const context = useContext(globalcontext);
  if(!context) return
  const {category, setToggle, setProduct} = context
  if(!category) return
  return (
    <div className="category">
      <h2 className="category-title">{category.title} <span><button onClick={() => {setToggle(false)}}>{"<-"}</button></span></h2>

      <div className="card-grid">
        {category.items.map((item: any) => (
          <div className="card" key={item.id} onClick={() => setProduct(item.id)} >
            <img src={item.img} alt={item.name} className="card-img" />

            <div className="card-body">
              <h3>{item.name}</h3>
              <p className="desc">{item.description}</p>

              <p className="ingredients">
                <strong>Ingredients:</strong> {item.integrates}
              </p>

              <div className="card-footer">
                <span className="price">₹{item.price}</span>
                <button className="btn">Add</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;