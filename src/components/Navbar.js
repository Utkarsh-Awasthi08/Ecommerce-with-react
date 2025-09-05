import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import React from "react";

const Navbar = () => {
  const [text, setText] = useState("");
  const navigate = useNavigate();

  const storeText = (ev) => {
    setText(ev.target.value);
  };
  const handleSubmit = (ev) => {
    ev.preventDefault();
  }
  React.useEffect(() => {
    const delay = setTimeout(() => {
      if (text) {
        navigate(`/search?s=${encodeURIComponent(text)}`);
      }
    }, 500);
    return () => clearTimeout(delay);
  }, [text, navigate]);



  return (
    <nav className="navbar navbar-expand-sm navbar-light bg-light p-3">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <i className="fa-solid fa-house"></i>
        </Link>
        <h3 className="mb-0">My Store</h3>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          {/* ✅ Ensure form submits correctly */}
          <form className="d-flex mx-auto" onSubmit={handleSubmit}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
              value={text}  // ✅ Controlled input field
              onChange={storeText}
            />
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
          <a href="/basket" className="text-dark text-decoration-none">
            <i className="fa-solid fa-cart-shopping"></i>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
