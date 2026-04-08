import React from "react";
import products from "../assets/data/products";
import ProductCard from "../components/ProductCard";

const Home = () => {
  return (
    <>
      <div className="container mt-4">
        {/* Hero Section */}
        <div className="bg-light p-5 rounded text-center mb-4">
          <h1 className="fw-bold">Welcome to H-Store</h1>

          <p className="lead">Best Online Shopping Website</p>

          <button className="btn btn-primary">Shop Now</button>
        </div>

        {/* Featured Products */}

        <h2 className="mb-4">Featured Products</h2>

        <div className="row">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
