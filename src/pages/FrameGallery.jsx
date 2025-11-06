import React, { useState } from "react";

const eyewearData = [
  {
    name: "Classic Aviator",
    brand: "Ray-Ban",
    price: 189.99,
    img: "https://images.unsplash.com/photo-1591076482161-42ce6d8e9c3b?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Modern Wayfarer",
    brand: "Oakley",
    price: 149.5,
    img: "https://images.unsplash.com/photo-1553895501-af9e282e7fc7?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Retro Cat-Eye",
    brand: "Prada",
    price: 299.0,
    img: "https://images.unsplash.com/photo-1591076780373-034c44c0a27d?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Minimalist Round",
    brand: "Warby Parker",
    price: 95.0,
    img: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Geometric Hexagon",
    brand: "Gucci",
    price: 350.0,
    img: "https://images.unsplash.com/photo-1588287753113-5b49e0b8d6c6?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Sport Performance",
    brand: "Maui Jim",
    price: 249.99,
    img: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Vintage Browline",
    brand: "Shuron",
    price: 175.0,
    img: "https://images.unsplash.com/photo-1591076482161-42ce6d8e9c3b?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Clear Frame Elegance",
    brand: "Zenni Optical",
    price: 45.95,
    img: "https://images.unsplash.com/photo-1617089370600-1f69b7a34af1?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Titanium Lightweight",
    brand: "Silhouette",
    price: 320.0,
    img: "https://images.unsplash.com/photo-1523365280197-f1783db9fe62?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Crystal Round",
    brand: "Burberry",
    price: 180.0,
    img: "https://images.unsplash.com/photo-1556306535-8e02bfe6e7f3?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Studio Classic",
    brand: "Persol",
    price: 210.0,
    img: "https://images.unsplash.com/photo-1560251180-1a0eac49a0af?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Urban Vision",
    brand: "Tom Ford",
    price: 265.5,
    img: "https://images.unsplash.com/photo-1598300052303-4e98d3b4f864?auto=format&fit=crop&w=500&q=80",
  },
];

const FrameGallery = () => {
  const [page, setPage] = useState(1);
  const itemsPerPage = 9;
  const totalPages = Math.ceil(eyewearData.length / itemsPerPage);

  const displayedFrames = eyewearData.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      {/* Navbar */}
      <header className="flex justify-between items-center bg-gray-50 px-10 py-4 shadow-sm">
        <h1 className="text-xl font-semibold text-gray-700">Frame Gallery</h1>
        <nav className="space-x-6 text-gray-600 text-sm">
          <a href="#" className="hover:text-blue-500">Home</a>
          <a href="#" className="hover:text-blue-500">AR Try-On</a>
          <a href="#" className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-1">
            Gallery
          </a>
          <a href="#" className="hover:text-blue-500">Recommendations</a>
          <a href="#" className="hover:text-blue-500">Settings</a>
        </nav>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 px-10 py-8 space-x-8">
        {/* Sidebar Filters */}
        <aside className="w-64 bg-white rounded-xl shadow p-6 space-y-6">
          <button className="w-full text-sm bg-gray-100 py-2 rounded hover:bg-gray-200">
            Clear Filters
          </button>

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Style</h3>
            {["Classic", "Modern", "Retro", "Sporty", "Minimalist"].map((s) => (
              <label key={s} className="flex items-center space-x-2 text-sm">
                <input type="checkbox" /> <span>{s}</span>
              </label>
            ))}
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Shape</h3>
            {["Round", "Square", "Aviator", "Cat-Eye", "Geometric", "Rectangle"].map((s) => (
              <label key={s} className="flex items-center space-x-2 text-sm">
                <input type="checkbox" /> <span>{s}</span>
              </label>
            ))}
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Color</h3>
            <div className="flex space-x-2 flex-wrap">
              {["black", "red", "blue", "green", "brown", "yellow", "gray", "white"].map((color) => (
                <div
                  key={color}
                  className={`w-5 h-5 rounded-full border border-gray-300`}
                  style={{ backgroundColor: color }}
                ></div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Material</h3>
            {["Acetate", "Metal", "Titanium", "Plastic"].map((s) => (
              <label key={s} className="flex items-center space-x-2 text-sm">
                <input type="checkbox" /> <span>{s}</span>
              </label>
            ))}
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Price Range</h3>
            <input type="range" min="0" max="500" className="w-full" />
            <div className="flex justify-between text-xs text-gray-500">
              <span>$0</span>
              <span>$500</span>
            </div>
          </div>
        </aside>

        {/* Gallery Section */}
        <section className="flex-1">
          <h2 className="text-2xl font-bold mb-6">
            Eyewear Gallery <span className="text-gray-500">(12 Frames)</span>
          </h2>

          <div className="grid grid-cols-3 gap-6">
            {displayedFrames.map((frame, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
              >
                <img
                  src={frame.img}
                  alt={frame.name}
                  className="w-full h-44 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800">{frame.name}</h3>
                  <p className="text-gray-500 text-sm">{frame.brand}</p>
                  <p className="text-blue-600 font-semibold mt-2">
                    ${frame.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center space-x-2 mt-8">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              className="px-3 py-1 border rounded hover:bg-gray-100"
              disabled={page === 1}
            >
              &lt;
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 border rounded ${
                  page === i + 1
                    ? "bg-blue-600 text-white border-blue-600"
                    : "hover:bg-gray-100"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              className="px-3 py-1 border rounded hover:bg-gray-100"
              disabled={page === totalPages}
            >
              &gt;
            </button>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-gray-50 py-6 px-12 mt-auto flex justify-between text-sm text-gray-600">
        <p>© 2025 AR Eyewear Try-On. All rights reserved.</p>
        <div className="flex space-x-20">
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Quick Links</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:text-blue-500">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-500">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-500">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Follow Us</h4>
            <ul className="space-y-1">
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

export default FrameGallery;
