const Storage = (cartItems) => {
    localStorage.setItem('cart', JSON.stringify(cartItems.length > 0 ? cartItems : []));}
export const CartReducer = (state, action) => {
    let index = -1;

    if (action.payload)
        index = state.cartItems.findIndex(x => x.id === action.payload.id);

    switch (action.type) {
        case "ADD":
        case "INCQTY":
            if (index === -1) {
                const newCart = [...state.cartItems, { ...action.payload, quantity: 1 }]
                Storage(newCart);
                return {
                    ...state,
                    cartItems: newCart
                };
            } else {
                const updatedCart = [...state.cartItems];
                updatedCart[index] = { ...updatedCart[index], quantity: updatedCart[index].quantity + 1 };
                Storage(updatedCart);
                return { ...state, cartItems: updatedCart };
            }

        case "REMOVE":
            const filteredCart = state.cartItems.filter((_, i) => i !== index);
            Storage(filteredCart);
            return {
                ...state,
                cartItems: filteredCart
            };

        case "DECQTY":
            if (index > -1 && state.cartItems[index].quantity >= 1) {
                const updatedCart = [...state.cartItems];
                updatedCart[index] = { ...updatedCart[index], quantity: updatedCart[index].quantity - 1 };
                Storage(updatedCart);
                return { ...state, cartItems: updatedCart };
            }
            return state;

        case "CLEAR":
            Storage([]);
            return { ...state, cartItems: [] };

        default:
            return state;
    }
};
