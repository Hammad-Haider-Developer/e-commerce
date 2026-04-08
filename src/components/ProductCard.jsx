import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  return (
    <>
      <div className="col-lg-3 col-md-4 col-sm-6 col-12 mb-4">
        <div className="card h-100 shadow-sm">
          <img
            src={product.image}
            className="card-img-top"
            alt={product.title}
            style={{ height: "200px", objectFit: "cover" }}
          />

          <div className="card-body d-flex flex-column">
            <h5 className="card-title">{product.title}</h5>

            <p className="card-text text-success fw-bold">${product.price}</p>

            <div className="mt-auto">
              <Link
                to={`/product/${product.id}`}
                className="btn btn-primary w-100 mb-2"
              >
                View Product
              </Link>

              <button
                className="btn btn-success w-100"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
