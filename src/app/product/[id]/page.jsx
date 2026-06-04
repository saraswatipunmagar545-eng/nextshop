"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function Page() {
  const { id } = useParams();

  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((result) => {
        setData(result);
      });
  }, [id]);

  if (!data) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Details Page</h2>

      <img
        src={data.thumbnail}
        alt={data.title}
        className="w-64 mb-4"
      />

      <h3 className="text-xl font-semibold">{data.title}</h3>

      <p className="my-2">{data.description}</p>

      <p className="font-bold">Price: ${data.price}</p>

      <button className="bg-blue-500 text-white px-4 py-2 rounded mt-3">
        Add to Cart
      </button>
    </div>
  );
}