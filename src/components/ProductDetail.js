import React from "react";
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { fetcher, getProducts } from "../fetcher";
import styled from "styled-components";
import Footer from "./Footer";
import { CartContext } from "../contexts/cartContext";
import Navbar from "./Navbar";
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
const ProductDetail = () => {
    const cartContext = useContext(CartContext);
    const { addProduct } = cartContext;
    const [product, setProduct] = React.useState({ errorMessage: "", data: [] });
    const params = useParams();
    React.useEffect(() => {
        const fetchData = async () => {
            const responseObject = await getProducts(params.productId);
            setProduct(responseObject);
        }
        fetchData();
    }, [params.productId]
    );
    if (product.errorMessage) return <h2>{product.errorMessage}</h2>;
    if (!product.data || product.data.length === 0) {
        return <h2>Loading...</h2>;
    }
    
    const currentProduct = product.data; // Safe now.
    
    return (
        <div className="d-flex flex-column min-vh-100"> {/* Full-height flex container */}
          
          <Navbar />
      
          <div className="flex-grow-1">
            <div className="col-md">
              <div className="container-fluid">
                <ProductCard className="row p-3">
                  <h2 className="product-title mb-2">{currentProduct.title}</h2>
                  <div className="col-md-4 text-center mt-1 mt-md-5">
                    <div className="image-wrapper mx-auto mb-3" style={{ width: "400px", height: "250px" }}>
                      <img 
                        src={currentProduct.image} 
                        alt="Product" 
                        style={{ width: "100%", height: "100%", objectFit: "contain" }} 
                      />
                    </div>
                    {currentProduct.category === "jewelery" ? 
                      <ProductPrice>Price: ₹{(parseFloat(currentProduct.price)*parseFloat("85.58")*100).toLocaleString("en-IN")}</ProductPrice> 
                      : 
                      <ProductPrice>Price: ₹{(parseFloat(currentProduct.price)*parseFloat("85.58")).toLocaleString("en-IN")}</ProductPrice>}
                    <button className="btn btn-warning mb-2 w-100" disabled>
                      Stock Level: 4
                    </button>
                    <button 
                      className="btn btn-primary mb-2 w-100" 
                      onClick={() => addProduct({ 
                        id: currentProduct.id, 
                        title: currentProduct.title, 
                        price: currentProduct.price 
                      })}
                    >
                      Add to Cart
                    </button>
                  </div>
                  <div className="col-md-8 overflow-y-scroll" style={{ maxHeight: "100vh" }}>
                    <div className="product-description">
                      <h6>Description:</h6>
                      <p>{currentProduct.description}</p>
                    </div>
                  </div>
                </ProductCard>
              </div>
            </div>
          </div>
      
          <Footer /> {/* This will always stay at bottom unless content pushes it lower */}
      
        </div>
      );
      
    
}
export default ProductDetail;