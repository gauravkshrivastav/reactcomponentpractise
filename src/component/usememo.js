import React, { useState, useMemo } from "react";

const products = [
  { id: 1, name: "Laptop", category: "Electronics" },
  { id: 2, name: "Shirt", category: "Clothing" },
  { id: 3, name: "Headphones", category: "Electronics" },
  { id: 4, name: "Shoes", category: "Clothing" },
];

export const UseMemo = ()=> {
  const [category, setCategory] = useState("All");
  const [num,setNum] = useState(1);

  // Filter products based on category
  const filteredProducts = useMemo(() => {
    console.log("Filtering products...");
    return category === "All" ? products : null;
  }, [category]);


  // onclick example usememo show value
  const squared = useMemo(() => {
    console.log('Calculating...');
    return num * num;
  }, [num]);

  return (
    <div>
      <h1>Product List</h1>
      <p>Squared Value: {squared}</p>
      <button onClick={() => setNum(num + 1)}>Increase</button>
      <ul>
        {filteredProducts.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
}
