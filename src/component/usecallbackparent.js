import React, { useState, useCallback } from "react";

// 🔹 Child Component
const ProductButton = React.memo(({ onAdd }) => {
  console.log("Child rendered"); // will not re-render if callback is stable
  return <button onClick={onAdd}>Add Product</button>;
});

// 🔹 Parent Component
export const UseCallbackParentChild = () => {
  const [count, setCount] = useState(0);
  const [products, setProducts] = useState([]);

  // ✅ useCallback: function reference stays same across renders
  const handleAddProduct = useCallback(() => {
    setProducts((prev) => [...prev, `Product ${prev.length + 1}`]);
  }, []);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase Count</button>

      {/* Passing callback to child */}
      <ProductButton onAdd={handleAddProduct} />

      <ul>
        {products.map((p, index) => (
          <li key={index}>{p}</li>
        ))}
      </ul>
    </div>
  );
};
