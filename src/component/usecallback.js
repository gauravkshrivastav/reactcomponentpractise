import React, { useState, useCallback } from "react";

const products = [
  { id: 1, name: "Laptop", category: "Electronics" },
  { id: 2, name: "Shirt", category: "Clothing" },
  { id: 3, name: "Headphones", category: "Electronics" },
  { id: 4, name: "Shoes", category: "Clothing" },
];

export const UseCallbackExample = () => {
  const [category, setCategory] = useState("All");
  const [num, setNum] = useState(1);

  // ✅ useCallback for button click (square calculation)
  const handleIncrease = useCallback(() => {
    setNum((prev) => prev + 1);
  }, []);

  // ✅ useCallback for category filter button clicks
  const handleCategoryChange = useCallback((newCategory) => {
    setCategory(newCategory);
  }, []);

  const squared = num * num;
  const filteredProducts =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div>
      <h1>Product List</h1>
      <p>Squared Value: {squared}</p>
      <button onClick={handleIncrease}>Increase</button>

      <div>
        <button onClick={() => handleCategoryChange("All")}>All</button>
        <button onClick={() => handleCategoryChange("Electronics")}>
          Electronics
        </button>
        <button onClick={() => handleCategoryChange("Clothing")}>
          Clothing
        </button>
      </div>

      <ul>
        {filteredProducts.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
};
