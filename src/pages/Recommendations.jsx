import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Recommendations = () => {
  const [priceRange, setPriceRange] = useState(200);

  const frames = [
    {
      name: "The Visionary",
      brand: "AceVue",
      price: "$189.99",
      tags: ["Round", "Acetate", "Classic"],
      img: "https://via.placeholder.com/300x200.png?text=Visionary",
    },
    {
      name: "Modern Edge",
      brand: "OptiFrames",
      price: "$210.00",
      tags: ["Square", "Metal", "Lightweight"],
      img: "https://via.placeholder.com/300x200.png?text=Modern+Edge",
    },
    {
      name: "Cat-Eye Chic",
      brand: "BellaSpecs",
      price: "$175.50",
      tags: ["Cat-Eye", "Acetate", "Stylish"],
      img: "https://via.placeholder.com/300x200.png?text=Cat-Eye+Chic",
    },
    {
      name: "Aviator Pro",
      brand: "AirLens",
      price: "$250.00",
      tags: ["Aviator", "Titanium", "Durable"],
      img: "https://via.placeholder.com/300x200.png?text=Aviator+Pro",
    },
    {
      name: "Minimalist Frame",
      brand: "PureSight",
      price: "$155.00",
      tags: ["Rectangular", "Rimless", "Subtle"],
      img: "https://via.placeholder.com/300x200.png?text=Minimalist+Frame",
    },
    {
      name: "SportFlex",
      brand: "ActiveEyes",
      price: "$195.00",
      tags: ["Sporty", "Plastic", "Flexible"],
      img: "https://via.placeholder.com/300x200.png?text=SportFlex",
    },
    {
      name: "Geolizer",
      brand: "GeometricOptics",
      price: "$220.00",
      tags: ["Hexagonal", "Metal", "Unique"],
      img: "https://via.placeholder.com/300x200.png?text=Geolizer",
    },
    {
      name: "WoodGrain",
      brand: "NatureSpecs",
      price: "$280.00",
      tags: ["Wood", "Sustainable", "Eco-friendly"],
      img: "https://via.placeholder.com/300x200.png?text=WoodGrain",
    },
    {
      name: "Bold Statement",
      brand: "FashionOptics",
      price: "$199.00",
      tags: ["Oversized", "Bold", "Statement"],
      img: "https://via.placeholder.com/300x200.png?text=Bold+Statement",
    },
  ];

  const history = [
    { name: "Classic Wayfarer", status: "Added to Wishlist", img: "https://via.placeholder.com/60x40?text=W" },
    { name: "Round Metal Frame", status: "Tried On", img: "https://via.placeholder.com/60x40?text=R" },
    { name: "Transparent Aviator", status: "Added to Wishlist", img: "https://via.placeholder.com/60x40?text=A" },
    { name: "Pink Cat-Eye", status: "Tried On", img: "https://via.placeholder.com/60x40?text=P" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center px-10 py-6 border-b bg-white sticky top-0 z-10">
        <h1 className="text-2xl font-semibold">AI Eyewear Try-On</h1>
        <nav className="space-x-6 text-gray-600 font-medium">
          <NavLink to="/" className="hover:text-blue-500">Home</NavLink>
          <NavLink to="/ar-try-on" className="hover:text-blue-500">AR Try-On</NavLink>
          <NavLink to="/frame-gallery" className="hover:text-blue-500">Gallery</NavLink>
          <NavLink to="/recommendations" className={({isActive}) => isActive ? "text-blue-600 font-semibold" : "hover:text-blue-500"}>
            Recommendations
          </NavLink>
          <NavLink to="/settings" className="hover:text-blue-500">Settings</NavLink>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 px-10 py-10 gap-8">
        {/* Sidebar Filter */}
        <aside className="w-1/4 bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-lg font-semibold mb-4">Refine Recommendations</h2>
          <input
            type="text"
            placeholder="🔍 Search frames..."
            className="w-full mb-6 px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-400 outline-none"
          />

          <div className="mb-6">
            <h3 className="font-medium mb-2">Frame Shape</h3>
            <div className="flex flex-wrap gap-2">
              {["Round", "Square", "Cat-Eye", "Aviator", "Hexagonal"].map((shape) => (
                <button key={shape} className="border border-gray-300 px-2 py-1 rounded-full text-sm hover:bg-blue-100">
                  {shape}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-medium mb-2">Material</h3>
            {["Acetate", "Metal", "Titanium", "Plastic"].map((m) => (
              <label key={m} className="block text-sm text-gray-700">
                <input type="checkbox" className="mr-2" /> {m}
              </label>
            ))}
          </div>

          <div className="mb-6">
            <h3 className="font-medium mb-2">Color</h3>
            <div className="flex space-x-2">
              {["bg-black", "bg-gray-400", "bg-blue-500", "bg-green-500", "bg-red-500", "bg-yellow-500"].map((c, i) => (
                <div key={i} className={`w-5 h-5 rounded-full border cursor-pointer ${c}`}></div>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-medium mb-2">Price Range</h3>
            <input
              type="range"
              min="100"
              max="300"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full"
            />
            <p className="text-sm text-gray-600 mt-1">${priceRange}</p>
          </div>

          <div>
            <h3 className="font-medium mb-2">Your History</h3>
            <div className="space-y-3">
              {history.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-md p-2">
                  <img src={item.img} alt={item.name} className="w-10 h-10 rounded-md" />
                  <div>
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.status}</p>
                  </div>
                </div>
              ))}
              <button className="text-blue-500 text-sm mt-2 hover:underline">View All History</button>
            </div>
          </div>
        </aside>

        {/* Frames Section */}
        <section className="flex-1">
          <h2 className="text-2xl font-bold mb-6">AI Eyewear Recommendations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {frames.map((frame, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden"
              >
                <img src={frame.img} alt={frame.name} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{frame.name}</h3>
                  <p className="text-gray-500 text-sm">{frame.brand}</p>
                  <div className="flex flex-wrap gap-2 mt-2 mb-3">
                    {frame.tags.map((tag, i) => (
                      <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900">{frame.price}</span>
                    <button className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700 transition">
                      Try-On
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-200 py-6 px-10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 mt-10">
        <p>© 2025 AR Eyewear Try-On. All rights reserved.</p>
        <div className="flex gap-10 mt-4 md:mt-0">
          <div>
            <h4 className="font-semibold text-gray-800 mb-1">Quick Links</h4>
            <ul>
              <li><a href="#" className="hover:text-blue-500">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-500">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-500">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-1">Follow Us</h4>
            <ul>
              <li><a href="#" className="hover:text-blue-500">Facebook</a></li>
              <li><a href="#" className="hover:text-blue-500">Instagram</a></li>
              <li><a href="#" className="hover:text-blue-500">Twitter</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Recommendations;
