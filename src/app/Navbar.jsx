"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function Navbar() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((result) => setData(result));
  }, []);

  return (
    <nav className="bg-gradient-to-r from-green-600 to-emerald-500 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex flex-wrap items-center justify-between">
        
        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-extrabold tracking-wide"
        >
          🛍️ MyShop
        </Link>

        {/* Menu */}
        <div className="flex flex-wrap items-center gap-5 text-sm md:text-base">
          <Link
            href="/"
            className="hover:text-yellow-300 transition duration-300"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="hover:text-yellow-300 transition duration-300"
          >
            About
          </Link>

          {data.slice(0, 8).map((a) => (
            <Link
              key={a.slug}
              href={`/category/${a.slug}`}
              className="hover:text-yellow-300 transition duration-300"
            >
              {a.name}
            </Link>
          ))}

          <Link
            href="/contact"
            className="hover:text-yellow-300 transition duration-300"
          >
            Contact
          </Link>
        </div>

        {/* Button */}
        <button className="bg-white text-green-600 px-4 py-2 rounded-full font-semibold hover:scale-105 transition duration-300">
          Login
        </button>
      </div>
    </nav>
  );
}