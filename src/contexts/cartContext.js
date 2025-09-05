import React, { createContext, useReducer } from "react";
import { CartReducer } from "./cartReducer";
export const CartContext = createContext();
const initialState = {
    cartItems: JSON.parse(localStorage.getItem('cart')) || []
}; 
const CartContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(CartReducer, initialState);
    const addProduct = payload => {
        dispatch({ type: "ADD", payload });
    }
    const removeProduct = payload => {
        dispatch({ type: 'REMOVE', payload });
    }

    const increaseQuantity = payload => {
        dispatch({ type: "INCQTY", payload });
    }
    const decreaseQuantity = payload => {
        dispatch({ type: "DECQTY", payload });
    }
    const clearBasket = () => {
        dispatch({ type: 'CLEAR', payload: undefined });
    }
    const contextValues = {
        cartItems: state.cartItems,
        addProduct, removeProduct, increaseQuantity, decreaseQuantity, clearBasket, ...state
    };

    return (
        <CartContext.Provider value={contextValues} >
            {children}
        </CartContext.Provider>
    )
}
export default CartContextProvider;