"use client";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

interface Product {
  id: string;
  name: string;
  data?: {
    color?: string;
    Color?: string;
    Description?: string;
    Capacity?: string;
    Generation?: string;
    Price?: string;
    capacity?: string;
    price?: number;
    year?:number
  };
}

function GetbyID() {
  const [product, setProduct] = useState<Product>();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (!id) return;
    fetch(`https://api.restful-api.dev/objects/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        console.log("Fetched product:", data);
      })
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <div className="border p-4 my-4 rounded shadow">
      <h2 className="text-xl font-bold mb-2">{product.name}</h2>
      <p><strong>ID:</strong> {product.id}</p>

      {product.data && (
        <>
          {product.data.color && (
            <p><strong>Color:</strong> {product.data.color}</p>
          )}
          {product.data.Color && (
            <p><strong>Color:</strong> {product.data.Color}</p>
          )}
          {product.data.capacity && (
            <p><strong>Capacity:</strong> {product.data.capacity}</p>
          )}
          {product.data.Capacity && (
            <p><strong>Capacity:</strong> {product.data.Capacity}</p>
          )}
          {product.data.Description && (
            <p><strong>Description:</strong> {product.data.Description}</p>
          )}
          {product.data.Generation && (
            <p><strong>Generation:</strong> {product.data.Generation}</p>
          )}
          {product.data.Price && (
            <p><strong>Price:</strong> {product.data.Price}</p>
          )}
          {product.data.price && (
            <p><strong>Price:</strong> {product.data.price}</p>
          )}
          {product.data.year && (
            <p><strong>Year:</strong> {product.data.year}</p>
          )}
        </>
      )}
    </div>
  );
}

export default GetbyID;
