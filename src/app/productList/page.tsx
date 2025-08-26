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

function ProductListPage() {
  const [data, setData] = useState<Product[]>([]);

  useEffect(() => {
    fetch("https://api.restful-api.dev/objects")
      .then((res) => res.json())
      .then((data: Product[]) => {
        setData(data);
        console.log(data);
      });
  }, []);

  return (
    <div>
      <h2>Product List</h2>
      <ul>
        {data.map((item) => (
          <li key={item.id}>
            <p>{item.name}</p>
            <p>{item.data?.color}</p>            
            <p>{item.data?.Color}</p>
            <p>{item.data?.capacity}</p>
            <p>{item.data?.Description}</p>
            <p>{item.data?.Capacity}</p>
            <p>{item.data?.Generation}</p>
            <p>{item.data?.Price}</p>
            <p>{item.data?.price}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductListPage;
