import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    totalPrice,
    clearCart,
  } = useCart();

  const navigate = useNavigate();

  return (
    <>
      <div className="container mt-4">
        <h2 className="text-center mb-4">Your Cart</h2>

        {cart.length === 0 ? (
          <div className="text-center">
            <h4>Cart is empty</h4>

            <button
              className="btn btn-primary mt-3"
              onClick={() => navigate("/products")}
            >
              Go Shopping
            </button>
          </div>
        ) : (
          <div className="row">
            <div className="col-md-8">
              {cart.map((item) => (
                <div key={item.id} className="card mb-3 p-3 shadow-sm">
                  <div className="row align-items-center">
                    {/* Image */}

                    <div className="col-md-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="img-fluid rounded"
                      />
                    </div>

                    {/* Title */}

                    <div className="col-md-3">
                      <h5>{item.title}</h5>
                      <p className="text-success">${item.price}</p>
                    </div>

                    {/* Quantity */}

                    <div className="col-md-3">
                      <button
                        className="btn btn-dark me-2"
                        onClick={() => decreaseQty(item.id)}
                      >
                        -
                      </button>

                      {item.quantity}

                      <button
                        className="btn btn-dark ms-2"
                        onClick={() => increaseQty(item.id)}
                      >
                        +
                      </button>
                    </div>

                    {/* Remove */}

                    <div className="col-md-3">
                      <button
                        className="btn btn-danger"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}

            <div className="col-md-4">
              <div className="card p-4 shadow">
                <h4>Cart Summary</h4>

                <hr />

                <h5>Total: ${totalPrice}</h5>

                <button
                  className="btn btn-success w-100 mt-3"
                  onClick={() => navigate("/checkout")}
                >
                  Proceed to Checkout
                </button>

                <button
                  className="btn btn-danger w-100 mt-2"
                  onClick={clearCart}
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
