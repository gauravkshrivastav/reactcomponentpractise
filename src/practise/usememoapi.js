import React, { useState, useEffect, useMemo } from "react";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [sortBy, setSortBy] = useState("asc");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // Memoized sorting (Prevents sorting on every render)
  const sortedProducts = useMemo(() => {
    console.log("Sorting products...");
    return [...products].sort((a, b) =>
      sortBy === "asc" ? a.price - b.price : b.price - a.price
    );
  }, [products, sortBy]);

  return (
    <div>
      <button onClick={() => setSortBy(sortBy === "asc" ? "desc" : "asc")}>
        Sort by Price: {sortBy === "asc" ? "Low to High" : "High to Low"}
      </button>
      <ul>
        {sortedProducts.map((product) => (
          <li key={product.id}>{product.title} - ${product.price}</li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
