import React from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../contexts/cartContext';
import { useContext } from 'react';
import { ProductCard, ProductPrice } from './Products';

export const Products = ({ id, catId, price, title, image, description, features }) => {
    const cartContext = useContext(CartContext);
    const { addProduct } = cartContext;
    return (<ProductCard className="row p-3 align-items-center mt-3 border-md-none">
        <Link to={`products/${catId}/${id}`} style={{ textDecoration: "none", color: "black" }}><h5 className="product-title mb-2">{title}</h5></Link>
        <div className="col-md-4 text-center mt-3">
            <img src={image} className="img-fluid product-img" alt="Product"></img>
        </div>
        <div className="col-md-5">
            <ul className="list-unstyled">
                <h6>Features:</h6>
                {features?.map((f) => <li><i className="fas fa-check-circle text-success me-2"></i>{f}</li>)}
            </ul>
        </div>
        <div className="col-md-3 text-center">
            <ProductPrice>Price: {price}</ProductPrice>
            <button className="btn btn-warning mb-2 w-100" disabled>Stock Level: 4</button>
            <button className="btn btn-primary mb-2 w-100" onClick={() => addProduct({ id, title, price })}>Add to Cart</button>
            <a className="btn btn-outline-secondary w-100" href={`products/${catId}/${id}`}>View Product</a>
        </div>
    </ProductCard>
    );
};
