import React, { useState } from "react";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";
const Checkout = () => {
    const navigate = useNavigate();
    const [isValid, setIsValid] = useState("");
    const orderConfirm = () => {

    }
    const handleSubmit = (ev) => {
        ev.preventDefault();
        const form = ev.target;
        if (form.checkValidity())
            navigate('/orderConfirmation');

        setIsValid("was-validated");
    }

    return (<>
        <Navbar />
        <div class="container mt-5">
            <h2 class="text-center mb-4">Checkout</h2>
            <form onSubmit={handleSubmit} className={isValid} noValidate>
                <div class="row">
                    <div class="col-md-6">
                        <h5>Enter Your Details</h5>
                        <div class="mb-3 form-floating">
                            <input
                                type="text"
                                class="form-control"
                                id="name"
                                placeholder="Enter your name"
                                pattern="^[A-Za-z ]{2,50}$"
                                title="Name must contain only letters and spaces (2-50 characters)."
                                required>
                            </input>
                            <label for="name" class="form-label">Enter your name</label>
                            <div className="valid-feedback">Valid Name</div>
                            <div className="invalid-feedback">Invalid Name</div>
                        </div>
                        <div class="mb-3 form-floating">
                            <input type="tel" class="form-control" id="mobile" placeholder="Mobile Number"
                                pattern="[0-9]{10}" title="Enter a valid 10-digit mobile number"
                                onInput={(e) => e.target.value = e.target.value.replace(/\D/, '')}
                                required>
                            </input>
                            <label for="mobile" class="form-label">Enter your mobile number</label>
                            <div className="valid-feedback">Valid Mobile Number</div>
                            <div className="invalid-feedback">Invalid Mobile Number (Enter 10 digits)</div>
                        </div>

                        <div class="mb-3 form-floating">
                            <input
                                type="email"
                                class="form-control"
                                id="email"
                                placeholder="Email Address"
                                pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                                title="Enter a valid email address (e.g., example@email.com)"
                                required>
                            </input>
                            <label for="email" class="form-label">Enter your email</label>
                            <div className="valid-feedback">Valid email</div>
                            <div className="invalid-feedback">Invalid email format (e.g., example@email.com)</div>
                        </div>

                    </div>
                    <div class="col-md-6">
                        <div class="mb-3">
                            <label for="address" class="form-label">Address</label>
                            <textarea
                                class="form-control"
                                id="address"
                                rows="3"
                                placeholder="Enter your address"
                                pattern="^[A-Za-z0-9\s,.-/#]{5,100}$"
                                title="Address must be 5-100 characters long and include only letters, numbers, spaces, and common symbols (, . - # /)."
                                required>
                            </textarea>

                        </div>
                        <div class="mb-3">
                            <label for="delivery" class="form-label">Delivering To</label>
                            <select class="form-select" id="delivery" required>
                                <option selected disabled>Select delivery location</option>
                                <option value="home">Home</option>
                                <option value="office">Office</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="d-flex justify-content-between align-items-center">
                    <button type="submit" class="btn btn-danger" onClick={() => navigate('/basket')}>Cancel Order</button>
                    <button type="submit" class="btn btn-primary" >Place Order</button>
                </div>
            </form>
        </div>
    </>)
}
export default Checkout;