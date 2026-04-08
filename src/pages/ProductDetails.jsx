import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import products from "../assets/data/products";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((item) => item.id === parseInt(id));

  // if product not found
  if (!product) {
    return (
      <div className="container mt-5 text-center">
        <h2>Product not found</h2>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/products")}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="container mt-5">
        <div className="row">
          {/* Product Image */}

          <div className="col-md-6">
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid rounded shadow"
            />
          </div>

          {/* Product Info */}

          <div className="col-md-6">
            <h2 className="fw-bold">{product.title}</h2>

            <p className="text-muted">Category: {product.category}</p>

            <h3 className="text-success">${product.price}</h3>

            <p className="mt-3">{product.description}</p>

            <p>⭐ Rating: {product.rating}</p>

            {/* Buttons */}

            <button
              className="btn btn-success me-3"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>

            <button className="btn btn-dark" onClick={() => navigate("/cart")}>
              Go to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
