import React from 'react';
import './App.css';
import { useState } from 'react';
import { useEffect } from 'react';
import Category from './components/Category';
import Products from './components/Products';
import { fetcher } from './fetcher';
import styled from 'styled-components';
import Home from './components/Home';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
const SideBar = styled.div`
    background: #f8f9fa;
    padding: 15px;
`;
function App() {
  const [categories, setCategories] = useState({ errorMessage: "", data: [] });
  const [products, setProducts] = useState([]);
  React.useEffect(() => {
    const fetchData = async () => {
      const responseObject = await fetcher("/categories");
      setCategories(responseObject);
    }
    fetchData();

  }, [])

  const handleCategoryClick = id => {
    fetch("https://fakestoreapi.com/products/category/" + id)
      .then(response => response.json())
      .then(data => {
        setProducts(data);
      })
  }

  const renderCategories = () => {
    return categories.data.map(c =>
      <Category key={c} title={c} onCategoryClick={() => handleCategoryClick(c)} />
    );
  }

  const renderProducts = () => {
    return products.map(c =>
      <Products key={c.id} id={c.id} cat={c.category} title={c.title} price={c.price} image={c.image} description={c.description} />
    );
  }

  return (
    <>
      <Navbar/>

<div className="container-fluid" style={{minHeight: '100vh'}}>
  <div className="row">

    {/* Sidebar - visible only on md and up */}
    <SideBar className="col-md-3 d-none d-md-block sidebar">
      <h5><i className="fas fa-list"></i> Items Available</h5>
      <ul className="list-group">
        {categories.errorMessage && <li className='list-group-item'>Error: {categories.errorMessage}</li>}
        {categories.data && renderCategories()}
      </ul>
    </SideBar>

    {/* Dropdown for smaller screens */}
    <div className="col-12 d-md-none mb-2">
      <div className="dropdown">
        <button 
          className="btn btn-light dropdown-toggle w-100" 
          type="button" 
          id="categoryDropdown" 
          data-bs-toggle="dropdown" 
          aria-expanded="false"
        >
          <i className="fas fa-list"></i> Items Available
        </button>
        <ul className="dropdown-menu w-100" aria-labelledby="categoryDropdown">
          {categories.errorMessage && <li className='dropdown-item'>Error: {categories.errorMessage}</li>}
          {categories.data && categories.data.map(c =>
            <li key={c}>
              <button 
                className="dropdown-item" 
                onClick={() => handleCategoryClick(c)}
              >
                {c}
              </button>
            </li>
          )}
        </ul>
      </div>
    </div>

    {/* Products Section */}
    <div className="col-md-9 overflow-y-scroll" style={{ maxHeight: "100vh" }}>
      <h3 className='text-center'>Products</h3>
      <div className="container">
        {products.length === 0 ? <Home /> : renderProducts()}
      </div>
    </div>
    
  </div>
</div>

<Footer/>

    </>
  );
}

export default App;
