import React from "react";
import { useState } from "react";
import productsData from "../assets/data/products";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // filter products
  const filteredProducts = productsData.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });
  return (
    <>
      <div className="container mt-4">
        {/* Page Title */}

        <h2 className="mb-4 text-center">All Products</h2>

        {/* Search and Filter */}

        <div className="row mb-4">
          <div className="col-md-6 mb-2">
            <input
              type="text"
              className="form-control"
              placeholder="Search product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-6">
            <select
              className="form-control"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Mobile">Mobile</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}

        <div className="row">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <h4 className="text-center">No products found</h4>
          )}
        </div>
      </div>
    </>
  );
};

export default Products;
