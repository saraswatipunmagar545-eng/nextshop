"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function Page() {
  const { cid } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/category/${cid}`)
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.log(err));
  }, [cid]);

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6 capitalize">
        Category: {cid}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg p-4 shadow"
          >
            <Link href={`/product/${product.id}`}>
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-48 object-cover rounded"
              />

              <h3 className="text-lg font-semibold mt-3">
                {product.title}
              </h3>

              <p className="text-gray-600 mt-2">
                {product.description}
              </p>

              <p className="text-green-600 font-bold mt-2">
                ${product.price}
              </p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}