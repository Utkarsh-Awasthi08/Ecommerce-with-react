import React from 'react';
import './App.css';
import ReactDOM from 'react-dom/client';
import App from './App';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import {
  Routes, Route, BrowserRouter,
} from "react-router-dom";
import ProductDetail from './components/ProductDetail';
import Basket from './components/Basket';
import Checkout from './components/Checkout';
import CartContextProvider from './contexts/cartContext';
import SearchResult from './components/SearchResult';
import OrderConfirmation from './components/OrderConfirmation';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <CartContextProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<App />} />
          <Route path="basket" element={<Basket />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path='products/:productId' element={<ProductDetail />} />
          <Route path='basket/products/:productId' element={<ProductDetail />} />
          <Route path="search" element={<SearchResult/>}/>
          <Route path="/orderConfirmation" element={<OrderConfirmation/>}/>
        </Routes>
      </BrowserRouter>
    </CartContextProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

