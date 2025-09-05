import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { CartContext } from '../contexts/cartContext';
import { useContext } from 'react';
const ProductCard = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
`;
const ProductPrice = styled.p`
font-size: 1.4rem;
font-weight: bold;
color: #28a745;
`;
const Products = ({ id, cat, title, price, image, description}) => {
    const cartContext = useContext(CartContext);
    const { addProduct } = cartContext;
    return (<ProductCard className="row p-3 align-items-center mt-3 border-md-none">
        <a href={`products/${id}`} style={{ textDecoration: "none", color: "black" }}><h5 className="product-title mb-2">{title}</h5></a>
        <div className="col-md-4 d-flex justify-content-center align-items-center mt-3" style={{width: '400px',height
    :'250px'}}>
            <img src={image} className="product-img" alt="Product"></img>
        </div>
        <div className="col-md-5">
            
                <h6>Features:</h6>
                <p>{description}</p>
            
        </div>
        <div className="col-md-3 text-center">
            {cat === "jewelery" ? <ProductPrice>Price: ₹{(parseFloat(price)*parseFloat("85.58")*100).toLocaleString("en-IN")}</ProductPrice> : <ProductPrice>Price: ₹{(parseFloat(price)*parseFloat("85.58")).toLocaleString("en-IN")}</ProductPrice>}
            <button className="btn btn-warning mb-2 w-100" disabled>Stock Level: 4</button>
            <button className="btn btn-primary mb-2 w-100" onClick={() => addProduct({ id, title, price })}>Add to Cart</button>
            <a href={`products/${id}`} className="btn btn-outline-secondary w-100">View Product</a>
        </div>
    </ProductCard>
    )
};
export default Products;