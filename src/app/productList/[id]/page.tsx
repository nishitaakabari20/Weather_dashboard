"use client";
import React, { useEffect, useState } from "react";

interface Product {
  id: string;
  name: string;
  data: {
    color?: string;
    Color?:string;
    Description?:string;
    Capacity?: string;
    Generation?:string;
    Price?:string;
    capacity?:string;
    price?:number
   
  };
}

function GetProductBYID() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("https://api.restful-api.dev/objects?id=3&id=5&id=10")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        console.log(data);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  return (
    <div>
      <h2>Products</h2>
      {products.map((product) => (
        <div key={product.id} className="border p-2 my-2">
          <h3>{product.name}</h3>
          <p>ID: {product.id}</p>
          <p>Color: {product.data?.color ?? product.data?.Color}</p>
          <p>Capacity: {product.data?.capacity ?? product.data?.Capacity}</p>
          <p>{product.data?.Price ?? product.data.price}</p>
        </div>
      ))}
    </div>
  );
}

export default GetProductBYID;
