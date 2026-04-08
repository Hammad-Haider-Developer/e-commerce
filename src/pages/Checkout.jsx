import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    alert("Order placed successfully!");

    clearCart();

    navigate("/");
  };
  return (
    <>
      <div className="container mt-4">
        <h2 className="text-center mb-4">Checkout</h2>

        <div className="row">
          {/* Shipping Form */}

          <div className="col-md-7">
            <div className="card p-4 shadow">
              <h4 className="mb-3">Shipping Details</h4>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>

                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    required
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>

                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    required
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Address</label>

                  <input
                    type="text"
                    className="form-control"
                    name="address"
                    required
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">City</label>

                  <input
                    type="text"
                    className="form-control"
                    name="city"
                    required
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone</label>

                  <input
                    type="text"
                    className="form-control"
                    name="phone"
                    required
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn btn-success w-100">
                  Place Order
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}

          <div className="col-md-5">
            <div className="card p-4 shadow">
              <h4>Order Summary</h4>

              <hr />

              {cart.map((item) => (
                <div key={item.id} className="d-flex justify-content-between">
                  <p>
                    {item.title} x {item.quantity}
                  </p>

                  <p>${item.price * item.quantity}</p>
                </div>
              ))}

              <hr />

              <h5 className="text-success">Total: ${totalPrice}</h5>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;
