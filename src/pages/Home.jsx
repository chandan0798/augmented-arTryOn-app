// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";

// const Home = () => {
//   const initialFrames = [
//     { name: "Classic Aviator", img: "https://via.placeholder.com/400x250.png?text=Aviator" },
//     { name: "Modern Wayfarer", img: "https://via.placeholder.com/400x250.png?text=Wayfarer" },
//     { name: "Round Vintage", img: "https://via.placeholder.com/400x250.png?text=Vintage" },
//     { name: "Sleek Cat-Eye", img: "https://via.placeholder.com/400x250.png?text=Cat-Eye" },
//     { name: "Minimalist Rimless", img: "https://via.placeholder.com/400x250.png?text=Rimless" },
//     { name: "Geometric Azure", img: "https://via.placeholder.com/400x250.png?text=Azure" },
//   ];

//   const moreFrames = [
//     { name: "Retro Square", img: "https://via.placeholder.com/400x250.png?text=Retro+Square" },
//     { name: "Crystal Clear", img: "https://via.placeholder.com/400x250.png?text=Crystal+Clear" },
//     { name: "Bold Rectangle", img: "https://via.placeholder.com/400x250.png?text=Bold+Rectangle" },
//     { name: "Golden Round", img: "https://via.placeholder.com/400x250.png?text=Golden+Round" },
//   ];

//   const [frames, setFrames] = useState(initialFrames);
//   const [showMore, setShowMore] = useState(false);

//   const handleViewAll = () => {
//     if (!showMore) setFrames([...frames, ...moreFrames]);
//     else setFrames(initialFrames);
//     setShowMore(!showMore);
//   };

//   // ✅ Define navigation styles here
//   const linkBase = "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200";
//   const activeClass = "text-blue-400 font-semibold border-b-2 border-blue-400";

//   return (
//     <div className="min-h-screen bg-linear-to-b from-slate-200 via-slate-100 to-slate-300 text-slate-900 font-sans overflow-x-hidden">
      
//       {/* Navbar */}
//       <header className="flex justify-between items-center px-10 py-6 border-b bg-black/30 backdrop-blur-md sticky top-0 z-50">
//         <h1 className="text-2xl font-semibold tracking-wide text-white">AR Eyewear</h1>

//         <nav className="space-x-4 text-gray-300">
//           <NavLink to="/" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : "hover:text-blue-400"}`}>
//             Home
//           </NavLink>
//           <NavLink to="/ar-try-on" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : "hover:text-blue-400"}`}>
//             AR Try-On
//           </NavLink>
//           <NavLink to="/frame-gallery" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : "hover:text-blue-400"}`}>
//             Gallery
//           </NavLink>
//           <NavLink to="/recommendations" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : "hover:text-blue-400"}`}>
//             Recommendations
//           </NavLink>
//           <NavLink to="/settings" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : "hover:text-blue-400"}`}>
//             Settings
//           </NavLink>
//         </nav>
//       </header>

//       {/* Hero Section */}
//       <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20">
//         <div className="max-w-xl">
//           <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
//             Experience Eyewear <br /> Like Never Before.
//           </h2>
//           <p className="text-gray-600 mb-8 leading-relaxed">
//             Step into the future of fashion. Try on glasses in real-time using 
//             Augmented Reality with 3D face mapping and AI-powered style recommendations. 
//             Discover the frames that fit your personality — effortlessly.
//           </p>
//           <NavLink to="/ar-try-on">
//             <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-medium shadow-md hover:shadow-lg transition">
//               Start Virtual Try-On →
//             </button>
//           </NavLink>
//         </div>

//         <div className="mt-10 md:mt-0 md:ml-10">
//           <img
//             src="https://via.placeholder.com/400x300.png?text=Eyewear+Preview"
//             alt="Eyewear Preview"
//             className="rounded-xl border-4 border-blue-500 shadow-lg hover:scale-105 transition-transform"
//           />
//         </div>
//       </section>

//       {/* How It Works */}
//       <section className="px-10 py-16 text-center bg-black/30 backdrop-blur-sm text-white">
//         <h3 className="text-3xl font-semibold mb-10">How It Works</h3>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           {[
//             { title: "Activate Your Camera", desc: "Turn on your camera for real-time face tracking." },
//             { title: "Browse & Select Frames", desc: "Explore hundreds of styles to find your favorite." },
//             { title: "See Yourself in Style", desc: "Visualize your new look instantly with AR magic." },
//             { title: "Capture & Share", desc: "Save snapshots and share your best looks with friends." },
//           ].map((item, index) => (
//             <div
//               key={index}
//               className="p-6 rounded-xl bg-gray-800/60 hover:bg-gray-700/70 border border-gray-700 transition"
//             >
//               <h4 className="text-lg font-semibold mb-3">{item.title}</h4>
//               <p className="text-gray-300 text-sm">{item.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Featured Frames */}
//       <section className="px-10 py-16">
//         <h3 className="text-3xl font-semibold text-center mb-10">Featured Frames</h3>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           {frames.map((frame, index) => (
//             <div
//               key={index}
//               className="p-3 rounded-xl bg-gray-800/60 border border-gray-700 hover:scale-105 hover:border-blue-500 transition-transform text-white"
//             >
//               <img
//                 src={frame.img}
//                 alt={frame.name}
//                 className="rounded-lg mb-3 w-full object-cover shadow-md"
//               />
//               <h4 className="text-lg font-semibold text-center">{frame.name}</h4>
//             </div>
//           ))}
//         </div>

//         <div className="text-center mt-12">
//           <button
//             onClick={handleViewAll}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition"
//           >
//             {showMore ? "Show Less" : "View All Frames"} →
//           </button>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-linear-to-r from-gray-900 via-blue-900 to-indigo-900 py-8 px-10 text-gray-300 text-sm flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 rounded-t-lg shadow-lg">
//         {/* Quick Links */}
//         <div className="flex flex-col md:flex-row md:space-x-12">
//           <div>
//             <h4 className="font-semibold text-white mb-2">Quick Links</h4>
//             <ul className="space-y-1">
//               <li><a href="#" className="hover:text-blue-400 transition-colors duration-300">Privacy Policy</a></li>
//               <li><a href="#" className="hover:text-blue-400 transition-colors duration-300">Terms of Service</a></li>
//               <li><a href="#" className="hover:text-blue-400 transition-colors duration-300">Contact Us</a></li>
//             </ul>
//           </div>
//         </div>

//         {/* Copyright */}
//         <p className="text-gray-400 md:text-right">
//           © 2025 AR Eyewear Try-On. All rights reserved.
//         </p>
//       </footer>

//     </div>
//   );
// };

// export default Home;



import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import LoginModal from "../screens/LoginModel"; // ✅ renamed correctly
import Register from "../screens/Register"; // optional direct use if needed

const Home = () => {
  const initialFrames = [
    { name: "Classic Aviator", img: "https://via.placeholder.com/400x250.png?text=Aviator" },
    { name: "Modern Wayfarer", img: "https://via.placeholder.com/400x250.png?text=Wayfarer" },
    { name: "Round Vintage", img: "https://via.placeholder.com/400x250.png?text=Vintage" },
    { name: "Sleek Cat-Eye", img: "https://via.placeholder.com/400x250.png?text=Cat-Eye" },
    { name: "Minimalist Rimless", img: "https://via.placeholder.com/400x250.png?text=Rimless" },
    { name: "Geometric Azure", img: "https://via.placeholder.com/400x250.png?text=Azure" },
  ];

  const moreFrames = [
    { name: "Retro Square", img: "https://via.placeholder.com/400x250.png?text=Retro+Square" },
    { name: "Crystal Clear", img: "https://via.placeholder.com/400x250.png?text=Crystal+Clear" },
    { name: "Bold Rectangle", img: "https://via.placeholder.com/400x250.png?text=Bold+Rectangle" },
    { name: "Golden Round", img: "https://via.placeholder.com/400x250.png?text=Golden+Round" },
  ];

  const [frames, setFrames] = useState(initialFrames);
  const [showMore, setShowMore] = useState(false);

  // ✅ Popup states
  const [showLogin, setShowLogin] = useState(false);

  const handleViewAll = () => {
    if (!showMore) setFrames([...frames, ...moreFrames]);
    else setFrames(initialFrames);
    setShowMore(!showMore);
  };

  const linkBase = "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200";
  const activeClass = "text-blue-400 font-semibold border-b-2 border-blue-400";

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-200 via-slate-100 to-slate-300 text-slate-900 font-sans overflow-x-hidden">

      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-6 border-b bg-black/30 backdrop-blur-md sticky top-0 z-50">
        <h1 className="text-2xl font-semibold tracking-wide text-white">AR Eyewear</h1>

        <nav className="flex items-center space-x-4 text-gray-300">
          <NavLink to="/" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : "hover:text-blue-400"}`}>Home</NavLink>
          <NavLink to="/ar-try-on" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : "hover:text-blue-400"}`}>AR Try-On</NavLink>
          <NavLink to="/frame-gallery" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : "hover:text-blue-400"}`}>Gallery</NavLink>
          <NavLink to="/recommendations" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : "hover:text-blue-400"}`}>Recommendations</NavLink>
          <NavLink to="/settings" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : "hover:text-blue-400"}`}>Settings</NavLink>

          {/* ✅ Login/Register Buttons */}
          <div className="ml-6 flex space-x-3">
            <button
              onClick={() => setShowLogin(true)}
              className="bg-transparent border border-blue-500 text-blue-400 px-4 py-2 rounded-md hover:bg-blue-500 hover:text-white transition"
            >
              Login / Register
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Experience Eyewear <br /> Like Never Before.
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Step into the future of fashion. Try on glasses in real-time using
            Augmented Reality with 3D face mapping and AI-powered style recommendations.
            Discover the frames that fit your personality — effortlessly.
          </p>
          <NavLink to="/ar-try-on">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-medium shadow-md hover:shadow-lg transition">
              Start Virtual Try-On →
            </button>
          </NavLink>
        </div>

        <div className="mt-10 md:mt-0 md:ml-10">
          <img
            src="https://via.placeholder.com/400x300.png?text=Eyewear+Preview"
            alt="Eyewear Preview"
            className="rounded-xl border-4 border-blue-500 shadow-lg hover:scale-105 transition-transform"
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="px-10 py-16 text-center bg-black/30 backdrop-blur-sm text-white">
        <h3 className="text-3xl font-semibold mb-10">How It Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { title: "Activate Your Camera", desc: "Turn on your camera for real-time face tracking." },
            { title: "Browse & Select Frames", desc: "Explore hundreds of styles to find your favorite." },
            { title: "See Yourself in Style", desc: "Visualize your new look instantly with AR magic." },
            { title: "Capture & Share", desc: "Save snapshots and share your best looks with friends." },
          ].map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-gray-800/60 hover:bg-gray-700/70 border border-gray-700 transition"
            >
              <h4 className="text-lg font-semibold mb-3">{item.title}</h4>
              <p className="text-gray-300 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Frames */}
      <section className="px-10 py-16">
        <h3 className="text-3xl font-semibold text-center mb-10">Featured Frames</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {frames.map((frame, index) => (
            <div
              key={index}
              className="p-3 rounded-xl bg-gray-800/60 border border-gray-700 hover:scale-105 hover:border-blue-500 transition-transform text-white"
            >
              <img
                src={frame.img}
                alt={frame.name}
                className="rounded-lg mb-3 w-full object-cover shadow-md"
              />
              <h4 className="text-lg font-semibold text-center">{frame.name}</h4>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={handleViewAll}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition"
          >
            {showMore ? "Show Less" : "View All Frames"} →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-linear-to-r from-gray-900 via-blue-900 to-indigo-900 py-8 px-10 text-gray-300 text-sm flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 rounded-t-lg shadow-lg">
        <div className="flex flex-col md:flex-row md:space-x-12">
          <div>
            <h4 className="font-semibold text-white mb-2">Quick Links</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:text-blue-400 transition-colors duration-300">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors duration-300">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors duration-300">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <p className="text-gray-400 md:text-right">
          © 2025 AR Eyewear Try-On. All rights reserved.
        </p>
      </footer>

      {/* ✅ Popup Modal */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </div>
  );
};

export default Home;
