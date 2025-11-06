// import React, { useState } from "react";
// import { Camera, ChevronLeft, ChevronRight } from "lucide-react";

// const spectacleFrames = [
//   "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=200&q=80",
//   "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=200&q=80",
//   "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=200&q=80",
//   "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
//   "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=200&q=80",
//   "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=200&q=80",
//   "https://images.unsplash.com/photo-1506702315536-dd8b83e2dcf9?auto=format&fit=crop&w=200&q=80",
//   "https://images.unsplash.com/photo-1517841905240-8a91cd9aa7b0?auto=format&fit=crop&w=200&q=80",
// ];

// const ARTryOn = () => {
//   const [startIndex, setStartIndex] = useState(0);
//   const visibleCount = 6;

//   const handleNext = () => {
//     if (startIndex + visibleCount < spectacleFrames.length) {
//       setStartIndex(startIndex + 1);
//     }
//   };

//   const handlePrev = () => {
//     if (startIndex > 0) {
//       setStartIndex(startIndex - 1);
//     }
//   };

//   const visibleFrames = spectacleFrames.slice(startIndex, startIndex + visibleCount);

//   return (
//     <div className="min-h-screen flex flex-col bg-gray-100 font-sans">
//       {/* Navbar */}
//       <header className="flex justify-between items-center bg-gray-50 px-10 py-4 shadow-sm">
//         <h1 className="text-xl font-semibold text-gray-700">AR Try-On</h1>
//         <nav className="space-x-6 text-gray-600 text-sm">
//           <a href="#" className="hover:text-blue-500">Home</a>
//           <a href="#" className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-1">AR Try-On</a>
//           <a href="#" className="hover:text-blue-500">Gallery</a>
//           <a href="#" className="hover:text-blue-500">Recommendations</a>
//           <a href="#" className="hover:text-blue-500">Settings</a>
//         </nav>
//       </header>

//       {/* Hero Section */}
//       <main className="relative flex-1 bg-gray-900">
//         <img
//           src="https://images.unsplash.com/photo-1617339862253-0e5fdfb2c1ab?auto=format&fit=crop&w=1600&q=80"
//           alt="Try-on background"
//           className="w-full h-[550px] object-cover"
//         />
//         <div className="absolute inset-0 bg-linear-to-r from-black/40 via-transparent to-transparent"></div>

//         <div className="absolute top-[30%] left-[10%] text-white">
//           <h2 className="text-4xl font-bold">Classic Aviator</h2>
//           <p className="text-gray-200 mt-2">Visionary Optics</p>
//         </div>

//         {/* Floating Camera Button */}
//         <button className="absolute top-[30%] right-[5%] bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition">
//           <Camera size={22} />
//         </button>

//         {/* Frame Carousel */}
//         <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center space-x-3">
//           <button
//             onClick={handlePrev}
//             disabled={startIndex === 0}
//             className="p-3 bg-white rounded-full shadow hover:bg-gray-100 disabled:opacity-40"
//           >
//             <ChevronLeft />
//           </button>

//           <div className="flex space-x-4 bg-white/70 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg">
//             {visibleFrames.map((frame, index) => (
//               <div
//                 key={index}
//                 className="w-28 h-20 rounded-lg overflow-hidden border-2 border-transparent hover:border-blue-500 transition-all cursor-pointer"
//               >
//                 <img
//                   src={frame}
//                   alt={`Frame ${index + 1}`}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//             ))}
//             {startIndex + visibleCount < spectacleFrames.length && (
//               <div className="flex items-center justify-center w-28 h-20 bg-white text-gray-700 rounded-lg border hover:bg-blue-100 cursor-pointer font-medium">
//                 + More
//               </div>
//             )}
//           </div>

//           <button
//             onClick={handleNext}
//             disabled={startIndex + visibleCount >= spectacleFrames.length}
//             className="p-3 bg-white rounded-full shadow hover:bg-gray-100 disabled:opacity-40"
//           >
//             <ChevronRight />
//           </button>
//         </div>

//         {/* Buttons for Lighting/Reflection */}
//         <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex space-x-4">
//           <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 shadow">
//             💡 Lighting ON
//           </button>
//           <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 shadow">
//             🔄 Reflection ON
//           </button>
//         </div>
//       </main>

//       {/* Footer */}
//       <footer className="bg-gray-50 py-6 px-12 mt-auto flex justify-between text-sm text-gray-600">
//         <p>© 2025 AR Eyewear Try-On. All rights reserved.</p>
//         <div className="flex space-x-20">
//           <div>
//             <h4 className="font-semibold text-gray-800 mb-2">Quick Links</h4>
//             <ul className="space-y-1">
//               <li><a href="#" className="hover:text-blue-500">Privacy Policy</a></li>
//               <li><a href="#" className="hover:text-blue-500">Terms of Service</a></li>
//               <li><a href="#" className="hover:text-blue-500">Contact Us</a></li>
//             </ul>
//           </div>
//           <div>
//             <h4 className="font-semibold text-gray-800 mb-2">Follow Us</h4>
//             <ul className="space-y-1">
//               <li><a href="#" className="hover:text-blue-500">Facebook</a></li>
//               <li><a href="#" className="hover:text-blue-500">Instagram</a></li>
//               <li><a href="#" className="hover:text-blue-500">Twitter</a></li>
//             </ul>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default ARTryOn;


import React from "react";
import { FaArrowLeft, FaArrowRight, FaLightbulb, FaSync, FaCamera } from "react-icons/fa";

const ARTryOn = () => {
  return (
    <div className="bg-gray-50 text-gray-900 font-sans">

      {/* ---------------- Header ---------------- */}
      <header className="flex justify-between items-center px-10 py-4 bg-gray-100 shadow-sm">
        <h1 className="text-2xl font-semibold text-gray-800">AR Try-On</h1>
        <nav className="space-x-8 text-gray-600">
          <a href="#" className="hover:text-blue-600">Home</a>
          <a href="#" className="text-blue-600 font-medium">AR Try-On</a>
          <a href="#">Gallery</a>
          <a href="#">Recommendations</a>
          <a href="#">Settings</a>
        </nav>
      </header>

      {/* ---------------- Hero / Try-On Section ---------------- */}
      <section className="relative bg-white shadow-md rounded-lg m-8 overflow-hidden">
        <div className="flex flex-col items-center py-10 bg-white">
          <div className="max-w-5xl w-full text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Classic Aviator</h2>
            <p className="text-gray-500">Visionary Optics</p>
          </div>

          {/* Glasses Carousel */}
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full bg-gray-200 hover:bg-gray-300">
              <FaArrowLeft />
            </button>
            <div className="flex space-x-3 overflow-x-auto scrollbar-hide">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="w-32 h-20 bg-gray-100 rounded-xl flex items-center justify-center shadow hover:scale-105 transition-transform"
                >
                  <img
                    src={`https://via.placeholder.com/100x50?text=Frame+${i}`}
                    alt={`Frame ${i}`}
                    className="rounded-md"
                  />
                </div>
              ))}
              <div className="w-32 h-20 border-2 border-dashed border-gray-400 rounded-xl flex items-center justify-center">
                + More Frames
              </div>
            </div>
            <button className="p-2 rounded-full bg-gray-200 hover:bg-gray-300">
              <FaArrowRight />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4 mt-6">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-full flex items-center gap-2 shadow hover:bg-blue-700">
              <FaLightbulb /> Lighting ON
            </button>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-full flex items-center gap-2 shadow hover:bg-blue-700">
              <FaSync /> Reflection ON
            </button>
          </div>

          {/* Capture Button */}
          <button className="absolute right-10 bottom-10 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700">
            <FaCamera size={20} />
          </button>
        </div>
      </section>

      {/* ---------------- How It Works Section ---------------- */}
      <section className="bg-gray-100 py-16 px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Experience the World Through AR</h2>
          <p className="text-gray-500 mb-8">
            Transform everyday moments into extraordinary memories with AR Lens. Capture, enhance, and share your vision seamlessly.
          </p>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: "1",
                title: "Capture Your World",
                desc: "Take stunning AR shots using our intuitive capture tools.",
              },
              {
                num: "2",
                title: "Enhance with AR Tools",
                desc: "Add creative AR elements and filters for a personalized touch.",
              },
              {
                num: "3",
                title: "Share Instantly",
                desc: "Post your moments on social media or share via direct link.",
              },
            ].map((item) => (
              <div key={item.num} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                <div className="text-4xl font-bold text-blue-600 mb-4">{item.num}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Capture & Share Section ---------------- */}
      <section className="bg-white py-16 text-center px-8">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">Capture & Share Your World</h2>
        <p className="text-gray-500 mb-8">
          Effortlessly capture moments with your AR eyewear and share them across your favorite platforms.
        </p>
        <div className="max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg">
          <img
            src="https://via.placeholder.com/900x400?text=People+with+AR+Glasses"
            alt="AR capture"
            className="w-full object-cover"
          />
        </div>
        <div className="mt-6 flex justify-center space-x-6 text-blue-600 text-lg">
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
        </div>
      </section>

      {/* ---------------- Why Choose Section ---------------- */}
      <section className="bg-gray-100 py-16 px-8 text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Why Choose AR Lens?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              title: "Seamless Experience",
              desc: "Enjoy a flawless AR interface designed for comfort and clarity.",
            },
            {
              title: "Creative Expression",
              desc: "Express your unique style with endless AR frame options.",
            },
            {
              title: "Global Connection",
              desc: "Share your AR images and explore others' creations worldwide.",
            },
          ].map((item) => (
            <div key={item.title} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Final CTA ---------------- */}
      <section className="bg-blue-600 py-16 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Reality?</h2>
        <p className="mb-6 text-blue-100">
          Join thousands exploring new dimensions with AR. Download the app and start your journey!
        </p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold shadow hover:bg-blue-100">
          Download Now
        </button>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="bg-gray-900 text-gray-300 text-sm py-8 px-8 flex flex-col md:flex-row justify-between">
        <p>© 2025 AR Eyewear Try-On. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact Us</a>
        </div>
      </footer>
    </div>
  );
};

export default ARTryOn;
