import React, { useContext } from 'react'
import { globalcontext } from '../dashboard/Layout';

const ProductView = () => {

  const context = useContext(globalcontext);
  if (!context) return null;
  const {title, selectedProduct, setProduct, directView, setToggle} = context
  return (
   <div className="category">
      <h2 className="category-title">{title} <span>{directView ? (<button onClick={() => {setToggle(false)}}>{"<-"}</button>) :(<button onClick={() => setProduct(null)}>{"<-"}</button>)}</span></h2>

      <div className="card-grid">
       
          <div className="card" key={selectedProduct.id}  >
            <img src={selectedProduct.img} alt={selectedProduct.name} className="card-img" />

            <div className="card-body">
              <h3>{selectedProduct.name}</h3>
              <p className="desc">{selectedProduct.description}</p>

              <p className="ingredients">
                <strong>Ingredients:</strong> {selectedProduct.integrates}
              </p>

              <div className="card-footer">
                <span className="price">₹{selectedProduct.price}</span>
                <button className="btn">Add</button>
              </div>
            </div>
          </div>
   
      </div>
    </div>
  )
}

export default ProductView