import React, { useState } from "react";
import { products } from "../data/products";

const Product = () => {
  const [brand, setBrand] = useState("All");
  const [category, setCategory] = useState("All");
  const [price, setPrice] = useState("All");

  const filteredProducts = products.filter((item) => {
    const brandMatch = brand === "All" || item.brand === brand;
    const categoryMatch = category === "All" || item.category === category;

    let priceMatch = true;
    if (price === "low") priceMatch = item.price < 1000;
    if (price === "mid") priceMatch = item.price >= 1000 && item.price <= 3000;
    if (price === "high") priceMatch = item.price > 3000;

    return brandMatch && categoryMatch && priceMatch;
  });

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-semibold mb-2">Products</h1>
      <p className="text-gray-400 mb-6">
        Browse and filter products ({filteredProducts.length} products)
      </p>
 
{/*       
// Brands
export const brands = ["Zudio", "Zara", "Louis Vuitton"]; */}
      <div className="bg-black p-4 rounded-lg flex flex-wrap gap-4 mb-8">
        <select
          onChange={(e) => setBrand(e.target.value)}
          className="bg-black border border-gray-700 p-2 rounded"
        >
          <option value="All">All Brands</option>
          <option value="Zudio">Zudio</option>
          <option value="Zara">Zara</option>
          <option value="Louis Vuitton">Louis Vuitton</option>
          
          
        </select>

{/* 
export const categories = ["Mens", "Womens", "Kids"]; */}
        <select
          onChange={(e) => setCategory(e.target.value)}
          className="bg-black border border-gray-700 p-2 rounded"
        >
          <option value="All">All Categories</option>
          <option value="Mens">Mens</option>
          <option value="Womens">Womens</option>
          <option value="Kids">Kids</option>
        </select>

{/* // Price Ranges
export const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under ₹1500", min: 0, max: 1500 },
  { label: "₹1500 - ₹5000", min: 1500, max: 5000 },
  { label: "Above ₹5000", min: 5000, max: Infinity },
]; */}

        <select
          onChange={(e) => setPrice(e.target.value)}
          className="bg-black border  p-2 rounded"
        >
          <option value="All">All Prices</option>
          <option value="low">Below ₹1500</option>
          <option value="mid">₹1500 – ₹5000</option>
          <option value="high">Above ₹5000</option>
        </select>
      </div>

      <div className="grid  md:grid-cols-3 gap-6">
        {filteredProducts.map((item) => (
          <div
            key={item.id}
            className="bg-gray-900 rounded-lg overflow-hidden shadow"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-48 w-full object-cover"
            />

            <div className="p-4 flex flex-col gap-2">
              <span className="text-xs bg-gray-700 px-2 py-1 w-fit rounded">
                {item.brand}
              </span>

              <h2 className="font-semibold">{item.name}</h2>
              <p className="text-sm text-gray-400">{item.category}</p>

              <div className="flex justify-between items-center">
                <span className="font-bold">₹{item.price}</span>
                <span className="text-yellow-400 text-sm">
                  ★ {item.rating}
                </span>
              </div>

              <button className="mt-3 bg-white text-black py-2 rounded">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
