import React, { useEffect, useState } from 'react';

import { useSearchParams } from 'react-router-dom';
import Products from './Products';
import Home from './Home';
import Navbar from './Navbar';
import Footer from './Footer';
const SearchResult = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setfilteredProducts] = useState([]);

    const [searchParams] = useSearchParams();
    const query = searchParams.get('s')?.trim() || ""; // ✅ Trim spaces

    useEffect(() => {
        const fetchData = async () => {
              // ✅ Only fetch if query is not empty
                fetch("https://fakestoreapi.com/products")
                    .then(response => response.json())
                    .then(data => {
                        setProducts(data);
                    })
        };
        fetchData();
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            if (query) {  // ✅ Only fetch if query is not empty
                setfilteredProducts(products.filter(product =>
                    product.title.toLowerCase().includes(query.toLowerCase())
                ));
            } 
        };
        fetchData();
    }, [query,products]);

    const renderProducts = () => {
        return filteredProducts.length > 0 ? (
            filteredProducts.map(c => (
                <Products key={c.id} cat={c.category} id={c.id} title={c.title} price={c.price} image={c.image} description={c.description} />
            ))
        ) : (
            <h2 className='text-center'>Sorry, no products found.</h2>  // ✅ Message when no products match
        );
    };

    return (
        <>
            <Navbar />
            <div className="container overflow-y-scroll" style={{maxHeight: '100vh'}}>
                {query ? renderProducts() : <Home />}
            </div>
            <div className='mt-3'>
            <Footer />
            </div>
            
        </>
    );
}

export default SearchResult;
