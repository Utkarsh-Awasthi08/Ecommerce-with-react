import React from "react";
import { useContext } from "react";
import { CartContext } from "../contexts/cartContext";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { Navigate } from "react-router-dom";
const Basket = () => {
    const navigate = useNavigate();
    const cartContext = useContext(CartContext);
    const { cartItems, removeProduct, increaseQuantity, decreaseQuantity, clearBasket } = cartContext;
    const renderTotal = () => {
        console.log(cartItems);
        const total = cartItems.reduce((total, item) => {
            const numericPrice = Number((parseFloat(item.price)*parseFloat("85.58")));
            return total + numericPrice * item.quantity;
        }, 0);
        
        return `₹${total.toLocaleString()}`; 
    };
    
    const itemTotal = (item) =>{
        return (parseFloat(item.price.replace(/[₹,]/g, "")) * parseInt(item.quantity)).toLocaleString("en-IN");
    }
    return (<>
        <Navbar />
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center">
                <h2>Shopping Basket</h2>
                <button className="btn btn-success" onClick={() => navigate('/checkout')}>Checkout</button>
            </div>
            {cartItems.length === 0 ? (
                <div className="alert alert-warning mt-4">Your basket is empty.</div>
            ) : (<>
                <div className="table-responsive-lg mt-4">
                    <table className="table table-bordered">
                        {/* Desktop Table Header */}
                        <thead className="thead-dark d-none d-lg-table-header-group">
                            <tr>
                                <th>Product</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.map((item, index) => (
                                <tr key={item.id} className="d-block d-lg-table-row">

                                    <td className="d-block d-lg-table-cell text-center"><span class="align-middle h-100">{item.title}</span></td>

                                    {/* Responsive Layout for Small Screens */}
                                    <td colSpan="3" className="d-lg-none d-block">
                                        <div className="container-fluid">
                                            <div className="row align-items-center">
                                                <div className="col-4 d-flex align-items-center justify-content-center h-100">
                                                    <p className="mb-0 text-center"><strong>Price:</strong> ₹{(parseFloat(item.price)*parseFloat("85.58")).toLocaleString("en-IN")}</p>
                                                </div>
                                                <div className="col-4 d-flex align-items-center justify-content-center">
                                                    <button className="btn btn-sm btn-secondary" onClick={() => decreaseQuantity({ id: item.id, title: item.title, price: item.price })}>-</button>
                                                    <span className="mx-2">{item.quantity}</span>
                                                    <button className="btn btn-sm btn-secondary" onClick={() => increaseQuantity({ id: item.id, title: item.title, price: item.price })}>+</button>
                                                </div>
                                                <div className="col-4 text-center">
                                                    <button className="btn btn-danger btn-sm w-100" onClick={() => removeProduct({ id: item.id, title: item.title, price: item.price })}><i class="fa-solid fa-trash-can"></i></button>
                                                </div>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Default Desktop View */}
                                    <td className="d-none d-lg-table-cell text-center"><span class="align-middle h-100">₹{(parseFloat(item.price)*parseFloat("85.58")).toLocaleString("en-IN")}</span></td>
                                    <td className="d-none d-lg-table-cell text-center">
                                        <button className="btn btn-sm btn-secondary" onClick={() => decreaseQuantity({ id: item.id, title: item.title, price: item.price })}>-</button>
                                        <span className="mx-2">{item.quantity}</span>
                                        <button className="btn btn-sm btn-secondary" onClick={() => increaseQuantity({ id: item.id, title: item.title, price: item.price })}>+</button>
                                    </td>
                                    <td className="d-none d-lg-table-cell text-center">
                                        <button className="btn btn-danger btn-sm" onClick={() => removeProduct({ id: item.id, title: item.title, price: item.price })}><i class="fa-solid fa-trash-can"></i></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <h3>Total: {renderTotal()}</h3>
                <div className="d-flex justify-content-center">
                    <button className="btn btn-danger" onClick={() => { clearBasket(); }}>Clear Basket</button>
                </div>
            </>
            )}
        </div>
    </>
    );
}
export default Basket;