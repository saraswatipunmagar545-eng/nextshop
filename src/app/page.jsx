"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function Page() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((result) => {
        setData(result.products);
      });
  }, []);

  return (
    <div>
      <h3 className="text-2xl font-bold mb-4">Home Page</h3>

      <div className="grid grid-cols-3 gap-4">
        {data.map((a) => (
          <div key={a.id} className="border p-3 rounded">
            <Link href={`/product/${a.id}`}>
              <img
                src={a.image}
                alt={a.title}
                className="w-full h-48 object-cover"
              />
              <p className="mt-2 font-semibold">{a.title}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}